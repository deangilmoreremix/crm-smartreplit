import type { Express } from 'express';
import { Router, Request, Response } from 'express';
import { createClient } from '@supabase/supabase-js';
import { productTiers } from '../../shared/schema';
import { requireAuth } from './auth';
import { requireEntitlement } from '../middleware/entitlements';
import { FeatureKey } from '../types/entitlements';
import { CreditService, bonusFor } from '../services/creditService';

const requireEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};

const router = Router();

// Apply authentication and entitlement check to all billing routes
// Users must have 'buy_credits' feature (SmartMarketer+)
router.use(requireAuth());
router.use(requireEntitlement(FeatureKey.BUY_CREDITS));

// Initialize Stripe lazily (top-level await is not supported in CJS transpilation)
let stripe: any = null;
let stripeInitError: string | null = null;

async function getStripe() {
  if (stripe) return stripe;
  if (stripeInitError) return null;

  try {
    if (
      process.env.STRIPE_SECRET_KEY &&
      process.env.STRIPE_SECRET_KEY !== 'sk_test_demo_stripe_key_placeholder'
    ) {
      const Stripe = await import('stripe');
      stripe = new Stripe.default(process.env.STRIPE_SECRET_KEY, {
        apiVersion: '2023-10-16',
      });
      return stripe;
    }

    stripeInitError = 'Stripe not configured';
    console.warn('Stripe not configured, billing features disabled for demo');
    return null;
  } catch (error) {
    stripeInitError = error instanceof Error ? error.message : String(error);
    console.warn('Stripe initialization failed, billing features disabled:', error);
    return null;
  }
}

// Configuration is read when a billing request arrives, so a missing billing variable
// fails only billing requests instead of the whole API at import time.
let supabaseClient: ReturnType<typeof createClient> | null = null;
const getSupabase = () =>
  (supabaseClient ??= createClient(
    requireEnv('SUPABASE_URL'),
    requireEnv('SUPABASE_SERVICE_ROLE_KEY')
  ));

// Pricing for OpenClaw upgrade tiers
const upgradePricing = {
  smartcrm_bundle: {
    priceEnv: 'STRIPE_SMARTCRM_BUNDLE_PRICE_ID',
    amount: 97,
    name: 'SmartCRM Bundle',
  },
  sales_maximizer: {
    priceEnv: 'STRIPE_SALES_MAXIMIZER_PRICE_ID',
    amount: 67,
    name: 'Sales Maximizer',
  },
};

/**
 * POST /api/billing/upgrade
 * Upgrade user to a new product tier with OpenClaw access
 */
router.post('/upgrade', async (req: Request, res: Response) => {
  try {
    const { tierId, currentTier } = req.body;
    const userId = (req as any).userId;

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!productTiers.includes(tierId)) {
      return res.status(400).json({ error: 'Invalid tier ID' });
    }

    // Current SmartCRM tier (kept in smartcrm_user_entitlements; the shared profiles table has no tier)
    const { data: profile, error: profileError } = await getSupabase()
      .from('smartcrm_user_entitlements')
      .select('product_tier')
      .eq('user_id', userId)
      .maybeSingle();

    if (profileError) {
      return res.status(500).json({ error: 'Failed to get user profile' });
    }

    // Check if tier is valid for upgrade
    const openClawEnabledTiers = [
      'super_admin',
      'whitelabel',
      'smartcrm_bundle',
      'sales_maximizer',
    ];
    if (!openClawEnabledTiers.includes(tierId)) {
      return res.status(400).json({ error: 'Tier does not include OpenClaw access' });
    }

    // Check if user already has this tier or higher
    const tierHierarchy = {
      ai_communication: 1,
      ai_boost_unlimited: 2,
      sales_maximizer: 3,
      smartcrm: 4,
      smartcrm_bundle: 5,
      whitelabel: 6,
      super_admin: 7,
    };

    const currentTierLevel =
      tierHierarchy[profile?.product_tier as keyof typeof tierHierarchy] || 0;
    const targetTierLevel = tierHierarchy[tierId as keyof typeof tierHierarchy] || 0;

    if (targetTierLevel <= currentTierLevel) {
      return res.status(400).json({ error: 'User already has this tier or higher' });
    }

    // Create Stripe checkout session
    const stripeClient = await getStripe();
    if (!stripeClient) {
      return res.status(500).json({ error: 'Stripe not configured' });
    }

    const session = await stripeClient.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: requireEnv(upgradePricing[tierId as keyof typeof upgradePricing].priceEnv),
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/settings?upgrade=success&tier=${tierId}`,
      cancel_url: `${process.env.FRONTEND_URL}/settings?upgrade=cancelled`,
      metadata: {
        userId,
        tierId,
        upgradeType: 'openclaw',
      },
      customer_email: profile.email,
    });

    res.json({
      sessionId: session.id,
      url: session.url,
      tier: tierId,
      amount: upgradePricing[tierId as keyof typeof upgradePricing].amount,
    });
  } catch (error: any) {
    console.error('Upgrade error:', error);
    res.status(500).json({ error: 'Failed to create upgrade session' });
  }
});

/**
 * POST /api/billing/webhook
 * Handle Stripe webhooks for successful payments
 */
router.post('/webhook', async (req: Request, res: Response) => {
  const sig = req.headers['stripe-signature'] as string;
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  const stripeClient = await getStripe();
  if (!stripeClient || !endpointSecret) {
    return res.status(500).json({ error: 'Stripe not configured' });
  }

  let event: Stripe.Event;

  try {
    event = stripeClient.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err: any) {
    console.log(`Webhook signature verification failed.`, err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;

      if (session.metadata?.upgradeType === 'openclaw') {
        const userId = session.metadata.userId;
        const tierId = session.metadata.tierId;

        // Update user tier in database
        const { error } = await getSupabase()
          .from('profiles')
          .update({
            productTier: tierId,
            updatedAt: new Date().toISOString(),
          })
          .eq('id', userId);

        if (error) {
          console.error('Failed to update user tier:', error);
        } else {
          console.log(`Successfully upgraded user ${userId} to ${tierId}`);
        }
      }
    }

    res.json({ received: true });
  } catch (error: any) {
    console.error('Webhook processing error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

/**
 * GET /api/billing/plans
 * Get available upgrade plans with pricing
 */
router.get('/plans', async (req: Request, res: Response) => {
  try {
    const plans = Object.entries(upgradePricing).map(([tierId, config]) => ({
      id: tierId,
      name: config.name,
      price: config.amount,
      priceId: process.env[config.priceEnv] || null,
    }));

    res.json({ plans });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to get plans' });
  }
});

/**
 * GET /api/billing/credit-packages
 * Credit packages the owner has set up (active pay-per-use plans), each with its bonus credits
 */
router.get('/credit-packages', async (_req: Request, res: Response) => {
  try {
    res.json({ packages: await CreditService.getCreditPackages() });
  } catch (error: any) {
    console.error('Error loading credit packages:', error);
    res.status(500).json({ error: 'Failed to load credit packages' });
  }
});

/**
 * POST /api/billing/purchase-credits  { planId, stripePaymentMethodId }
 * Charges the card for the package and adds its credits plus bonus. A payment that was already
 * credited is never credited twice.
 */
router.post('/purchase-credits', async (req: Request, res: Response) => {
  const userId = (req as any).userId as string;
  const { planId, stripePaymentMethodId } = req.body ?? {};
  if (
    typeof planId !== 'string' ||
    typeof stripePaymentMethodId !== 'string' ||
    !planId ||
    !stripePaymentMethodId
  ) {
    return res.status(400).json({ error: 'planId and stripePaymentMethodId are required' });
  }

  try {
    const pkg = (await CreditService.getCreditPackages()).find((p) => p.id === planId);
    if (!pkg || !pkg.basePriceCents || !pkg.credits) {
      return res.status(404).json({ error: 'That credit package is not available' });
    }

    const stripeClient = await getStripe();
    if (!stripeClient) {
      return res
        .status(503)
        .json({ error: 'Payments are not configured yet, so nothing was charged' });
    }

    let intent;
    try {
      intent = await stripeClient.paymentIntents.create(
        {
          amount: pkg.basePriceCents,
          currency: 'usd',
          payment_method: stripePaymentMethodId,
          confirm: true,
          automatic_payment_methods: { enabled: true, allow_redirects: 'never' },
          description: `${pkg.displayName} credit package`,
          metadata: { userId, planId },
        },
        { idempotencyKey: `credits-${userId}-${planId}-${stripePaymentMethodId}` }
      );
    } catch (error: any) {
      return res.status(402).json({ error: error?.message || 'The card was declined' });
    }
    if (intent.status !== 'succeeded') {
      return res
        .status(402)
        .json({ error: 'The payment could not be completed. Try another card.' });
    }

    const already = await CreditService.findPurchaseByStripeId(intent.id);
    if (already)
      return res.json({ success: true, alreadyCredited: true, transactionId: already.id });

    try {
      const result = await CreditService.purchaseCredits({
        userId,
        planId,
        stripeTransactionId: intent.id,
        bonusCredits: bonusFor(pkg.credits),
      });
      return res.json({ success: true, ...result });
    } catch (error) {
      console.error(`Payment ${intent.id} succeeded but crediting failed:`, error);
      return res.status(500).json({
        error: `Your card was charged but the credits could not be added. Contact support with reference ${intent.id}.`,
      });
    }
  } catch (error: any) {
    console.error('Error purchasing credits:', error);
    res.status(500).json({ error: 'Failed to purchase credits' });
  }
});

export { router as billingRoutes };
