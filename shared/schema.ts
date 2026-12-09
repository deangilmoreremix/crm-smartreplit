import {
  pgTable,
  text,
  serial,
  integer,
  boolean,
  timestamp,
  decimal,
  jsonb,
  json,
  varchar,
  uuid,
  pgEnum,
  unique,
  date,
} from 'drizzle-orm/pg-core';
import { relations, sql } from 'drizzle-orm';
import { createInsertSchema } from 'drizzle-zod';

export const userRoles = ['super_admin', 'wl_user', 'regular_user'] as const;
export type UserRole = (typeof userRoles)[number];

export const productTiers = [
  'super_admin',
  'whitelabel',
  'smartcrm_bundle',
  'smartcrm',
  'sales_maximizer',
  'ai_boost_unlimited',
  'ai_communication',
] as const;
export type ProductTier = (typeof productTiers)[number];

export const fieldTypes = [
  'ACTOR',
  'ADDRESS',
  'ARRAY',
  'BOOLEAN',
  'CURRENCY',
  'DATE',
  'DATE_TIME',
  'EMAILS',
  'FILES',
  'FULL_NAME',
  'LINKS',
  'MORPH_RELATION',
  'MULTI_SELECT',
  'NUMBER',
  'NUMERIC',
  'PHONES',
  'POSITION',
  'RATING',
  'RAW_JSON',
  'RELATION',
  'RICH_TEXT',
  'SELECT',
  'TEXT',
  'TS_VECTOR',
  'UUID',
] as const;
export type FieldType = (typeof fieldTypes)[number];

export const viewTypes = ['table', 'kanban', 'calendar'] as const;
export type ViewType = (typeof viewTypes)[number];

export const workflowTriggerTypes = [
  'RECORD_CREATED',
  'RECORD_UPDATED',
  'RECORD_DELETED',
  'MANUAL',
  'SCHEDULED',
  'WEBHOOK',
  'AI_COMPLETED',
] as const;
export type WorkflowTriggerType = (typeof workflowTriggerTypes)[number];

export const workflowRunStatus = [
  'pending',
  'running',
  'completed',
  'failed',
  'cancelled',
] as const;
export type WorkflowRunStatus = (typeof workflowRunStatus)[number];

export const actionTypes = [
  'SEND_EMAIL',
  'UPDATE_FIELD',
  'CREATE_RECORD',
  'CREATE_TASK',
  'CREATE_NOTE',
  'WEBHOOK',
  'CODE',
  'WAIT',
  'BRANCH',
  'ITERATE',
  'SEND_SMS',
  'CREATE_DEAL',
  'CREATE_CONTACT',
] as const;
export type ActionType = (typeof actionTypes)[number];

export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey(),
  username: text('username').unique(),
  firstName: text('first_name'),
  lastName: text('last_name'),
  role: text('role').default('regular_user'),
  productTier: text('product_tier'),
  avatar: text('avatar_url'),
  appContext: text('app_context').default('smartcrm'),
  emailTemplateSet: text('email_template_set').default('smartcrm'),
  version: integer('version').default(1),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const contacts = pgTable('smartcrm_contacts', {
  id: serial('id').primaryKey(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  email: text('email'),
  phone: text('phone'),
  company: text('company'),
  address: text('address'),
  city: text('city'),
  state: text('state'),
  zipCode: text('zip_code'),
  country: text('country'),
  industry: text('industry'),
  source: text('source'),
  tags: text('tags').array(),
  notes: text('notes'),
  status: text('status').default('active'),
  score: decimal('score', { precision: 3, scale: 2 }), // 0-1; null until the contact is scored
  healthScore: integer('health_score'),
  enrichmentData: jsonb('enrichment_data'),
  lastEnrichedAt: timestamp('last_enriched_at', { withTimezone: true }),
  linkedinUrl: text('linkedin_url'),
  linkedinData: jsonb('linkedin_data'),
  linkedinSyncedAt: timestamp('linkedin_synced_at'),
  mailchimpId: text('mailchimp_id'),
  mailchimpEmailId: text('mailchimp_email_id'),
  mailchimpTags: text('mailchimp_tags').array(),
  mailchimpStatus: text('mailchimp_status'),
  mailchimpMergeFields: jsonb('mailchimp_merge_fields'),
  mailchimpStats: jsonb('mailchimp_stats'),
  mailchimpSyncedAt: timestamp('mailchimp_synced_at'),
  customFields: json('custom_fields'),
  position: integer('position').default(0),
  idempotencyKey: varchar('idempotency_key', { length: 64 }),
  version: integer('version').default(1),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  profileId: uuid('profile_id').references(() => profiles.id),
});

export const partners = pgTable('partners', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull(),
  email: text('email').notNull(),
  company: text('company'),
  phone: text('phone'),
  status: text('status').default('active'),
  tierId: uuid('tier_id'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const partnerTiers = pgTable('partner_tiers', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull(),
  commissionRate: decimal('commission_rate', { precision: 5, scale: 2 }).default('0'),
  tierFeatures: jsonb('tier_features').default([]),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const partnerMetrics = pgTable('partner_metrics', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  partnerId: uuid('partner_id')
    .references(() => partners.id)
    .notNull(),
  period: text('period').notNull(),
  totalSales: decimal('total_sales', { precision: 12, scale: 2 }).default('0'),
  totalCommission: decimal('total_commission', { precision: 12, scale: 2 }).default('0'),
  totalCustomers: integer('total_customers').default(0),
  newCustomers: integer('new_customers').default(0),
  churnedCustomers: integer('churned_customers').default(0),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const partnerCustomers = pgTable('partner_customers', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  partnerId: uuid('partner_id')
    .references(() => partners.id)
    .notNull(),
  customerEmail: text('customer_email').notNull(),
  customerName: text('customer_name'),
  subscriptionStatus: text('subscription_status').default('active'),
  subscriptionTier: text('subscription_tier'),
  mrr: decimal('mrr', { precision: 10, scale: 2 }).default('0'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const commissions = pgTable('commissions', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  partnerId: uuid('partner_id')
    .references(() => partners.id)
    .notNull(),
  customerId: uuid('customer_id').references(() => partnerCustomers.id),
  amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
  status: text('status').default('pending'),
  payoutId: uuid('payout_id'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const payouts = pgTable('payouts', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  partnerId: uuid('partner_id')
    .references(() => partners.id)
    .notNull(),
  amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
  status: text('status').default('pending'),
  paidAt: timestamp('paid_at'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const featurePackages = pgTable('feature_packages', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull(),
  description: text('description'),
  features: jsonb('features').notNull(),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const tenantConfigs = pgTable('tenant_configs', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  tenantId: text('tenant_id').notNull().unique(),
  config: jsonb('config').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const userWLSettings = pgTable('user_wl_settings', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id')
    .references(() => profiles.id)
    .notNull(),
  partnerId: uuid('partner_id').references(() => partners.id),
  wlConfigId: uuid('wl_config_id'),
  preferences: jsonb('preferences').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const partnerWLConfigs = pgTable('partner_wl_configs', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  partnerId: uuid('partner_id')
    .references(() => partners.id)
    .notNull(),
  packageId: uuid('package_id'),
  customDomain: text('custom_domain'),
  branding: jsonb('branding').default({}),
  settings: jsonb('settings').default({}),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const whiteLabelPackages = pgTable('white_label_packages', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull(),
  description: text('description'),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  interval: text('interval').default('month'),
  features: jsonb('features').default([]),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const entitlements = pgTable('smartcrm_entitlements', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id')
    .references(() => profiles.id)
    .notNull(),
  productTier: text('product_tier').notNull(),
  status: text('status').default('active'),
  startedAt: timestamp('started_at').defaultNow(),
  expiresAt: timestamp('expires_at'),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const roles = pgTable('roles', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull().unique(),
  description: text('description'),
  permissions: jsonb('permissions').default([]),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const permissions = pgTable('permissions', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull().unique(),
  resource: text('resource').notNull(),
  action: text('action').notNull(),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const userRolesTable = pgTable('smartcrm_user_roles', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id')
    .references(() => profiles.id)
    .notNull(),
  roleId: uuid('role_id')
    .references(() => roles.id)
    .notNull(),
  tenantId: text('tenant_id'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const appointments = pgTable('smartcrm_appointments', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  title: text('title').notNull(),
  description: text('description'),
  startTime: timestamp('start_time').notNull(),
  endTime: timestamp('end_time').notNull(),
  timezone: text('timezone'),
  location: text('location'),
  status: text('status').default('scheduled'),
  attendees: jsonb('attendees').default([]),
  recurrence: jsonb('recurrence'),
  reminders: jsonb('reminders').default([]),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  profileId: uuid('profile_id').references(() => profiles.id),
  contactId: integer('contact_id').references(() => contacts.id),
});

export const notes = pgTable('smartcrm_notes', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  title: text('title'),
  content: text('content').notNull(),
  type: text('type').default('general'),
  isPinned: boolean('is_pinned').default(false),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  profileId: uuid('profile_id').references(() => profiles.id),
  contactId: integer('contact_id').references(() => contacts.id),
  // Rich-text (tiptap) body; `content` stays populated with the plain text for legacy readers.
  body_json: jsonb('body_json'),
  body_text: text('body_text'),
});

export const communications = pgTable('smartcrm_communications', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  type: text('type').notNull(),
  direction: text('direction').default('outbound'),
  subject: text('subject'),
  content: text('content'),
  status: text('status').default('sent'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  profileId: uuid('profile_id').references(() => profiles.id),
  contactId: integer('contact_id').references(() => contacts.id),
});

export const documents = pgTable('smartcrm_documents', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull(),
  type: text('type').notNull(),
  url: text('url'),
  size: integer('size'),
  mimeType: text('mime_type'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  profileId: uuid('profile_id').references(() => profiles.id),
  contactId: integer('contact_id').references(() => contacts.id),
});

export const aiQueries = pgTable('smartcrm_ai_queries', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  query: text('query').notNull(),
  response: text('response'),
  model: text('model'),
  tokensUsed: integer('tokens_used'),
  cost: decimal('cost', { precision: 10, scale: 4 }),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  profileId: uuid('profile_id').references(() => profiles.id),
});

export const userAiTokens = pgTable('smartcrm_user_ai_tokens', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  totalTokens: integer('total_tokens').default(0),
  usedTokens: integer('used_tokens').default(0),
  purchasedTokens: integer('purchased_tokens').default(0),
  freeTierTokens: integer('free_tier_tokens').default(0),
  resetAt: timestamp('reset_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  profileId: uuid('profile_id')
    .references(() => profiles.id)
    .notNull(),
});

export const tokenTransactions = pgTable('smartcrm_token_transactions', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  type: text('type').notNull(),
  amount: integer('amount').notNull(),
  balance: integer('balance').notNull(),
  description: text('description'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  profileId: uuid('profile_id')
    .references(() => profiles.id)
    .notNull(),
});

export const userGeneratedImages = pgTable('smartcrm_user_generated_images', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  prompt: text('prompt').notNull(),
  imageUrl: text('image_url'),
  model: text('model'),
  size: text('size'),
  style: text('style'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  profileId: uuid('profile_id')
    .references(() => profiles.id)
    .notNull(),
});

export const features = pgTable('smartcrm_features', {
  id: serial('id').primaryKey(),
  featureKey: text('feature_key').unique(),
  dependsOn: text('depends_on')
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  name: text('name').notNull().unique(),
  description: text('description'),
  category: text('category'),
  isEnabled: boolean('is_enabled').default(true),
  config: jsonb('config').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const userFeatures = pgTable(
  'smartcrm_user_features',
  {
    id: serial('id').primaryKey(),
    userId: uuid('user_id')
      .references(() => profiles.id)
      .notNull(),
    featureId: integer('feature_id')
      .references(() => features.id)
      .notNull(),
    isEnabled: boolean('is_enabled').default(false),
    metadata: jsonb('metadata').default({}),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    grantedBy: uuid('granted_by'),
    grantedAt: timestamp('granted_at', { withTimezone: true }).defaultNow(),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
  },
  (t) => ({
    userFeatureUnique: unique('smartcrm_user_features_user_feature_uidx').on(t.userId, t.featureId),
  })
);

export const packageFeatures = pgTable('smartcrm_package_features', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  package: text('package').notNull(),
  featureKey: text('feature_key').notNull(),
  enabled: boolean('enabled').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
});

export const userEntitlements = pgTable('smartcrm_user_entitlements', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id'),
  email: text('email').notNull(),
  package: text('package').notNull().default('regular'),
});

export const aiFeatureDefinitions = pgTable('smartcrm_ai_feature_definitions', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  featureKey: text('feature_key').unique().notNull(),
  featureName: text('feature_name').notNull(),
  description: text('description'),
  category: text('category'),
  baseCreditCost: integer('base_credit_cost').notNull().default(10),
  minCreditCost: integer('min_credit_cost').default(1),
  maxCreditCost: integer('max_credit_cost').default(1000),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const aiFeatureUsage = pgTable('smartcrm_ai_feature_usage', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id')
    .references(() => profiles.id)
    .notNull(),
  resellerId: uuid('reseller_id').references(() => profiles.id),
  featureKey: text('feature_key').notNull(),
  creditsCharged: integer('credits_charged').notNull(),
  creditsPaidToPlatform: integer('credits_paid_to_platform').notNull(),
  resellerProfitCredits: integer('reseller_profit_credits').default(0),
  context: jsonb('context').default({}),
  createdAt: timestamp('created_at').defaultNow(),
});

export const aiResellerPricing = pgTable(
  'smartcrm_ai_reseller_pricing',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    resellerId: uuid('reseller_id')
      .references(() => profiles.id)
      .notNull(),
    featureKey: text('feature_key').notNull(),
    retailCreditCost: integer('retail_credit_cost').notNull(),
    wholesaleCreditCost: integer('wholesale_credit_cost').notNull(),
    isActive: boolean('is_active').default(true),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
  },
  (table) => [unique('unique_reseller_feature').on(table.resellerId, table.featureKey)]
);

export const workflows = pgTable('smartcrm_workflows', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull(),
  description: text('description'),
  triggerType: text('trigger_type').$type<WorkflowTriggerType>().notNull(),
  triggerConfig: jsonb('trigger_config').default({}),
  actions: jsonb('actions').default([]),
  status: text('status').default('active'),
  version: integer('version').default(1),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  profileId: uuid('profile_id').references(() => profiles.id),
});

export const workflowActions = pgTable('smartcrm_workflow_actions', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  workflowId: uuid('workflow_id')
    .references(() => workflows.id)
    .notNull(),
  sequence: integer('sequence').notNull(),
  type: text('type').$type<ActionType>().notNull(),
  config: jsonb('config').default({}),
  condition: jsonb('condition'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const workflowRuns = pgTable('smartcrm_workflow_runs', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  workflowId: uuid('workflow_id')
    .references(() => workflows.id)
    .notNull(),
  status: text('status').$type<WorkflowRunStatus>().default('pending'),
  triggerData: jsonb('trigger_data').default({}),
  startedAt: timestamp('started_at'),
  completedAt: timestamp('completed_at'),
  error: text('error'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const workflowRunLogs = pgTable('smartcrm_workflow_run_logs', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  runId: uuid('run_id')
    .references(() => workflowRuns.id)
    .notNull(),
  actionSequence: integer('action_sequence'),
  status: text('status').default('pending'),
  inputData: jsonb('input_data').default({}),
  outputData: jsonb('output_data').default({}),
  error: text('error'),
  startedAt: timestamp('started_at'),
  completedAt: timestamp('completed_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const workflowCredits = pgTable('smartcrm_workflow_credits', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  tenantId: uuid('tenant_id')
    .references(() => profiles.id)
    .notNull(),
  totalCredits: integer('total_credits').default(0),
  usedCredits: integer('used_credits').default(0),
  resetAt: timestamp('reset_at'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const workflowTemplates = pgTable('smartcrm_workflow_templates', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull(),
  description: text('description'),
  category: text('category'),
  triggerType: text('trigger_type').$type<WorkflowTriggerType>().notNull(),
  actions: jsonb('actions').default([]),
  isPublic: boolean('is_public').default(false),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  profileId: uuid('profile_id').references(() => profiles.id),
});

export const objectMetadata = pgTable('smartcrm_object_metadata', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  name: text('name').notNull(),
  label: text('label').notNull(),
  labelPlural: text('label_plural'),
  description: text('description'),
  icon: text('icon'),
  isCustom: boolean('is_custom').default(false),
  isActive: boolean('is_active').default(true),
  isSystem: boolean('is_system').default(false),
  workspaceId: uuid('workspace_id').references(() => profiles.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const fieldMetadata = pgTable('smartcrm_field_metadata', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  objectMetadataId: uuid('object_metadata_id')
    .references(() => objectMetadata.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  label: text('label').notNull(),
  type: text('type').$type<FieldType>().notNull(),
  description: text('description'),
  icon: text('icon'),
  options: jsonb('options'),
  defaultValue: jsonb('default_value'),
  settings: jsonb('settings'),
  isCustom: boolean('is_custom').default(false),
  isActive: boolean('is_active').default(true),
  isSystem: boolean('is_system').default(false),
  isNullable: boolean('is_nullable').default(true),
  isUnique: boolean('is_unique').default(false),
  workspaceId: uuid('workspace_id').references(() => profiles.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const relationMetadata = pgTable('smartcrm_relation_metadata', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  sourceObjectMetadataId: uuid('source_object_metadata_id')
    .references(() => objectMetadata.id, { onDelete: 'cascade' })
    .notNull(),
  targetObjectMetadataId: uuid('target_object_metadata_id')
    .references(() => objectMetadata.id, { onDelete: 'cascade' })
    .notNull(),
  sourceFieldMetadataId: uuid('source_field_metadata_id')
    .references(() => fieldMetadata.id, { onDelete: 'cascade' })
    .notNull(),
  targetFieldMetadataId: uuid('target_field_metadata_id').references(() => fieldMetadata.id, {
    onDelete: 'cascade',
  }),
  relationType: text('relation_type').notNull(),
  isCustom: boolean('is_custom').default(false),
  workspaceId: uuid('workspace_id').references(() => profiles.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const views = pgTable('smartcrm_views', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  objectMetadataId: uuid('object_metadata_id').references(() => objectMetadata.id, {
    onDelete: 'cascade',
  }),
  name: text('name').notNull(),
  type: text('type').$type<ViewType>().notNull(),
  kanbanFieldMetadataId: uuid('kanban_field_metadata_id').references(() => fieldMetadata.id),
  filters: jsonb('filters').default([]),
  sorts: jsonb('sorts').default([]),
  visibleFields: jsonb('visible_fields').default([]),
  hiddenFields: jsonb('hidden_fields').default([]),
  aggregations: jsonb('aggregations').default([]),
  visibility: text('visibility').default('personal'),
  isDefault: boolean('is_default').default(false),
  userId: uuid('user_id').references(() => profiles.id),
  workspaceId: uuid('workspace_id').references(() => profiles.id),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const deals = pgTable('smartcrm_deals', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  value: decimal('value', { precision: 10, scale: 2 }),
  stage: text('stage').notNull(),
  probability: integer('probability').default(0),
  expectedCloseDate: timestamp('expected_close_date'),
  actualCloseDate: timestamp('actual_close_date'),
  description: text('description'),
  status: text('status').default('open'),
  healthScore: integer('health_score'),
  winProbability: integer('win_probability'),
  lastActivityAt: timestamp('last_activity_at'),
  daysInStage: integer('days_in_stage').default(0),
  customFields: jsonb('custom_fields').default({}),
  position: integer('position').default(0),
  idempotencyKey: varchar('idempotency_key', { length: 64 }),
  version: integer('version').default(1),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  contactId: integer('contact_id').references(() => contacts.id),
  profileId: uuid('profile_id').references(() => profiles.id),
});

export const tasks = pgTable('smartcrm_tasks', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  status: text('status').default('pending'),
  priority: text('priority').default('medium'),
  dueDate: timestamp('due_date'),
  completedAt: timestamp('completed_at'),
  customFields: jsonb('custom_fields').default({}),
  position: integer('position').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  contactId: integer('contact_id').references(() => contacts.id),
  dealId: integer('deal_id').references(() => deals.id),
  profileId: uuid('profile_id').references(() => profiles.id),
  assignedTo: uuid('assigned_to').references(() => profiles.id),
});

export const billingCycles = pgTable('billing_cycles', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id')
    .references(() => profiles.id)
    .notNull(),
  tenantId: uuid('tenant_id'),
  billingPlanId: uuid('billing_plan_id'),
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date').notNull(),
  status: text('status').default('active'),
  totalUsage: jsonb('total_usage').default({}),
  totalCostCents: integer('total_cost_cents').default(0),
  stripeSubscriptionId: text('stripe_subscription_id'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const usageEvents = pgTable('usage_events', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id')
    .references(() => profiles.id)
    .notNull(),
  tenantId: uuid('tenant_id'),
  eventType: text('event_type').notNull(),
  featureName: text('feature_name').notNull(),
  quantity: text('quantity').notNull(),
  unit: text('unit').notNull(),
  costCents: integer('cost_cents').default(0),
  metadata: jsonb('metadata').default({}),
  billingCycleId: uuid('billing_cycle_id'),
  stripeSubscriptionItemId: text('stripe_subscription_item_id'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const userUsageLimits = pgTable('user_usage_limits', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id')
    .references(() => profiles.id)
    .notNull(),
  tenantId: uuid('tenant_id'),
  featureName: text('feature_name').notNull(),
  limitValue: text('limit_value').notNull(),
  usedValue: text('used_value').default('0'),
  billingCycleId: uuid('billing_cycle_id'),
  isHardLimit: boolean('is_hard_limit').default(false),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const billingNotifications = pgTable('billing_notifications', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id')
    .references(() => profiles.id)
    .notNull(),
  notificationType: text('notification_type').notNull(),
  title: text('title').notNull(),
  message: text('message').notNull(),
  isRead: boolean('is_read').default(false),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const usagePlans = pgTable('usage_plans', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  planName: text('plan_name').notNull(),
  displayName: text('display_name').notNull(),
  description: text('description'),
  billingType: text('billing_type').default('subscription'),
  billingInterval: text('billing_interval').default('month'),
  basePriceCents: integer('base_price_cents').default(0),
  pricingTiers: jsonb('pricing_tiers').default([]),
  features: jsonb('features').default([]),
  limits: jsonb('limits').default({}),
  isActive: boolean('is_active').default(true),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const userApiKeys = pgTable('user_api_keys', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id')
    .references(() => profiles.id)
    .notNull(),
  provider: text('provider').notNull(),
  apiKey: text('api_key').notNull(),
  model: text('model'),
  isActive: boolean('is_active').default(true),
  isDefault: boolean('is_default').default(false),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export type InsertBillingCycle = typeof billingCycles.$inferInsert;
export type InsertUsageEvent = typeof usageEvents.$inferInsert;
export type InsertUserUsageLimit = typeof userUsageLimits.$inferInsert;
export type InsertBillingNotification = typeof billingNotifications.$inferInsert;
export type InsertUsagePlan = typeof usagePlans.$inferInsert;
export type InsertUserApiKey = typeof userApiKeys.$inferInsert;
export type BillingCycle = typeof billingCycles.$inferSelect;
export type UsageEvent = typeof usageEvents.$inferSelect;
export type UserUsageLimit = typeof userUsageLimits.$inferSelect;
export type BillingNotification = typeof billingNotifications.$inferSelect;
export type UsagePlan = typeof usagePlans.$inferSelect;
export type UserApiKey = typeof userApiKeys.$inferSelect;
export type Payout = typeof payouts.$inferSelect;
export type Commission = typeof commissions.$inferSelect;
export type Partner = typeof partners.$inferSelect;
export type PartnerTier = typeof partnerTiers.$inferSelect;
export type Entitlement = typeof entitlements.$inferSelect;
export type InsertEntitlement = typeof entitlements.$inferInsert;
export type UserCredits = typeof userCredits.$inferSelect;
export type InsertUserCredits = typeof userCredits.$inferInsert;
export type CreditTransaction = typeof creditTransactions.$inferSelect;
export type InsertCreditTransaction = typeof creditTransactions.$inferInsert;
export type AIFeatureUsage = typeof aiFeatureUsage.$inferSelect;
export type InsertAIFeatureUsage = typeof aiFeatureUsage.$inferInsert;
export type InsertResellerCreditTransaction = typeof resellerCreditTransactions.$inferInsert;
export type InsertCommission = typeof commissions.$inferInsert;
export type InsertPayout = typeof payouts.$inferInsert;

// Restored definitions still imported by server routes/services
// (accidentally dropped from this file in 00a8405)

export const contactCustomFields = pgTable('smartcrm_contact_custom_fields', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  contactId: integer('contact_id').references(() => contacts.id, { onDelete: 'cascade' }),
  fieldKey: text('field_key').notNull(),
  fieldValue: jsonb('field_value'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const contactActivities = pgTable('smartcrm_contact_activities', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  contactId: integer('contact_id').references(() => contacts.id, { onDelete: 'cascade' }),
  activityType: text('activity_type').notNull(),
  description: text('description'),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const automationRules = pgTable('smartcrm_automation_rules', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  trigger: json('trigger'), // JSON object defining trigger conditions
  actions: json('actions'), // JSON array of actions to perform
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  profileId: uuid('profile_id').references(() => profiles.id),
});

// Lead Automation (campaigns, enrollments, per-user settings). Steps create CRM tasks; nothing is sent automatically.
export type CampaignStep = {
  day: number;
  channel: 'email' | 'call' | 'sms' | 'task';
  title: string;
  message: string;
};
export type CampaignAudience = { statuses?: string[]; sources?: string[]; tags?: string[] };

export const leadAutomationSettings = pgTable('smartcrm_lead_automation_settings', {
  profileId: uuid('profile_id')
    .primaryKey()
    .references(() => profiles.id),
  scoringModel: text('scoring_model').default('ai-powered').notNull(),
  qualificationThreshold: integer('qualification_threshold').default(70).notNull(),
  createFollowupTasks: boolean('create_followup_tasks').default(true).notNull(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const campaigns = pgTable('smartcrm_campaigns', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  profileId: uuid('profile_id')
    .references(() => profiles.id)
    .notNull(),
  name: text('name').notNull(),
  description: text('description'),
  audience: jsonb('audience').$type<CampaignAudience>().default({}),
  steps: jsonb('steps').$type<CampaignStep[]>().default([]),
  status: text('status').default('active').notNull(), // active | paused | completed
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const campaignEnrollments = pgTable(
  'smartcrm_campaign_enrollments',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    campaignId: uuid('campaign_id')
      .references(() => campaigns.id, { onDelete: 'cascade' })
      .notNull(),
    contactId: integer('contact_id')
      .references(() => contacts.id, { onDelete: 'cascade' })
      .notNull(),
    nextStep: integer('next_step').default(0).notNull(),
    nextDueAt: timestamp('next_due_at'),
    status: text('status').default('active').notNull(), // active | done
    enrolledAt: timestamp('enrolled_at').defaultNow(),
  },
  (table) => [unique('smartcrm_campaign_enrollment_unique').on(table.campaignId, table.contactId)]
);

export const userCredits = pgTable('user_credits', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: text('user_id').notNull().unique(),
  totalCredits: text('total_credits').notNull().default('0'),
  usedCredits: text('used_credits').notNull().default('0'),
  availableCredits: text('available_credits').notNull().default('0'),
  lifetimePurchased: integer('lifetime_purchased').default(0),
  lifetimeUsed: integer('lifetime_used').default(0),
  lastPurchaseAt: timestamp('last_purchase_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const creditTransactions = pgTable('credit_transactions', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: uuid('user_id').notNull(),
  type: text('type').notNull().default('purchase'), // 'purchase', 'usage', 'refund', 'admin_grant'
  amount: text('amount').notNull().default('0'), // Positive for purchases/grants, negative for usage
  balanceBefore: text('balance_before'),
  balanceAfter: text('balance_after'),
  description: text('description').notNull(),
  stripeTransactionId: text('stripe_transaction_id'),
  usageEventId: text('usage_event_id'),
  metadata: jsonb('metadata').default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const resellerCredits = pgTable('reseller_credits', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  resellerId: uuid('reseller_id')
    .references(() => profiles.id)
    .notNull()
    .unique(),
  wholesaleCreditsPurchased: integer('wholesale_credits_purchased').notNull().default(0),
  wholesaleCreditsUsed: integer('wholesale_credits_used').notNull().default(0),
  wholesaleCreditsAvailable: integer('wholesale_credits_available').notNull().default(0),
  totalRevenueCents: integer('total_revenue_cents').notNull().default(0),
  totalProfitCents: integer('total_profit_cents').notNull().default(0),
  lastPurchaseAt: timestamp('last_purchase_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const resellerCreditTransactions = pgTable('reseller_credit_transactions', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  resellerId: uuid('reseller_id')
    .references(() => profiles.id)
    .notNull(),
  type: text('type').notNull(), // 'wholesale_purchase', 'retail_sale', 'payout'
  creditsAmount: integer('credits_amount').notNull(),
  amountCents: integer('amount_cents'),
  endUserId: uuid('end_user_id').references(() => profiles.id),
  featureKey: text('feature_key'),
  description: text('description'),
  metadata: json('metadata'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDealSchema = createInsertSchema(deals).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  completedAt: true,
});

export const updateTaskSchema = insertTaskSchema.partial().omit({
  profileId: true, // Never allow updating profileId
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateAppointmentSchema = insertAppointmentSchema.partial().omit({
  profileId: true, // Never allow updating profileId
});

export const insertCommunicationSchema = createInsertSchema(communications).omit({
  id: true,
  createdAt: true,
});

export const insertNoteSchema = createInsertSchema(notes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateNoteSchema = insertNoteSchema.partial().omit({
  profileId: true, // Never allow updating profileId
});

export const insertDocumentSchema = createInsertSchema(documents).omit({
  id: true,
  createdAt: true,
});

// ---- Circle Prospecting ----
export const prospectStatuses = [
  'prospect',
  'contacted',
  'engaged',
  'qualified',
  'converted',
] as const;

export const prospectCircles = pgTable('smartcrm_prospect_circles', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  profileId: uuid('profile_id')
    .references(() => profiles.id)
    .notNull(),
  name: text('name').notNull(),
  industries: text('industries')
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const prospects = pgTable('smartcrm_prospects', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  profileId: uuid('profile_id')
    .references(() => profiles.id)
    .notNull(),
  circleId: uuid('circle_id').references(() => prospectCircles.id, { onDelete: 'set null' }),
  name: text('name').notNull(),
  company: text('company').notNull().default(''),
  title: text('title').notNull().default(''),
  location: text('location').notNull().default(''),
  industry: text('industry').notNull().default(''),
  connections: integer('connections').notNull().default(0),
  engagement: decimal('engagement', { precision: 4, scale: 3 }).notNull().default('0'),
  status: text('status').notNull().default('prospect'),
  socialProfiles: jsonb('social_profiles').notNull().default({}),
  lastActivityAt: timestamp('last_activity_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

// ---- Voice Profiles ----
export const voiceProfiles = pgTable('smartcrm_voice_profiles', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  profileId: uuid('profile_id')
    .references(() => profiles.id)
    .notNull(),
  name: text('name').notNull(),
  description: text('description').notNull().default(''),
  voiceType: text('voice_type').notNull().default('neutral'),
  language: text('language').notNull().default('english'),
  accent: text('accent').notNull().default('neutral'),
  age: text('age').notNull().default('adult'),
  personality: text('personality').notNull().default('professional'),
  useCase: text('use_case').notNull().default('business'),
  status: text('status').notNull().default('active'),
  usageCount: integer('usage_count').notNull().default(0),
  lastUsedAt: timestamp('last_used_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

// ---- Forms & Surveys ----
export const forms = pgTable('smartcrm_forms', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  profileId: uuid('profile_id')
    .references(() => profiles.id)
    .notNull(),
  title: text('title').notNull(),
  description: text('description').notNull().default(''),
  status: text('status').notNull().default('draft'),
  fields: jsonb('fields').notNull().default([]),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});

export const formResponses = pgTable('smartcrm_form_responses', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  formId: uuid('form_id')
    .references(() => forms.id, { onDelete: 'cascade' })
    .notNull(),
  answers: jsonb('answers').notNull().default({}),
  completed: boolean('completed').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

// ---- Invoicing ----
export const invoices = pgTable(
  'smartcrm_invoices',
  {
    id: uuid('id')
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    profileId: uuid('profile_id')
      .references(() => profiles.id)
      .notNull(),
    invoiceNumber: text('invoice_number').notNull(),
    clientName: text('client_name').notNull(),
    clientEmail: text('client_email').notNull().default(''),
    currency: text('currency').notNull().default('usd'),
    status: text('status').notNull().default('draft'),
    dueDate: date('due_date').notNull(),
    notes: text('notes').notNull().default(''),
    sentAt: timestamp('sent_at', { withTimezone: true }),
    paidAt: timestamp('paid_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => ({
    numberUnique: unique('smartcrm_invoices_profile_id_invoice_number_key').on(
      t.profileId,
      t.invoiceNumber
    ),
  })
);

export const invoiceItems = pgTable('smartcrm_invoice_items', {
  id: uuid('id')
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  invoiceId: uuid('invoice_id')
    .references(() => invoices.id, { onDelete: 'cascade' })
    .notNull(),
  description: text('description').notNull(),
  quantity: decimal('quantity', { precision: 12, scale: 2 }).notNull().default('1'),
  rateCents: integer('rate_cents').notNull().default(0),
  position: integer('position').notNull().default(0),
});
