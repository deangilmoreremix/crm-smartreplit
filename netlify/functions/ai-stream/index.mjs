var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// server/polyfills.ts
if (typeof globalThis.WebSocket === "undefined") {
  globalThis.WebSocket = class UnavailableWebSocket {
    constructor() {
      throw new Error("WebSocket is not available in this runtime; Supabase realtime is not supported on the server");
    }
  };
}

// server/services/aiStream.ts
import OpenAI2 from "openai";

// server/routes/auth.ts
import { Router } from "express";
import { createClient } from "@supabase/supabase-js";

// server/services/requestContext.ts
import { AsyncLocalStorage } from "async_hooks";
var requestContext = new AsyncLocalStorage();

// server/routes/auth.ts
var router = Router();
var supabaseUrl = process.env.SUPABASE_URL || "";
var serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
async function verifySupabaseToken(token) {
  if (!token || !supabaseUrl || !serviceRoleKey) return null;
  const supabase = createClient(supabaseUrl, serviceRoleKey);
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) return null;
  return { id: data.user.id, email: data.user.email };
}
var requireAdmin = async (req, res, next) => {
  try {
    let userId = req.userId ?? req.session?.userId;
    let userEmail = req.userEmail ?? req.session?.userEmail;
    const authHeader = req.headers.authorization;
    if (!userId && authHeader?.startsWith("Bearer ")) {
      const user = await verifySupabaseToken(authHeader.substring(7));
      userId = user?.id;
      userEmail = user?.email;
    }
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized - Not authenticated" });
    }
    if (!supabaseUrl || !serviceRoleKey) {
      return res.status(500).json({ error: "Supabase not configured" });
    }
    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const [profileResult, entitlementResult] = await Promise.all([
      supabase.from("profiles").select("role").eq("id", userId).single(),
      userEmail ? supabase.rpc("smartcrm_user_has_feature", {
        input_email: userEmail,
        input_feature_key: "admin_panel"
      }) : null
    ]);
    const profile = profileResult.data;
    if (profileResult.error || !profile) {
      return res.status(403).json({ error: "Forbidden - User not found" });
    }
    if (profile.role !== "super_admin") {
      return res.status(403).json({ error: "Forbidden - Admin access required" });
    }
    if (entitlementResult && entitlementResult.data !== true) {
      return res.status(403).json({
        error: "Forbidden - Admin entitlement not found",
        message: "Your account does not have admin privileges. Please contact support."
      });
    }
    req.user = profile;
    next();
  } catch (error) {
    console.error("Admin check error:", error);
    res.status(500).json({ error: "Internal server error during admin check" });
  }
};
router.post("/invite", requireAdmin, async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.includes("@")) {
      return res.status(400).json({ error: "Valid email is required" });
    }
    if (!serviceRoleKey) {
      console.error("Service role key not configured");
      return res.status(500).json({ error: "Service role key not configured" });
    }
    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { data, error } = await supabase.auth.admin.inviteUserByEmail(email);
    if (error) {
      console.error("Invite error:", error);
      return res.status(400).json({ error: error.message });
    }
    console.log("Invitation sent successfully:", email);
    res.json({
      success: true,
      message: `Invitation sent to ${email}`,
      data: {
        user: data.user
      }
    });
  } catch (err) {
    console.error("Unexpected error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});
router.get("/users", requireAdmin, async (req, res) => {
  try {
    if (!serviceRoleKey) {
      return res.status(500).json({ error: "Service role key not configured" });
    }
    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.per_page) || 50;
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage
    });
    if (error) {
      console.error("List users error:", error);
      return res.status(400).json({ error: error.message });
    }
    res.json({
      success: true,
      data: {
        users: data.users,
        total: data.total_metadata?.total_count ?? data.users.length
      }
    });
  } catch (err) {
    console.error("Unexpected error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});
router.delete("/users/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (!serviceRoleKey) {
      return res.status(500).json({ error: "Service role key not configured" });
    }
    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const { error } = await supabase.auth.admin.deleteUser(id);
    if (error) {
      console.error("Delete user error:", error);
      return res.status(400).json({ error: error.message });
    }
    res.json({
      success: true,
      message: `User ${id} deleted successfully`
    });
  } catch (err) {
    console.error("Unexpected error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});
router.patch("/users/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { email, phone, email_confirm, phone_confirm, user_metadata, app_metadata } = req.body;
    if (!serviceRoleKey) {
      return res.status(500).json({ error: "Service role key not configured" });
    }
    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const updateData = {};
    if (email !== void 0) updateData.email = email;
    if (phone !== void 0) updateData.phone = phone;
    if (email_confirm !== void 0) updateData.email_confirm = email_confirm;
    if (phone_confirm !== void 0) updateData.phone_confirm = phone_confirm;
    if (user_metadata !== void 0) updateData.user_metadata = user_metadata;
    if (app_metadata !== void 0) updateData.app_metadata = app_metadata;
    const { data, error } = await supabase.auth.admin.updateUserById(id, updateData);
    if (error) {
      console.error("Update user error:", error);
      return res.status(400).json({ error: error.message });
    }
    res.json({
      success: true,
      data: { user: data.user }
    });
  } catch (err) {
    console.error("Unexpected error:", err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
});

// server/middleware/entitlements.ts
import { createClient as createClient2 } from "@supabase/supabase-js";
var supabaseUrl2 = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || "";
var serviceRoleKey2 = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
function requireEntitlement(featureKey) {
  return async (req, res, next) => {
    try {
      const userId = req.userId ?? req.session?.userId;
      const userEmail = req.userEmail ?? req.session?.userEmail;
      if (!userId && !userEmail) {
        return res.status(401).json({ error: "Unauthorized - Not authenticated" });
      }
      if (!supabaseUrl2 || !serviceRoleKey2) {
        return res.status(500).json({ error: "Supabase not configured" });
      }
      const supabase = createClient2(supabaseUrl2, serviceRoleKey2);
      let entitlement = null;
      if (userEmail) {
        const { data } = await supabase.from("smartcrm_user_entitlements").select("*").eq("email", userEmail).single();
        entitlement = data;
      }
      if (!entitlement && userId) {
        const { data } = await supabase.from("smartcrm_user_entitlements").select("*").eq("user_id", userId).single();
        entitlement = data;
      }
      if (!entitlement) {
        return next();
      }
      if (entitlement.package === "no_access") {
        return res.status(403).json({
          error: "Forbidden - No subscription found",
          requiredFeature: featureKey,
          message: "Please purchase a subscription to access this feature"
        });
      }
      const { data: hasAccess } = await supabase.rpc("smartcrm_user_has_feature", {
        input_email: entitlement.email,
        input_feature_key: featureKey
      });
      if (!hasAccess) {
        return res.status(403).json({
          error: "Forbidden - Feature not included in your package",
          requiredFeature: featureKey,
          userPackage: entitlement.package,
          message: "This feature is not available in your current subscription. Please upgrade."
        });
      }
      req.entitlement = entitlement;
      req.userPackage = entitlement.package;
      next();
    } catch (error) {
      console.error("Entitlement check error:", error);
      res.status(500).json({ error: "Internal server error during entitlement check" });
    }
  };
}

// server/services/userOpenAI.ts
import OpenAI from "openai";
import { eq, and, desc } from "drizzle-orm";

// server/db.ts
import { drizzle } from "drizzle-orm/postgres-js";
import { Pool } from "pg";

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  actionTypes: () => actionTypes,
  aiFeatureDefinitions: () => aiFeatureDefinitions,
  aiFeatureUsage: () => aiFeatureUsage,
  aiQueries: () => aiQueries,
  aiResellerPricing: () => aiResellerPricing,
  appointments: () => appointments,
  automationRules: () => automationRules,
  billingCycles: () => billingCycles,
  billingNotifications: () => billingNotifications,
  campaignEnrollments: () => campaignEnrollments,
  campaigns: () => campaigns,
  commissions: () => commissions,
  communications: () => communications,
  contactActivities: () => contactActivities,
  contactCustomFields: () => contactCustomFields,
  contacts: () => contacts,
  creditTransactions: () => creditTransactions,
  deals: () => deals,
  documents: () => documents,
  entitlements: () => entitlements,
  featurePackages: () => featurePackages,
  features: () => features,
  fieldMetadata: () => fieldMetadata,
  fieldTypes: () => fieldTypes,
  insertAppointmentSchema: () => insertAppointmentSchema,
  insertCommunicationSchema: () => insertCommunicationSchema,
  insertContactSchema: () => insertContactSchema,
  insertDealSchema: () => insertDealSchema,
  insertDocumentSchema: () => insertDocumentSchema,
  insertNoteSchema: () => insertNoteSchema,
  insertTaskSchema: () => insertTaskSchema,
  leadAutomationSettings: () => leadAutomationSettings,
  notes: () => notes,
  objectMetadata: () => objectMetadata,
  partnerCustomers: () => partnerCustomers,
  partnerMetrics: () => partnerMetrics,
  partnerTiers: () => partnerTiers,
  partnerWLConfigs: () => partnerWLConfigs,
  partners: () => partners,
  payouts: () => payouts,
  permissions: () => permissions,
  productTiers: () => productTiers,
  profiles: () => profiles,
  relationMetadata: () => relationMetadata,
  resellerCreditTransactions: () => resellerCreditTransactions,
  resellerCredits: () => resellerCredits,
  roles: () => roles,
  tasks: () => tasks,
  tenantConfigs: () => tenantConfigs,
  tokenTransactions: () => tokenTransactions,
  updateNoteSchema: () => updateNoteSchema,
  usageEvents: () => usageEvents,
  usagePlans: () => usagePlans,
  userAiTokens: () => userAiTokens,
  userApiKeys: () => userApiKeys,
  userCredits: () => userCredits,
  userFeatures: () => userFeatures,
  userGeneratedImages: () => userGeneratedImages,
  userRoles: () => userRoles,
  userRolesTable: () => userRolesTable,
  userUsageLimits: () => userUsageLimits,
  userWLSettings: () => userWLSettings,
  viewTypes: () => viewTypes,
  views: () => views,
  whiteLabelPackages: () => whiteLabelPackages,
  workflowActions: () => workflowActions,
  workflowCredits: () => workflowCredits,
  workflowRunLogs: () => workflowRunLogs,
  workflowRunStatus: () => workflowRunStatus,
  workflowRuns: () => workflowRuns,
  workflowTemplates: () => workflowTemplates,
  workflowTriggerTypes: () => workflowTriggerTypes,
  workflows: () => workflows
});
import { pgTable, text, serial, integer, boolean, timestamp, decimal, jsonb, json, varchar, uuid, unique } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
var userRoles = ["super_admin", "wl_user", "regular_user"];
var productTiers = ["super_admin", "whitelabel", "smartcrm_bundle", "smartcrm", "sales_maximizer", "ai_boost_unlimited", "ai_communication"];
var fieldTypes = ["ACTOR", "ADDRESS", "ARRAY", "BOOLEAN", "CURRENCY", "DATE", "DATE_TIME", "EMAILS", "FILES", "FULL_NAME", "LINKS", "MORPH_RELATION", "MULTI_SELECT", "NUMBER", "NUMERIC", "PHONES", "POSITION", "RATING", "RAW_JSON", "RELATION", "RICH_TEXT", "SELECT", "TEXT", "TS_VECTOR", "UUID"];
var viewTypes = ["table", "kanban", "calendar"];
var workflowTriggerTypes = ["RECORD_CREATED", "RECORD_UPDATED", "RECORD_DELETED", "MANUAL", "SCHEDULED", "WEBHOOK", "AI_COMPLETED"];
var workflowRunStatus = ["pending", "running", "completed", "failed", "cancelled"];
var actionTypes = ["SEND_EMAIL", "UPDATE_FIELD", "CREATE_RECORD", "CREATE_TASK", "CREATE_NOTE", "WEBHOOK", "CODE", "WAIT", "BRANCH", "ITERATE", "SEND_SMS", "CREATE_DEAL", "CREATE_CONTACT"];
var profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(),
  username: text("username").unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  role: text("role").default("regular_user"),
  productTier: text("product_tier"),
  avatar: text("avatar_url"),
  appContext: text("app_context").default("smartcrm"),
  emailTemplateSet: text("email_template_set").default("smartcrm"),
  version: integer("version").default(1),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var contacts = pgTable("smartcrm_contacts", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email"),
  phone: text("phone"),
  company: text("company"),
  address: text("address"),
  city: text("city"),
  state: text("state"),
  zipCode: text("zip_code"),
  country: text("country"),
  industry: text("industry"),
  source: text("source"),
  tags: text("tags").array(),
  notes: text("notes"),
  status: text("status").default("active"),
  score: decimal("score", { precision: 3, scale: 2 }),
  // 0-1; null until the contact is scored
  healthScore: integer("health_score"),
  enrichmentData: jsonb("enrichment_data"),
  lastEnrichedAt: timestamp("last_enriched_at", { withTimezone: true }),
  linkedinUrl: text("linkedin_url"),
  linkedinData: jsonb("linkedin_data"),
  linkedinSyncedAt: timestamp("linkedin_synced_at"),
  mailchimpId: text("mailchimp_id"),
  mailchimpEmailId: text("mailchimp_email_id"),
  mailchimpTags: text("mailchimp_tags").array(),
  mailchimpStatus: text("mailchimp_status"),
  mailchimpMergeFields: jsonb("mailchimp_merge_fields"),
  mailchimpStats: jsonb("mailchimp_stats"),
  mailchimpSyncedAt: timestamp("mailchimp_synced_at"),
  customFields: json("custom_fields"),
  position: integer("position").default(0),
  idempotencyKey: varchar("idempotency_key", { length: 64 }),
  version: integer("version").default(1),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id)
});
var partners = pgTable("partners", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  phone: text("phone"),
  status: text("status").default("active"),
  tierId: uuid("tier_id"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var partnerTiers = pgTable("partner_tiers", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }).default("0"),
  tierFeatures: jsonb("tier_features").default([]),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var partnerMetrics = pgTable("partner_metrics", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  partnerId: uuid("partner_id").references(() => partners.id).notNull(),
  period: text("period").notNull(),
  totalSales: decimal("total_sales", { precision: 12, scale: 2 }).default("0"),
  totalCommission: decimal("total_commission", { precision: 12, scale: 2 }).default("0"),
  totalCustomers: integer("total_customers").default(0),
  newCustomers: integer("new_customers").default(0),
  churnedCustomers: integer("churned_customers").default(0),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var partnerCustomers = pgTable("partner_customers", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  partnerId: uuid("partner_id").references(() => partners.id).notNull(),
  customerEmail: text("customer_email").notNull(),
  customerName: text("customer_name"),
  subscriptionStatus: text("subscription_status").default("active"),
  subscriptionTier: text("subscription_tier"),
  mrr: decimal("mrr", { precision: 10, scale: 2 }).default("0"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var commissions = pgTable("commissions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  partnerId: uuid("partner_id").references(() => partners.id).notNull(),
  customerId: uuid("customer_id").references(() => partnerCustomers.id),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  status: text("status").default("pending"),
  payoutId: uuid("payout_id"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var payouts = pgTable("payouts", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  partnerId: uuid("partner_id").references(() => partners.id).notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  status: text("status").default("pending"),
  paidAt: timestamp("paid_at"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var featurePackages = pgTable("feature_packages", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  features: jsonb("features").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var tenantConfigs = pgTable("tenant_configs", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  tenantId: text("tenant_id").notNull().unique(),
  config: jsonb("config").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var userWLSettings = pgTable("user_wl_settings", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  partnerId: uuid("partner_id").references(() => partners.id),
  wlConfigId: uuid("wl_config_id"),
  preferences: jsonb("preferences").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var partnerWLConfigs = pgTable("partner_wl_configs", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  partnerId: uuid("partner_id").references(() => partners.id).notNull(),
  packageId: uuid("package_id"),
  customDomain: text("custom_domain"),
  branding: jsonb("branding").default({}),
  settings: jsonb("settings").default({}),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var whiteLabelPackages = pgTable("white_label_packages", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  interval: text("interval").default("month"),
  features: jsonb("features").default([]),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var entitlements = pgTable("smartcrm_entitlements", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  productTier: text("product_tier").notNull(),
  status: text("status").default("active"),
  startedAt: timestamp("started_at").defaultNow(),
  expiresAt: timestamp("expires_at"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var roles = pgTable("roles", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description"),
  permissions: jsonb("permissions").default([]),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var permissions = pgTable("permissions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  resource: text("resource").notNull(),
  action: text("action").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var userRolesTable = pgTable("smartcrm_user_roles", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  roleId: uuid("role_id").references(() => roles.id).notNull(),
  tenantId: text("tenant_id"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var appointments = pgTable("smartcrm_appointments", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time").notNull(),
  timezone: text("timezone"),
  location: text("location"),
  status: text("status").default("scheduled"),
  attendees: jsonb("attendees").default([]),
  recurrence: jsonb("recurrence"),
  reminders: jsonb("reminders").default([]),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id),
  contactId: integer("contact_id").references(() => contacts.id)
});
var notes = pgTable("smartcrm_notes", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title"),
  content: text("content").notNull(),
  type: text("type").default("general"),
  isPinned: boolean("is_pinned").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id),
  contactId: integer("contact_id").references(() => contacts.id)
});
var communications = pgTable("smartcrm_communications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(),
  direction: text("direction").default("outbound"),
  subject: text("subject"),
  content: text("content"),
  status: text("status").default("sent"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id),
  contactId: integer("contact_id").references(() => contacts.id)
});
var documents = pgTable("smartcrm_documents", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  url: text("url"),
  size: integer("size"),
  mimeType: text("mime_type"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id),
  contactId: integer("contact_id").references(() => contacts.id)
});
var aiQueries = pgTable("smartcrm_ai_queries", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  query: text("query").notNull(),
  response: text("response"),
  model: text("model"),
  tokensUsed: integer("tokens_used"),
  cost: decimal("cost", { precision: 10, scale: 4 }),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id)
});
var userAiTokens = pgTable("smartcrm_user_ai_tokens", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  totalTokens: integer("total_tokens").default(0),
  usedTokens: integer("used_tokens").default(0),
  purchasedTokens: integer("purchased_tokens").default(0),
  freeTierTokens: integer("free_tier_tokens").default(0),
  resetAt: timestamp("reset_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id).notNull()
});
var tokenTransactions = pgTable("smartcrm_token_transactions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(),
  amount: integer("amount").notNull(),
  balance: integer("balance").notNull(),
  description: text("description"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id).notNull()
});
var userGeneratedImages = pgTable("smartcrm_user_generated_images", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  prompt: text("prompt").notNull(),
  imageUrl: text("image_url"),
  model: text("model"),
  size: text("size"),
  style: text("style"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id).notNull()
});
var features = pgTable("smartcrm_features", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description"),
  category: text("category"),
  isEnabled: boolean("is_enabled").default(true),
  config: jsonb("config").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var userFeatures = pgTable("smartcrm_user_features", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  featureId: integer("feature_id").references(() => features.id).notNull(),
  isEnabled: boolean("is_enabled").default(false),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var aiFeatureDefinitions = pgTable("smartcrm_ai_feature_definitions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  featureKey: text("feature_key").unique().notNull(),
  featureName: text("feature_name").notNull(),
  description: text("description"),
  category: text("category"),
  baseCreditCost: integer("base_credit_cost").notNull().default(10),
  minCreditCost: integer("min_credit_cost").default(1),
  maxCreditCost: integer("max_credit_cost").default(1e3),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var aiFeatureUsage = pgTable("smartcrm_ai_feature_usage", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  resellerId: uuid("reseller_id").references(() => profiles.id),
  featureKey: text("feature_key").notNull(),
  creditsCharged: integer("credits_charged").notNull(),
  creditsPaidToPlatform: integer("credits_paid_to_platform").notNull(),
  resellerProfitCredits: integer("reseller_profit_credits").default(0),
  context: jsonb("context").default({}),
  createdAt: timestamp("created_at").defaultNow()
});
var aiResellerPricing = pgTable(
  "smartcrm_ai_reseller_pricing",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    resellerId: uuid("reseller_id").references(() => profiles.id).notNull(),
    featureKey: text("feature_key").notNull(),
    retailCreditCost: integer("retail_credit_cost").notNull(),
    wholesaleCreditCost: integer("wholesale_credit_cost").notNull(),
    isActive: boolean("is_active").default(true),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow()
  },
  (table) => [unique("unique_reseller_feature").on(table.resellerId, table.featureKey)]
);
var workflows = pgTable("smartcrm_workflows", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  triggerType: text("trigger_type").$type().notNull(),
  triggerConfig: jsonb("trigger_config").default({}),
  actions: jsonb("actions").default([]),
  status: text("status").default("active"),
  version: integer("version").default(1),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id)
});
var workflowActions = pgTable("smartcrm_workflow_actions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  workflowId: uuid("workflow_id").references(() => workflows.id).notNull(),
  sequence: integer("sequence").notNull(),
  type: text("type").$type().notNull(),
  config: jsonb("config").default({}),
  condition: jsonb("condition"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var workflowRuns = pgTable("smartcrm_workflow_runs", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  workflowId: uuid("workflow_id").references(() => workflows.id).notNull(),
  status: text("status").$type().default("pending"),
  triggerData: jsonb("trigger_data").default({}),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  error: text("error"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var workflowRunLogs = pgTable("smartcrm_workflow_run_logs", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  runId: uuid("run_id").references(() => workflowRuns.id).notNull(),
  actionSequence: integer("action_sequence"),
  status: text("status").default("pending"),
  inputData: jsonb("input_data").default({}),
  outputData: jsonb("output_data").default({}),
  error: text("error"),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow()
});
var workflowCredits = pgTable("smartcrm_workflow_credits", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  tenantId: uuid("tenant_id").references(() => profiles.id).notNull(),
  totalCredits: integer("total_credits").default(0),
  usedCredits: integer("used_credits").default(0),
  resetAt: timestamp("reset_at"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var workflowTemplates = pgTable("smartcrm_workflow_templates", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category"),
  triggerType: text("trigger_type").$type().notNull(),
  actions: jsonb("actions").default([]),
  isPublic: boolean("is_public").default(false),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id)
});
var objectMetadata = pgTable("smartcrm_object_metadata", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  label: text("label").notNull(),
  labelPlural: text("label_plural"),
  description: text("description"),
  icon: text("icon"),
  isCustom: boolean("is_custom").default(false),
  isActive: boolean("is_active").default(true),
  isSystem: boolean("is_system").default(false),
  workspaceId: uuid("workspace_id").references(() => profiles.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var fieldMetadata = pgTable("smartcrm_field_metadata", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  objectMetadataId: uuid("object_metadata_id").references(() => objectMetadata.id, { onDelete: "cascade" }).notNull(),
  name: text("name").notNull(),
  label: text("label").notNull(),
  type: text("type").$type().notNull(),
  description: text("description"),
  icon: text("icon"),
  options: jsonb("options"),
  defaultValue: jsonb("default_value"),
  settings: jsonb("settings"),
  isCustom: boolean("is_custom").default(false),
  isActive: boolean("is_active").default(true),
  isSystem: boolean("is_system").default(false),
  isNullable: boolean("is_nullable").default(true),
  isUnique: boolean("is_unique").default(false),
  workspaceId: uuid("workspace_id").references(() => profiles.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var relationMetadata = pgTable("smartcrm_relation_metadata", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  sourceObjectMetadataId: uuid("source_object_metadata_id").references(() => objectMetadata.id, { onDelete: "cascade" }).notNull(),
  targetObjectMetadataId: uuid("target_object_metadata_id").references(() => objectMetadata.id, { onDelete: "cascade" }).notNull(),
  sourceFieldMetadataId: uuid("source_field_metadata_id").references(() => fieldMetadata.id, { onDelete: "cascade" }).notNull(),
  targetFieldMetadataId: uuid("target_field_metadata_id").references(() => fieldMetadata.id, { onDelete: "cascade" }),
  relationType: text("relation_type").notNull(),
  isCustom: boolean("is_custom").default(false),
  workspaceId: uuid("workspace_id").references(() => profiles.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var views = pgTable("smartcrm_views", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  objectMetadataId: uuid("object_metadata_id").references(() => objectMetadata.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  type: text("type").$type().notNull(),
  kanbanFieldMetadataId: uuid("kanban_field_metadata_id").references(() => fieldMetadata.id),
  filters: jsonb("filters").default([]),
  sorts: jsonb("sorts").default([]),
  visibleFields: jsonb("visible_fields").default([]),
  hiddenFields: jsonb("hidden_fields").default([]),
  aggregations: jsonb("aggregations").default([]),
  visibility: text("visibility").default("personal"),
  isDefault: boolean("is_default").default(false),
  userId: uuid("user_id").references(() => profiles.id),
  workspaceId: uuid("workspace_id").references(() => profiles.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var deals = pgTable("smartcrm_deals", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  value: decimal("value", { precision: 10, scale: 2 }),
  stage: text("stage").notNull(),
  probability: integer("probability").default(0),
  expectedCloseDate: timestamp("expected_close_date"),
  actualCloseDate: timestamp("actual_close_date"),
  description: text("description"),
  status: text("status").default("open"),
  healthScore: integer("health_score"),
  winProbability: integer("win_probability"),
  lastActivityAt: timestamp("last_activity_at"),
  daysInStage: integer("days_in_stage").default(0),
  customFields: jsonb("custom_fields").default({}),
  position: integer("position").default(0),
  idempotencyKey: varchar("idempotency_key", { length: 64 }),
  version: integer("version").default(1),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  contactId: integer("contact_id").references(() => contacts.id),
  profileId: uuid("profile_id").references(() => profiles.id)
});
var tasks = pgTable("smartcrm_tasks", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  status: text("status").default("pending"),
  priority: text("priority").default("medium"),
  dueDate: timestamp("due_date"),
  completedAt: timestamp("completed_at"),
  customFields: jsonb("custom_fields").default({}),
  position: integer("position").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  contactId: integer("contact_id").references(() => contacts.id),
  dealId: integer("deal_id").references(() => deals.id),
  profileId: uuid("profile_id").references(() => profiles.id),
  assignedTo: uuid("assigned_to").references(() => profiles.id)
});
var billingCycles = pgTable("billing_cycles", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  tenantId: uuid("tenant_id"),
  billingPlanId: uuid("billing_plan_id"),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  status: text("status").default("active"),
  totalUsage: jsonb("total_usage").default({}),
  totalCostCents: integer("total_cost_cents").default(0),
  stripeSubscriptionId: text("stripe_subscription_id"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var usageEvents = pgTable("usage_events", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  tenantId: uuid("tenant_id"),
  eventType: text("event_type").notNull(),
  featureName: text("feature_name").notNull(),
  quantity: text("quantity").notNull(),
  unit: text("unit").notNull(),
  costCents: integer("cost_cents").default(0),
  metadata: jsonb("metadata").default({}),
  billingCycleId: uuid("billing_cycle_id"),
  stripeSubscriptionItemId: text("stripe_subscription_item_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var userUsageLimits = pgTable("user_usage_limits", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  tenantId: uuid("tenant_id"),
  featureName: text("feature_name").notNull(),
  limitValue: text("limit_value").notNull(),
  usedValue: text("used_value").default("0"),
  billingCycleId: uuid("billing_cycle_id"),
  isHardLimit: boolean("is_hard_limit").default(false),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var billingNotifications = pgTable("billing_notifications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  notificationType: text("notification_type").notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var usagePlans = pgTable("usage_plans", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  planName: text("plan_name").notNull(),
  displayName: text("display_name").notNull(),
  description: text("description"),
  billingType: text("billing_type").default("subscription"),
  billingInterval: text("billing_interval").default("month"),
  basePriceCents: integer("base_price_cents").default(0),
  pricingTiers: jsonb("pricing_tiers").default([]),
  features: jsonb("features").default([]),
  limits: jsonb("limits").default({}),
  isActive: boolean("is_active").default(true),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var userApiKeys = pgTable("user_api_keys", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").references(() => profiles.id).notNull(),
  provider: text("provider").notNull(),
  apiKey: text("api_key").notNull(),
  model: text("model"),
  isActive: boolean("is_active").default(true),
  isDefault: boolean("is_default").default(false),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var contactCustomFields = pgTable("smartcrm_contact_custom_fields", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  contactId: integer("contact_id").references(() => contacts.id, { onDelete: "cascade" }),
  fieldKey: text("field_key").notNull(),
  fieldValue: jsonb("field_value"),
  createdAt: timestamp("created_at").defaultNow()
});
var contactActivities = pgTable("smartcrm_contact_activities", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  contactId: integer("contact_id").references(() => contacts.id, { onDelete: "cascade" }),
  activityType: text("activity_type").notNull(),
  description: text("description"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow()
});
var automationRules = pgTable("smartcrm_automation_rules", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  trigger: json("trigger"),
  // JSON object defining trigger conditions
  actions: json("actions"),
  // JSON array of actions to perform
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  profileId: uuid("profile_id").references(() => profiles.id)
});
var leadAutomationSettings = pgTable("smartcrm_lead_automation_settings", {
  profileId: uuid("profile_id").primaryKey().references(() => profiles.id),
  scoringModel: text("scoring_model").default("ai-powered").notNull(),
  qualificationThreshold: integer("qualification_threshold").default(70).notNull(),
  createFollowupTasks: boolean("create_followup_tasks").default(true).notNull(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var campaigns = pgTable("smartcrm_campaigns", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  profileId: uuid("profile_id").references(() => profiles.id).notNull(),
  name: text("name").notNull(),
  description: text("description"),
  audience: jsonb("audience").$type().default({}),
  steps: jsonb("steps").$type().default([]),
  status: text("status").default("active").notNull(),
  // active | paused | completed
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var campaignEnrollments = pgTable(
  "smartcrm_campaign_enrollments",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    campaignId: uuid("campaign_id").references(() => campaigns.id, { onDelete: "cascade" }).notNull(),
    contactId: integer("contact_id").references(() => contacts.id, { onDelete: "cascade" }).notNull(),
    nextStep: integer("next_step").default(0).notNull(),
    nextDueAt: timestamp("next_due_at"),
    status: text("status").default("active").notNull(),
    // active | done
    enrolledAt: timestamp("enrolled_at").defaultNow()
  },
  (table) => [unique("smartcrm_campaign_enrollment_unique").on(table.campaignId, table.contactId)]
);
var userCredits = pgTable("user_credits", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull().unique(),
  totalCredits: text("total_credits").notNull().default("0"),
  usedCredits: text("used_credits").notNull().default("0"),
  availableCredits: text("available_credits").notNull().default("0"),
  lifetimePurchased: integer("lifetime_purchased").default(0),
  lifetimeUsed: integer("lifetime_used").default(0),
  lastPurchaseAt: timestamp("last_purchase_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var creditTransactions = pgTable("credit_transactions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: uuid("user_id").notNull(),
  type: text("type").notNull().default("purchase"),
  // 'purchase', 'usage', 'refund', 'admin_grant'
  amount: text("amount").notNull().default("0"),
  // Positive for purchases/grants, negative for usage
  balanceBefore: text("balance_before"),
  balanceAfter: text("balance_after"),
  description: text("description").notNull(),
  stripeTransactionId: text("stripe_transaction_id"),
  usageEventId: text("usage_event_id"),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var resellerCredits = pgTable("reseller_credits", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  resellerId: uuid("reseller_id").references(() => profiles.id).notNull().unique(),
  wholesaleCreditsPurchased: integer("wholesale_credits_purchased").notNull().default(0),
  wholesaleCreditsUsed: integer("wholesale_credits_used").notNull().default(0),
  wholesaleCreditsAvailable: integer("wholesale_credits_available").notNull().default(0),
  totalRevenueCents: integer("total_revenue_cents").notNull().default(0),
  totalProfitCents: integer("total_profit_cents").notNull().default(0),
  lastPurchaseAt: timestamp("last_purchase_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var resellerCreditTransactions = pgTable("reseller_credit_transactions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  resellerId: uuid("reseller_id").references(() => profiles.id).notNull(),
  type: text("type").notNull(),
  // 'wholesale_purchase', 'retail_sale', 'payout'
  creditsAmount: integer("credits_amount").notNull(),
  amountCents: integer("amount_cents"),
  endUserId: uuid("end_user_id").references(() => profiles.id),
  featureKey: text("feature_key"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow()
});
var insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var insertDealSchema = createInsertSchema(deals).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  completedAt: true
});
var insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var insertCommunicationSchema = createInsertSchema(communications).omit({
  id: true,
  createdAt: true
});
var insertNoteSchema = createInsertSchema(notes).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var updateNoteSchema = insertNoteSchema.partial().omit({
  profileId: true
  // Never allow updating profileId
});
var insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  createdAt: true
});

// server/db.ts
var pool = null;
var db = null;
var dbPromise = null;
function initDb() {
  if (!process.env.DATABASE_URL) {
    console.warn("\u26A0\uFE0F  DATABASE_URL not set \u2014 database features disabled");
    return Promise.resolve();
  }
  if (dbPromise) return dbPromise;
  dbPromise = (async () => {
    try {
      pool = new Pool({ connectionString: process.env.DATABASE_URL });
      await pool.query("SELECT 1");
      db = drizzle(pool, { schema: schema_exports });
      console.log("\u2705 Database connected successfully");
    } catch (error) {
      console.error("\u274C Database connection failed:", error);
      throw error;
    }
  })();
  return dbPromise;
}
if (process.env.DATABASE_URL) {
  initDb().catch(() => {
  });
}
var waitForDb = () => initDb();

// server/services/openaiModels.ts
var DEFAULT_MODEL = "gpt-6.2-sol";
var ADVANCED_MODEL = "gpt-6.2-astra";
var IMAGE_MODEL = "gpt-image-2.6-flare";
var IMAGE_MODELS = ["gpt-image-2.6-flare", "gpt-image-2.6-sunburst"];
var LEGACY_DEFAULT = /* @__PURE__ */ new Set([
  "gpt-4o-mini",
  "gpt-3.5-turbo",
  "gpt-4.1-mini",
  "gpt-4.1-nano",
  "o4-mini",
  "o1-mini",
  "gpt-6-luna"
]);
var LEGACY_ADVANCED = /* @__PURE__ */ new Set([
  "gpt-4o",
  "gpt-4",
  "gpt-4-turbo",
  "gpt-4.1",
  "o1",
  "o1-preview",
  "o3",
  "gpt-5",
  "gpt-6.1-sol"
]);
function mapLegacyModel(model) {
  if (!model) return DEFAULT_MODEL;
  const base = model.replace(/-\d{4}-\d{2}-\d{2}$/, "").replace(/-\d{4}$/, "");
  if (LEGACY_DEFAULT.has(base)) return DEFAULT_MODEL;
  if (LEGACY_ADVANCED.has(base)) return ADVANCED_MODEL;
  if (IMAGE_MODELS.includes(base)) return base;
  if (base.startsWith("dall-e") || base.includes("-image")) return IMAGE_MODEL;
  if (base.startsWith("gemini") || base.startsWith("gemma")) {
    return base.includes("pro") ? ADVANCED_MODEL : DEFAULT_MODEL;
  }
  return model;
}

// server/services/userOpenAI.ts
var NO_KEY_MESSAGE = "Add your OpenAI API key in Settings \u2192 API Keys to use AI features.";
async function getUserApiKey(userId, provider = "openai") {
  if (!db || !userId) return null;
  const key = await db.query.userApiKeys.findFirst({
    where: and(
      eq(userApiKeys.userId, userId),
      eq(userApiKeys.provider, provider),
      eq(userApiKeys.isActive, true)
    ),
    orderBy: [desc(userApiKeys.isDefault)]
  });
  return key ? { apiKey: key.apiKey, model: key.model } : null;
}

// server/types/entitlements.ts
var FeatureKey = {
  // Core CRM
  CORE_CRM: "core_crm",
  DASHBOARD: "dashboard",
  CONTACTS: "contacts",
  PIPELINE: "pipeline",
  CALENDAR: "calendar",
  // AI Tools
  AI_TOOLS: "ai_tools",
  AI_GOALS: "ai_goals",
  // Analytics & Intelligence
  ANALYTICS: "analytics",
  BUSINESS_INTELLIGENCE: "business_intelligence",
  SALES_INTELLIGENCE: "sales_intelligence",
  DEAL_INTELLIGENCE_DASHBOARD: "deal_intelligence_dashboard",
  CONTACT_ANALYTICS_DASHBOARD: "contact_analytics_dashboard",
  PIPELINE_INTELLIGENCE: "pipeline_intelligence",
  DEAL_RISK_MONITOR: "deal_risk_monitor",
  SMART_CONVERSION_INSIGHTS: "smart_conversion_insights",
  PIPELINE_HEALTH_DASHBOARD: "pipeline_health_dashboard",
  SALES_CYCLE_ANALYTICS: "sales_cycle_analytics",
  WIN_RATE_INTELLIGENCE: "win_rate_intelligence",
  AI_SALES_FORECAST: "ai_sales_forecast",
  COMPETITOR_INSIGHTS: "competitor_insights",
  REVENUE_INTELLIGENCE: "revenue_intelligence",
  // Contact Enhancements
  CONTACT_ENHANCEMENTS: "contact_enhancements",
  AI_CONTACT_ENRICHMENT: "ai_contact_enrichment",
  AI_LEAD_SCORING: "ai_lead_scoring",
  CUSTOM_FIELDS: "custom_fields",
  CONTACT_ACTIVITY_TRACKING: "contact_activity_tracking",
  BULK_CONTACT_OPERATIONS: "bulk_contact_operations",
  // Communication Hub
  COMMUNICATION_HUB: "communication_hub",
  APPOINTMENTS: "appointments",
  VIDEO_EMAIL: "video_email",
  TEXT_MESSAGES: "text_messages",
  PHONE_SYSTEM: "phone_system",
  VOICE_PROFILES: "voice_profiles",
  INVOICING: "invoicing",
  LEAD_AUTOMATION: "lead_automation",
  FORMS_SURVEYS: "forms_surveys",
  BUSINESS_ANALYZER: "business_analyzer",
  CONTENT_LIBRARY: "content_library",
  CIRCLE_PROSPECTING: "circle_prospecting",
  CONNECTED_APPS: "connected_apps",
  FUNNELCRAFT_AI: "funnelcraft_ai",
  SMARTCRM_CLOSER: "smartcrm_closer",
  CONTENT_AI: "content_ai",
  BILLING_CREDITS: "billing_credits",
  BUY_CREDITS: "buy_credits",
  // White Label
  WHITE_LABEL: "white_label",
  WHITE_LABEL_CUSTOMIZATION: "white_label_customization",
  WHITE_LABEL_MANAGEMENT: "white_label_management",
  MULTI_TENANT_FEATURES: "multi_tenant_features",
  CUSTOM_BRANDING: "custom_branding",
  DOMAIN_MANAGEMENT: "domain_management",
  PACKAGE_BUILDER: "package_builder",
  REVENUE_SHARING: "revenue_sharing",
  PARTNER_DASHBOARD: "partner_dashboard",
  PARTNER_ONBOARDING: "partner_onboarding",
  BRAND_ASSET_MANAGEMENT: "brand_asset_management",
  THEME_CUSTOMIZATION: "theme_customization",
  CUSTOM_DOMAIN_SETUP: "custom_domain_setup",
  FEATURE_PACKAGE_CONFIGURATION: "feature_package_configuration",
  // Admin & System
  OPENCLAW: "openclaw",
  ADMIN_PANEL: "admin_panel",
  FEATURE_MANAGEMENT: "feature_management",
  USER_MANAGEMENT: "user_management",
  SYSTEM_MONITORING: "system_monitoring",
  SECURITY_AUDIT_LOGS: "security_audit_logs",
  COMPLIANCE_TOOLS: "compliance_tools",
  SECURITY_COMPLIANCE: "security_compliance"
};

// server/services/aiStream.ts
var json2 = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
async function checkAIToolsEntitlement(userId, userEmail) {
  return new Promise((resolve) => {
    const res = {
      statusCode: 200,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(body) {
        resolve(json2(this.statusCode, body));
      }
    };
    requireEntitlement(FeatureKey.AI_TOOLS)({ userId, userEmail }, res, () => resolve(null)).catch(
      () => resolve(json2(500, { error: "Entitlement check failed" }))
    );
  });
}
async function handleAIStream(request, deps = {}) {
  const verifyToken = deps.verifyToken ?? verifySupabaseToken;
  const checkEntitlement = deps.checkEntitlement ?? checkAIToolsEntitlement;
  const getApiKey = deps.getApiKey ?? getUserApiKey;
  const createClient3 = deps.createClient ?? ((apiKey) => new OpenAI2({ apiKey }));
  if (request.method !== "POST") return json2(405, { error: "Method not allowed" });
  const auth = request.headers.get("authorization") || "";
  const user = auth.startsWith("Bearer ") ? await verifyToken(auth.slice(7)) : null;
  if (!user) return json2(401, { error: "Unauthorized - Not authenticated" });
  const denied = await checkEntitlement(user.id, user.email);
  if (denied) return denied;
  let body;
  try {
    body = await request.json();
  } catch {
    return json2(400, { error: "Invalid JSON body" });
  }
  const messages = Array.isArray(body?.messages) ? body.messages.filter((m) => m && typeof m.content === "string" && ["user", "assistant", "system"].includes(m.role)) : [];
  if (!messages.some((m) => m.role === "user")) return json2(400, { error: "messages must include a user message" });
  if (!deps.getApiKey) await waitForDb().catch(() => {
  });
  const key = await getApiKey(user.id);
  if (!key) return json2(400, { success: false, error: NO_KEY_MESSAGE, code: "NO_API_KEY" });
  const model = body.tier === "advanced" ? ADVANCED_MODEL : mapLegacyModel(key.model);
  const system = [body.system, ...messages.filter((m) => m.role === "system").map((m) => m.content)].filter(Boolean).join("\n\n");
  let upstream;
  try {
    upstream = await createClient3(key.apiKey).responses.create({
      model,
      ...system ? { instructions: system } : {},
      input: messages.filter((m) => m.role !== "system").map((m) => ({ role: m.role, content: m.content })),
      max_output_tokens: Math.min(Number(body.maxTokens) || 2e3, 8e3),
      store: false,
      stream: true
    });
  } catch (error) {
    return json2(502, { success: false, error: error?.message || "AI request failed" });
  }
  const encoder = new TextEncoder();
  const send = (controller, data) => controller.enqueue(encoder.encode(`data: ${typeof data === "string" ? data : JSON.stringify(data)}

`));
  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of upstream) {
          if (event?.type === "response.output_text.delta" && event.delta) {
            send(controller, { content: event.delta });
          } else if (event?.type === "error" || event?.type === "response.failed") {
            send(controller, { error: event.message || event.response?.error?.message || "AI request failed" });
          }
        }
      } catch (error) {
        send(controller, { error: error?.message || "AI stream interrupted" });
      }
      send(controller, "[DONE]");
      controller.close();
    }
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no"
    }
  });
}

// server/ai-stream.ts
var ai_stream_default = async (request) => handleAIStream(request);
var config = { path: "/api/ai/stream" };
export {
  config,
  ai_stream_default as default
};
