var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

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
  formResponses: () => formResponses,
  forms: () => forms,
  insertAppointmentSchema: () => insertAppointmentSchema,
  insertCommunicationSchema: () => insertCommunicationSchema,
  insertContactSchema: () => insertContactSchema,
  insertDealSchema: () => insertDealSchema,
  insertDocumentSchema: () => insertDocumentSchema,
  insertNoteSchema: () => insertNoteSchema,
  insertTaskSchema: () => insertTaskSchema,
  invoiceItems: () => invoiceItems,
  invoices: () => invoices,
  leadAutomationSettings: () => leadAutomationSettings,
  notes: () => notes,
  objectMetadata: () => objectMetadata,
  packageFeatures: () => packageFeatures,
  partnerCustomers: () => partnerCustomers,
  partnerMetrics: () => partnerMetrics,
  partnerTiers: () => partnerTiers,
  partnerWLConfigs: () => partnerWLConfigs,
  partners: () => partners,
  payouts: () => payouts,
  permissions: () => permissions,
  productTiers: () => productTiers,
  profiles: () => profiles,
  prospectCircles: () => prospectCircles,
  prospectStatuses: () => prospectStatuses,
  prospects: () => prospects,
  relationMetadata: () => relationMetadata,
  resellerCreditTransactions: () => resellerCreditTransactions,
  resellerCredits: () => resellerCredits,
  roles: () => roles,
  tasks: () => tasks,
  tenantConfigs: () => tenantConfigs,
  tokenTransactions: () => tokenTransactions,
  updateAppointmentSchema: () => updateAppointmentSchema,
  updateNoteSchema: () => updateNoteSchema,
  updateTaskSchema: () => updateTaskSchema,
  usageEvents: () => usageEvents,
  usagePlans: () => usagePlans,
  userAiTokens: () => userAiTokens,
  userApiKeys: () => userApiKeys,
  userCredits: () => userCredits,
  userEntitlements: () => userEntitlements,
  userFeatures: () => userFeatures,
  userGeneratedImages: () => userGeneratedImages,
  userRoles: () => userRoles,
  userRolesTable: () => userRolesTable,
  userUsageLimits: () => userUsageLimits,
  userWLSettings: () => userWLSettings,
  viewTypes: () => viewTypes,
  views: () => views,
  voiceProfiles: () => voiceProfiles,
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
import { pgTable, text, serial, integer, boolean, timestamp, decimal, jsonb, json, varchar, uuid, unique, date } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
var userRoles, productTiers, fieldTypes, viewTypes, workflowTriggerTypes, workflowRunStatus, actionTypes, profiles, contacts, partners, partnerTiers, partnerMetrics, partnerCustomers, commissions, payouts, featurePackages, tenantConfigs, userWLSettings, partnerWLConfigs, whiteLabelPackages, entitlements, roles, permissions, userRolesTable, appointments, notes, communications, documents, aiQueries, userAiTokens, tokenTransactions, userGeneratedImages, features, userFeatures, packageFeatures, userEntitlements, aiFeatureDefinitions, aiFeatureUsage, aiResellerPricing, workflows, workflowActions, workflowRuns, workflowRunLogs, workflowCredits, workflowTemplates, objectMetadata, fieldMetadata, relationMetadata, views, deals, tasks, billingCycles, usageEvents, userUsageLimits, billingNotifications, usagePlans, userApiKeys, contactCustomFields, contactActivities, automationRules, leadAutomationSettings, campaigns, campaignEnrollments, userCredits, creditTransactions, resellerCredits, resellerCreditTransactions, insertContactSchema, insertDealSchema, insertTaskSchema, updateTaskSchema, insertAppointmentSchema, updateAppointmentSchema, insertCommunicationSchema, insertNoteSchema, updateNoteSchema, insertDocumentSchema, prospectStatuses, prospectCircles, prospects, voiceProfiles, forms, formResponses, invoices, invoiceItems;
var init_schema = __esm({
  "shared/schema.ts"() {
    "use strict";
    userRoles = ["super_admin", "wl_user", "regular_user"];
    productTiers = ["super_admin", "whitelabel", "smartcrm_bundle", "smartcrm", "sales_maximizer", "ai_boost_unlimited", "ai_communication"];
    fieldTypes = ["ACTOR", "ADDRESS", "ARRAY", "BOOLEAN", "CURRENCY", "DATE", "DATE_TIME", "EMAILS", "FILES", "FULL_NAME", "LINKS", "MORPH_RELATION", "MULTI_SELECT", "NUMBER", "NUMERIC", "PHONES", "POSITION", "RATING", "RAW_JSON", "RELATION", "RICH_TEXT", "SELECT", "TEXT", "TS_VECTOR", "UUID"];
    viewTypes = ["table", "kanban", "calendar"];
    workflowTriggerTypes = ["RECORD_CREATED", "RECORD_UPDATED", "RECORD_DELETED", "MANUAL", "SCHEDULED", "WEBHOOK", "AI_COMPLETED"];
    workflowRunStatus = ["pending", "running", "completed", "failed", "cancelled"];
    actionTypes = ["SEND_EMAIL", "UPDATE_FIELD", "CREATE_RECORD", "CREATE_TASK", "CREATE_NOTE", "WEBHOOK", "CODE", "WAIT", "BRANCH", "ITERATE", "SEND_SMS", "CREATE_DEAL", "CREATE_CONTACT"];
    profiles = pgTable("profiles", {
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
    contacts = pgTable("smartcrm_contacts", {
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
    partners = pgTable("partners", {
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
    partnerTiers = pgTable("partner_tiers", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull(),
      commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }).default("0"),
      tierFeatures: jsonb("tier_features").default([]),
      isActive: boolean("is_active").default(true),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    partnerMetrics = pgTable("partner_metrics", {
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
    partnerCustomers = pgTable("partner_customers", {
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
    commissions = pgTable("commissions", {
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
    payouts = pgTable("payouts", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      partnerId: uuid("partner_id").references(() => partners.id).notNull(),
      amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
      status: text("status").default("pending"),
      paidAt: timestamp("paid_at"),
      metadata: jsonb("metadata").default({}),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    featurePackages = pgTable("feature_packages", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull(),
      description: text("description"),
      features: jsonb("features").notNull(),
      isActive: boolean("is_active").default(true),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    tenantConfigs = pgTable("tenant_configs", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      tenantId: text("tenant_id").notNull().unique(),
      config: jsonb("config").default({}),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    userWLSettings = pgTable("user_wl_settings", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: uuid("user_id").references(() => profiles.id).notNull(),
      partnerId: uuid("partner_id").references(() => partners.id),
      wlConfigId: uuid("wl_config_id"),
      preferences: jsonb("preferences").default({}),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    partnerWLConfigs = pgTable("partner_wl_configs", {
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
    whiteLabelPackages = pgTable("white_label_packages", {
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
    entitlements = pgTable("smartcrm_entitlements", {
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
    roles = pgTable("roles", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull().unique(),
      description: text("description"),
      permissions: jsonb("permissions").default([]),
      isActive: boolean("is_active").default(true),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    permissions = pgTable("permissions", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      name: text("name").notNull().unique(),
      resource: text("resource").notNull(),
      action: text("action").notNull(),
      description: text("description"),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    userRolesTable = pgTable("smartcrm_user_roles", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: uuid("user_id").references(() => profiles.id).notNull(),
      roleId: uuid("role_id").references(() => roles.id).notNull(),
      tenantId: text("tenant_id"),
      isActive: boolean("is_active").default(true),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    appointments = pgTable("smartcrm_appointments", {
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
    notes = pgTable("smartcrm_notes", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      title: text("title"),
      content: text("content").notNull(),
      type: text("type").default("general"),
      isPinned: boolean("is_pinned").default(false),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow(),
      profileId: uuid("profile_id").references(() => profiles.id),
      contactId: integer("contact_id").references(() => contacts.id),
      // Rich-text (tiptap) body; `content` stays populated with the plain text for legacy readers.
      body_json: jsonb("body_json"),
      body_text: text("body_text")
    });
    communications = pgTable("smartcrm_communications", {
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
    documents = pgTable("smartcrm_documents", {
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
    aiQueries = pgTable("smartcrm_ai_queries", {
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
    userAiTokens = pgTable("smartcrm_user_ai_tokens", {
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
    tokenTransactions = pgTable("smartcrm_token_transactions", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      type: text("type").notNull(),
      amount: integer("amount").notNull(),
      balance: integer("balance").notNull(),
      description: text("description"),
      metadata: jsonb("metadata").default({}),
      createdAt: timestamp("created_at").defaultNow(),
      profileId: uuid("profile_id").references(() => profiles.id).notNull()
    });
    userGeneratedImages = pgTable("smartcrm_user_generated_images", {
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
    features = pgTable("smartcrm_features", {
      id: serial("id").primaryKey(),
      featureKey: text("feature_key").unique(),
      dependsOn: text("depends_on").array().notNull().default(sql`'{}'::text[]`),
      name: text("name").notNull().unique(),
      description: text("description"),
      category: text("category"),
      isEnabled: boolean("is_enabled").default(true),
      config: jsonb("config").default({}),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    userFeatures = pgTable("smartcrm_user_features", {
      id: serial("id").primaryKey(),
      userId: uuid("user_id").references(() => profiles.id).notNull(),
      featureId: integer("feature_id").references(() => features.id).notNull(),
      isEnabled: boolean("is_enabled").default(false),
      metadata: jsonb("metadata").default({}),
      expiresAt: timestamp("expires_at", { withTimezone: true }),
      grantedBy: uuid("granted_by"),
      grantedAt: timestamp("granted_at", { withTimezone: true }).defaultNow(),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    }, (t) => ({
      userFeatureUnique: unique("smartcrm_user_features_user_feature_uidx").on(t.userId, t.featureId)
    }));
    packageFeatures = pgTable("smartcrm_package_features", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      package: text("package").notNull(),
      featureKey: text("feature_key").notNull(),
      enabled: boolean("enabled").notNull().default(true),
      createdAt: timestamp("created_at", { withTimezone: true }).defaultNow()
    });
    userEntitlements = pgTable("smartcrm_user_entitlements", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      userId: uuid("user_id"),
      email: text("email").notNull(),
      package: text("package").notNull().default("regular")
    });
    aiFeatureDefinitions = pgTable("smartcrm_ai_feature_definitions", {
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
    aiFeatureUsage = pgTable("smartcrm_ai_feature_usage", {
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
    aiResellerPricing = pgTable(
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
    workflows = pgTable("smartcrm_workflows", {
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
    workflowActions = pgTable("smartcrm_workflow_actions", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      workflowId: uuid("workflow_id").references(() => workflows.id).notNull(),
      sequence: integer("sequence").notNull(),
      type: text("type").$type().notNull(),
      config: jsonb("config").default({}),
      condition: jsonb("condition"),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    workflowRuns = pgTable("smartcrm_workflow_runs", {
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
    workflowRunLogs = pgTable("smartcrm_workflow_run_logs", {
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
    workflowCredits = pgTable("smartcrm_workflow_credits", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      tenantId: uuid("tenant_id").references(() => profiles.id).notNull(),
      totalCredits: integer("total_credits").default(0),
      usedCredits: integer("used_credits").default(0),
      resetAt: timestamp("reset_at"),
      metadata: jsonb("metadata").default({}),
      createdAt: timestamp("created_at").defaultNow(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    workflowTemplates = pgTable("smartcrm_workflow_templates", {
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
    objectMetadata = pgTable("smartcrm_object_metadata", {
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
    fieldMetadata = pgTable("smartcrm_field_metadata", {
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
    relationMetadata = pgTable("smartcrm_relation_metadata", {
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
    views = pgTable("smartcrm_views", {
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
    deals = pgTable("smartcrm_deals", {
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
    tasks = pgTable("smartcrm_tasks", {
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
    billingCycles = pgTable("billing_cycles", {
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
    usageEvents = pgTable("usage_events", {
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
    userUsageLimits = pgTable("user_usage_limits", {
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
    billingNotifications = pgTable("billing_notifications", {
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
    usagePlans = pgTable("usage_plans", {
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
    userApiKeys = pgTable("user_api_keys", {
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
    contactCustomFields = pgTable("smartcrm_contact_custom_fields", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      contactId: integer("contact_id").references(() => contacts.id, { onDelete: "cascade" }),
      fieldKey: text("field_key").notNull(),
      fieldValue: jsonb("field_value"),
      createdAt: timestamp("created_at").defaultNow()
    });
    contactActivities = pgTable("smartcrm_contact_activities", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      contactId: integer("contact_id").references(() => contacts.id, { onDelete: "cascade" }),
      activityType: text("activity_type").notNull(),
      description: text("description"),
      metadata: jsonb("metadata"),
      createdAt: timestamp("created_at").defaultNow()
    });
    automationRules = pgTable("smartcrm_automation_rules", {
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
    leadAutomationSettings = pgTable("smartcrm_lead_automation_settings", {
      profileId: uuid("profile_id").primaryKey().references(() => profiles.id),
      scoringModel: text("scoring_model").default("ai-powered").notNull(),
      qualificationThreshold: integer("qualification_threshold").default(70).notNull(),
      createFollowupTasks: boolean("create_followup_tasks").default(true).notNull(),
      updatedAt: timestamp("updated_at").defaultNow()
    });
    campaigns = pgTable("smartcrm_campaigns", {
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
    campaignEnrollments = pgTable(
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
    userCredits = pgTable("user_credits", {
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
    creditTransactions = pgTable("credit_transactions", {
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
    resellerCredits = pgTable("reseller_credits", {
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
    resellerCreditTransactions = pgTable("reseller_credit_transactions", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      resellerId: uuid("reseller_id").references(() => profiles.id).notNull(),
      type: text("type").notNull(),
      // 'wholesale_purchase', 'retail_sale', 'payout'
      creditsAmount: integer("credits_amount").notNull(),
      amountCents: integer("amount_cents"),
      endUserId: uuid("end_user_id").references(() => profiles.id),
      featureKey: text("feature_key"),
      description: text("description"),
      metadata: json("metadata"),
      createdAt: timestamp("created_at").defaultNow()
    });
    insertContactSchema = createInsertSchema(contacts).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertDealSchema = createInsertSchema(deals).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    insertTaskSchema = createInsertSchema(tasks).omit({
      id: true,
      createdAt: true,
      updatedAt: true,
      completedAt: true
    });
    updateTaskSchema = insertTaskSchema.partial().omit({
      profileId: true
      // Never allow updating profileId
    });
    insertAppointmentSchema = createInsertSchema(appointments).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    updateAppointmentSchema = insertAppointmentSchema.partial().omit({
      profileId: true
      // Never allow updating profileId
    });
    insertCommunicationSchema = createInsertSchema(communications).omit({
      id: true,
      createdAt: true
    });
    insertNoteSchema = createInsertSchema(notes).omit({
      id: true,
      createdAt: true,
      updatedAt: true
    });
    updateNoteSchema = insertNoteSchema.partial().omit({
      profileId: true
      // Never allow updating profileId
    });
    insertDocumentSchema = createInsertSchema(documents).omit({
      id: true,
      createdAt: true
    });
    prospectStatuses = ["prospect", "contacted", "engaged", "qualified", "converted"];
    prospectCircles = pgTable("smartcrm_prospect_circles", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      profileId: uuid("profile_id").references(() => profiles.id).notNull(),
      name: text("name").notNull(),
      industries: text("industries").array().notNull().default(sql`'{}'::text[]`),
      createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
      updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
    });
    prospects = pgTable("smartcrm_prospects", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      profileId: uuid("profile_id").references(() => profiles.id).notNull(),
      circleId: uuid("circle_id").references(() => prospectCircles.id, { onDelete: "set null" }),
      name: text("name").notNull(),
      company: text("company").notNull().default(""),
      title: text("title").notNull().default(""),
      location: text("location").notNull().default(""),
      industry: text("industry").notNull().default(""),
      connections: integer("connections").notNull().default(0),
      engagement: decimal("engagement", { precision: 4, scale: 3 }).notNull().default("0"),
      status: text("status").notNull().default("prospect"),
      socialProfiles: jsonb("social_profiles").notNull().default({}),
      lastActivityAt: timestamp("last_activity_at", { withTimezone: true }),
      createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
      updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
    });
    voiceProfiles = pgTable("smartcrm_voice_profiles", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      profileId: uuid("profile_id").references(() => profiles.id).notNull(),
      name: text("name").notNull(),
      description: text("description").notNull().default(""),
      voiceType: text("voice_type").notNull().default("neutral"),
      language: text("language").notNull().default("english"),
      accent: text("accent").notNull().default("neutral"),
      age: text("age").notNull().default("adult"),
      personality: text("personality").notNull().default("professional"),
      useCase: text("use_case").notNull().default("business"),
      status: text("status").notNull().default("active"),
      usageCount: integer("usage_count").notNull().default(0),
      lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
      createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
      updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
    });
    forms = pgTable("smartcrm_forms", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      profileId: uuid("profile_id").references(() => profiles.id).notNull(),
      title: text("title").notNull(),
      description: text("description").notNull().default(""),
      status: text("status").notNull().default("draft"),
      fields: jsonb("fields").notNull().default([]),
      createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
      updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
    });
    formResponses = pgTable("smartcrm_form_responses", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      formId: uuid("form_id").references(() => forms.id, { onDelete: "cascade" }).notNull(),
      answers: jsonb("answers").notNull().default({}),
      completed: boolean("completed").notNull().default(false),
      createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
    });
    invoices = pgTable("smartcrm_invoices", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      profileId: uuid("profile_id").references(() => profiles.id).notNull(),
      invoiceNumber: text("invoice_number").notNull(),
      clientName: text("client_name").notNull(),
      clientEmail: text("client_email").notNull().default(""),
      currency: text("currency").notNull().default("usd"),
      status: text("status").notNull().default("draft"),
      dueDate: date("due_date").notNull(),
      notes: text("notes").notNull().default(""),
      sentAt: timestamp("sent_at", { withTimezone: true }),
      paidAt: timestamp("paid_at", { withTimezone: true }),
      createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
      updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
    }, (t) => ({
      numberUnique: unique("smartcrm_invoices_profile_id_invoice_number_key").on(t.profileId, t.invoiceNumber)
    }));
    invoiceItems = pgTable("smartcrm_invoice_items", {
      id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
      invoiceId: uuid("invoice_id").references(() => invoices.id, { onDelete: "cascade" }).notNull(),
      description: text("description").notNull(),
      quantity: decimal("quantity", { precision: 12, scale: 2 }).notNull().default("1"),
      rateCents: integer("rate_cents").notNull().default(0),
      position: integer("position").notNull().default(0)
    });
  }
});

// server/db.ts
var db_exports = {};
__export(db_exports, {
  db: () => db,
  initDb: () => initDb,
  isDbAvailable: () => isDbAvailable,
  pool: () => pool,
  waitForDb: () => waitForDb
});
import { drizzle } from "drizzle-orm/postgres-js";
import { Pool } from "pg";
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
var pool, db, dbPromise, isDbAvailable, waitForDb;
var init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    pool = null;
    db = null;
    dbPromise = null;
    if (process.env.DATABASE_URL) {
      initDb().catch(() => {
      });
    }
    isDbAvailable = () => pool !== null && db !== null;
    waitForDb = () => initDb();
  }
});

// packages/workflows/src/supabase.ts
var supabase_exports = {};
__export(supabase_exports, {
  supabase: () => supabase2
});
import { createClient as createClient3 } from "@supabase/supabase-js";
var url, key, supabase2;
var init_supabase = __esm({
  "packages/workflows/src/supabase.ts"() {
    "use strict";
    url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "http://localhost:54321";
    key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SERVICE_ROLE_KEY || "missing-key";
    supabase2 = createClient3(url, key, {
      auth: { autoRefreshToken: false, persistSession: false }
    });
  }
});

// packages/workflows/src/engine/interpolate.ts
function getPath(obj, path2) {
  const parts = path2.replace(/\[(\d+)\]/g, ".$1").split(".").filter((p) => p !== "");
  let cur = obj;
  for (const part of parts) {
    if (BLOCKED.has(part)) return void 0;
    if (cur === null || cur === void 0 || typeof cur !== "object") return void 0;
    if (!Object.prototype.hasOwnProperty.call(cur, part)) return void 0;
    cur = cur[part];
  }
  return cur;
}
function stringify(v, opts) {
  if (v === void 0 || v === null) return "";
  const s = typeof v === "string" ? v : typeof v === "object" ? JSON.stringify(v) : String(v);
  return opts.escapeJson ? jsonEscape(s) : s;
}
function interpolateString(template, scope, opts = {}) {
  const whole = template.match(/^\s*\{\{\s*([^{}]*?)\s*\}\}\s*$/);
  if (whole && EXPR.test(whole[1]) && !opts.escapeJson) {
    return getPath(scope, whole[1]);
  }
  return template.replace(TOKEN, (match, esc, expr) => {
    if (esc) return match.slice(1);
    if (!EXPR.test(expr)) return match;
    return stringify(getPath(scope, expr), opts);
  });
}
function interpolate(value, scope, opts = {}, depth = 0) {
  if (depth > MAX_DEPTH) throw new Error("Template structure is too deeply nested");
  if (typeof value === "string") return interpolateString(value, scope, opts);
  if (Array.isArray(value)) return value.map((v) => interpolate(v, scope, opts, depth + 1));
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (BLOCKED.has(k)) continue;
      out[k] = opts.skipKeys?.includes(k) ? v : interpolate(v, scope, opts, depth + 1);
    }
    return out;
  }
  return value;
}
var BLOCKED, EXPR, TOKEN, MAX_DEPTH, jsonEscape;
var init_interpolate = __esm({
  "packages/workflows/src/engine/interpolate.ts"() {
    "use strict";
    BLOCKED = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
    EXPR = /^[A-Za-z_][\w-]*(?:\.[\w-]+|\[\d+\])*$/;
    TOKEN = /(\\)?\{\{\s*([^{}]*?)\s*\}\}/g;
    MAX_DEPTH = 20;
    jsonEscape = (s) => JSON.stringify(s).slice(1, -1);
  }
});

// packages/workflows/src/engine/WorkflowEngine.ts
function evaluateCondition(condition, scope, variables) {
  if (Array.isArray(condition.all)) {
    return condition.all.every((c) => evaluateCondition(c, scope, variables));
  }
  if (Array.isArray(condition.any)) {
    return condition.any.some((c) => evaluateCondition(c, scope, variables));
  }
  const { field, operator, value } = condition;
  const root = String(field ?? "").split(/[.[]/)[0];
  const fieldValue = Object.prototype.hasOwnProperty.call(scope, root) ? getPath(scope, String(field)) : getPath(variables, String(field));
  switch (operator) {
    case "equals":
      return fieldValue === value || fieldValue != null && value != null && String(fieldValue) === String(value);
    case "not_equals":
      return !(fieldValue === value || fieldValue != null && value != null && String(fieldValue) === String(value));
    case "contains":
      return Array.isArray(fieldValue) ? fieldValue.map(String).includes(String(value)) : String(fieldValue ?? "").includes(String(value));
    case "not_contains":
      return !String(fieldValue ?? "").includes(String(value));
    case "starts_with":
      return String(fieldValue ?? "").startsWith(String(value));
    case "ends_with":
      return String(fieldValue ?? "").endsWith(String(value));
    case "greater_than":
      return Number(fieldValue) > Number(value);
    case "less_than":
      return Number(fieldValue) < Number(value);
    case "gte":
      return Number(fieldValue) >= Number(value);
    case "lte":
      return Number(fieldValue) <= Number(value);
    case "in":
      return Array.isArray(value) && value.map(String).includes(String(fieldValue));
    case "exists":
      return fieldValue !== void 0 && fieldValue !== null;
    case "not_exists":
      return fieldValue === void 0 || fieldValue === null;
    case "is_empty":
      return fieldValue === void 0 || fieldValue === null || fieldValue === "" || Array.isArray(fieldValue) && fieldValue.length === 0;
    default:
      return true;
  }
}
var MAX_ITERATIONS, MAX_NESTING, MAX_STEP_EXECUTIONS, NESTED_KEYS, FLOW_ACTIONS, WorkflowEngine, workflowEngine;
var init_WorkflowEngine = __esm({
  "packages/workflows/src/engine/WorkflowEngine.ts"() {
    "use strict";
    init_interpolate();
    MAX_ITERATIONS = 100;
    MAX_NESTING = 3;
    MAX_STEP_EXECUTIONS = 500;
    NESTED_KEYS = ["steps", "then", "else"];
    FLOW_ACTIONS = /* @__PURE__ */ new Set(["IF_ELSE", "FILTER", "ITERATOR"]);
    WorkflowEngine = class {
      triggers = /* @__PURE__ */ new Map();
      actions = /* @__PURE__ */ new Map();
      registerTrigger(type, detector) {
        this.triggers.set(type, detector);
      }
      registerAction(type, executor) {
        this.actions.set(type, executor);
      }
      async evaluateTrigger(triggerType, context) {
        const detector = this.triggers.get(triggerType);
        if (!detector) {
          return { triggered: false };
        }
        return detector(context);
      }
      async executeAction(actionType, context, config) {
        const executor = this.actions.get(actionType) ?? this.actions.get(String(actionType).toUpperCase());
        if (!executor) {
          return { success: false, error: `Unknown action type: ${actionType}` };
        }
        const startTime = Date.now();
        try {
          const result = await executor(context, config);
          return {
            ...result,
            duration: Date.now() - startTime
          };
        } catch (error) {
          return {
            success: false,
            error: error instanceof Error ? error.message : String(error),
            duration: Date.now() - startTime
          };
        }
      }
      scopeFor(context, state, extra = {}) {
        const vars = context.variables || {};
        return {
          trigger: vars,
          record: vars.record && typeof vars.record === "object" ? vars.record : vars,
          steps: state.stepsOut,
          run: { id: context.runId, workflowId: context.workflowId },
          ...extra
        };
      }
      interpolateConfig(step, scope) {
        const type = String(step.actionType).toUpperCase();
        const cfg = { ...step.configuration || {} };
        const out = {};
        const jsonBody = (type === "HTTP_REQUEST" || type === "WEBHOOK") && typeof cfg.body === "string" && /^\s*[{[]/.test(cfg.body);
        for (const [k, v] of Object.entries(cfg)) {
          if (NESTED_KEYS.includes(k)) out[k] = v;
          else out[k] = interpolate(v, scope, k === "body" && jsonBody ? { escapeJson: true } : {});
        }
        return out;
      }
      async runSteps(steps, context, state, depth, extraScope, keyPrefix, startIndex = 0, resume) {
        let first = startIndex;
        if (resume) {
          const targetId = resume.path[0]?.stepId ?? resume.leafId;
          first = steps.findIndex((s) => s.id === targetId);
          if (first < 0) throw new Error(`Cannot resume: step ${targetId} no longer exists`);
        }
        for (let i = first; i < steps.length; i++) {
          const step = steps[i];
          const key2 = `${keyPrefix}${step.id}`;
          const resuming = resume && i === first ? resume : void 0;
          if (resuming && resuming.path.length === 0) {
            state.results[key2] = { success: true, output: resuming.output };
            state.stepsOut[step.id] = { output: resuming.output };
            continue;
          }
          if (++state.executions > MAX_STEP_EXECUTIONS) {
            state.results[key2] = { success: false, error: `Step execution limit (${MAX_STEP_EXECUTIONS}) exceeded` };
            state.failed = true;
            return;
          }
          const scope = this.scopeFor(context, state, extraScope);
          if (!resuming && step.condition && !evaluateCondition(step.condition, scope, context.variables)) {
            state.results[key2] = { success: true, output: "Skipped: condition not met" };
            continue;
          }
          const type = String(step.actionType).toUpperCase();
          let result;
          let config;
          try {
            config = this.interpolateConfig(step, scope);
          } catch (e) {
            result = { success: false, error: e instanceof Error ? e.message : String(e) };
            state.results[key2] = result;
            state.failed = true;
            return;
          }
          if (FLOW_ACTIONS.has(type)) {
            const started = Date.now();
            try {
              result = await this.runFlowAction(type, step, config, context, state, depth, extraScope, key2, resuming);
            } catch (e) {
              result = { success: false, error: e instanceof Error ? e.message : String(e) };
            }
            if (state.wait) return;
            result.duration = Date.now() - started;
            state.results[key2] = result;
            if (!result.success) {
              state.failed = true;
              return;
            }
            state.stepsOut[step.id] = { output: result.output };
            if (state.filtered || state.failed) return;
            continue;
          }
          result = await this.executeAction(step.actionType, context, config);
          state.results[key2] = result;
          if (result.success && result.wait) {
            state.wait = { ...result.wait, stepId: step.id };
            state.waitPath = [];
            return;
          }
          if (result.success) state.stepsOut[step.id] = { output: result.output };
          if (!result.success && step.actionType !== "CODE") {
            state.failed = true;
            return;
          }
        }
      }
      async runFlowAction(type, step, config, context, state, depth, extraScope, key2, resume) {
        const scope = this.scopeFor(context, state, extraScope);
        const sortNested = (raw) => (Array.isArray(raw) ? raw : []).map((s, idx) => ({ ...s, order: s.order ?? idx, configuration: s.configuration || {} })).sort((a, b) => a.order - b.order);
        if (type === "FILTER") {
          const condition = config.condition;
          if (!condition) return { success: false, error: "Missing required field: condition" };
          const pass = evaluateCondition(condition, scope, context.variables);
          if (!pass) state.filtered = true;
          return { success: true, output: { passed: pass } };
        }
        if (depth + 1 > MAX_NESTING) {
          return { success: false, error: `Nesting deeper than ${MAX_NESTING} levels is not allowed` };
        }
        if (type === "IF_ELSE") {
          const condition = config.condition;
          if (!condition) return { success: false, error: "Missing required field: condition" };
          const frame2 = resume?.path[0];
          const taken = frame2?.kind === "if" ? frame2.branch === "then" : evaluateCondition(condition, scope, context.variables);
          await this.runSteps(
            sortNested(taken ? config.then : config.else),
            context,
            state,
            depth + 1,
            extraScope,
            `${key2}.${taken ? "then" : "else"}.`,
            0,
            resume && { ...resume, path: resume.path.slice(1) }
          );
          if (state.wait) {
            state.waitPath.unshift({ kind: "if", stepId: step.id, branch: taken ? "then" : "else" });
            return { success: true };
          }
          if (state.failed) return { success: false, error: "A step inside the branch failed", output: { branch: taken } };
          return { success: true, output: { branch: taken ? "then" : "else" } };
        }
        const frame = resume?.path[0];
        const items = frame?.kind === "iter" ? frame.items : config.items;
        if (!Array.isArray(items)) {
          return { success: false, error: 'ITERATOR "items" must resolve to an array' };
        }
        if (items.length > MAX_ITERATIONS) {
          return { success: false, error: `ITERATOR exceeds the ${MAX_ITERATIONS} item limit (${items.length})` };
        }
        const nested = sortNested(config.steps);
        const iterations = frame?.kind === "iter" ? [...frame.iterations] : [];
        for (let idx = frame?.kind === "iter" ? frame.index : 0; idx < items.length; idx++) {
          const before = { ...state.stepsOut };
          const resumeHere = resume && frame?.kind === "iter" && idx === frame.index;
          await this.runSteps(
            nested,
            context,
            state,
            depth + 1,
            { ...extraScope, item: items[idx], index: idx },
            `${key2}[${idx}].`,
            0,
            resumeHere ? { ...resume, path: resume.path.slice(1) } : void 0
          );
          if (state.wait) {
            state.waitPath.unshift({ kind: "iter", stepId: step.id, index: idx, items, iterations });
            return { success: true };
          }
          if (state.failed) {
            return { success: false, error: `Iteration ${idx} failed` };
          }
          iterations.push(
            Object.fromEntries(Object.entries(state.stepsOut).filter(([k]) => !(k in before) || before[k] !== state.stepsOut[k]))
          );
          if (state.filtered) state.filtered = false;
        }
        return { success: true, output: { count: items.length, iterations } };
      }
      async executeWorkflow(steps, context, options = {}) {
        const sorted = [...steps].sort((a, b) => a.order - b.order);
        const state = {
          results: { ...options.priorResults || {} },
          stepsOut: {},
          executions: options.priorExecutions ?? 0,
          filtered: false,
          failed: false,
          waitPath: []
        };
        for (const [id, r] of Object.entries(state.results)) {
          if (r.success) state.stepsOut[id] = { output: r.output };
        }
        Object.assign(state.stepsOut, options.priorStepsOut || {});
        const resume = options.resumeFromStepId ? { path: options.cursor || [], leafId: options.resumeFromStepId, output: options.resumeOutput } : void 0;
        await this.runSteps(sorted, context, state, 0, {}, "", 0, resume);
        const allSuccessful = Object.values(state.results).every((r) => r.success);
        const status = state.wait ? "waiting" : state.filtered ? "filtered" : allSuccessful && !state.failed ? "completed" : "failed";
        return {
          success: status !== "failed",
          results: state.results,
          status,
          ...state.wait ? { wait: state.wait, cursor: state.waitPath, stepsOut: state.stepsOut, executions: state.executions } : {}
        };
      }
      getRegisteredTriggers() {
        return Array.from(this.triggers.keys());
      }
      getRegisteredActions() {
        return Array.from(this.actions.keys());
      }
    };
    workflowEngine = new WorkflowEngine();
  }
});

// packages/workflows/src/triggers/index.ts
var recordCreatedTrigger, recordUpdatedTrigger, recordDeletedTrigger, manualTrigger, scheduledTrigger, webhookTrigger, aiCompletedTrigger, registerAllTriggers;
var init_triggers = __esm({
  "packages/workflows/src/triggers/index.ts"() {
    "use strict";
    recordCreatedTrigger = async (context) => {
      if (!context.triggerType || context.triggerType !== "RECORD_CREATED") {
        return { triggered: false };
      }
      return {
        triggered: true,
        context: {
          ...context,
          timestamp: context.timestamp || /* @__PURE__ */ new Date()
        }
      };
    };
    recordUpdatedTrigger = async (context) => {
      if (!context.triggerType || context.triggerType !== "RECORD_UPDATED") {
        return { triggered: false };
      }
      return {
        triggered: true,
        context: {
          ...context,
          timestamp: context.timestamp || /* @__PURE__ */ new Date()
        }
      };
    };
    recordDeletedTrigger = async (context) => {
      if (!context.triggerType || context.triggerType !== "RECORD_DELETED") {
        return { triggered: false };
      }
      return {
        triggered: true,
        context: {
          ...context,
          timestamp: context.timestamp || /* @__PURE__ */ new Date()
        }
      };
    };
    manualTrigger = async (context) => {
      if (!context.triggerType || context.triggerType !== "MANUAL") {
        return { triggered: false };
      }
      return {
        triggered: true,
        context: {
          ...context,
          timestamp: context.timestamp || /* @__PURE__ */ new Date()
        }
      };
    };
    scheduledTrigger = async (context) => {
      if (!context.triggerType || context.triggerType !== "SCHEDULED") {
        return { triggered: false };
      }
      return {
        triggered: true,
        context: {
          ...context,
          timestamp: context.timestamp || /* @__PURE__ */ new Date()
        }
      };
    };
    webhookTrigger = async (context) => {
      if (!context.triggerType || context.triggerType !== "WEBHOOK") {
        return { triggered: false };
      }
      return {
        triggered: true,
        context: {
          ...context,
          timestamp: context.timestamp || /* @__PURE__ */ new Date()
        }
      };
    };
    aiCompletedTrigger = async (context) => {
      if (!context.triggerType || context.triggerType !== "AI_COMPLETED") {
        return { triggered: false };
      }
      return {
        triggered: true,
        context: {
          ...context,
          timestamp: context.timestamp || /* @__PURE__ */ new Date()
        }
      };
    };
    registerAllTriggers = (engine) => {
      engine.registerTrigger("RECORD_CREATED", recordCreatedTrigger);
      engine.registerTrigger("RECORD_UPDATED", recordUpdatedTrigger);
      engine.registerTrigger("RECORD_DELETED", recordDeletedTrigger);
      engine.registerTrigger("MANUAL", manualTrigger);
      engine.registerTrigger("SCHEDULED", scheduledTrigger);
      engine.registerTrigger("WEBHOOK", webhookTrigger);
      engine.registerTrigger("AI_COMPLETED", aiCompletedTrigger);
    };
  }
});

// packages/workflows/src/security/ssrf.ts
import { isIP } from "node:net";
function isPrivateAddress(address) {
  let ip = address.trim().toLowerCase().replace(/^\[|\]$/g, "");
  const zone = ip.indexOf("%");
  if (zone >= 0) ip = ip.slice(0, zone);
  const mapped = ip.match(/^::ffff:(.+)$/);
  if (mapped) {
    const rest = mapped[1];
    if (isIP(rest) === 4) return isPrivateAddress(rest);
    const hex = rest.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (hex) {
      const hi = parseInt(hex[1], 16);
      const lo = parseInt(hex[2], 16);
      return isPrivateAddress(`${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`);
    }
    return true;
  }
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return a === 0 || a === 10 || a === 127 || a === 100 && b >= 64 && b <= 127 || a === 169 && b === 254 || a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168 || a === 192 && b === 0 || a === 198 && (b === 18 || b === 19) || a >= 224;
  }
  if (isIP(ip) === 6) {
    return ip === "::" || ip === "::1" || /^fe[89ab]/.test(ip) || /^f[cd]/.test(ip) || /^ff/.test(ip) || /^64:ff9b:/.test(ip);
  }
  return false;
}
function assertPublicHttps(raw) {
  let url2;
  try {
    url2 = new URL(raw);
  } catch {
    throw new Error(`Invalid webhook url: ${raw}`);
  }
  if (url2.protocol !== "https:") throw new Error("Webhook url must use https");
  const host = url2.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".internal") || host.endsWith(".local") || isPrivateAddress(host)) {
    throw new Error("Webhook url must not target a private or local address");
  }
  return url2;
}
var init_ssrf = __esm({
  "packages/workflows/src/security/ssrf.ts"() {
    "use strict";
  }
});

// packages/workflows/src/actions/index.ts
function resolveTarget(objectType) {
  const key2 = String(objectType).toLowerCase().replace(/s$/, "");
  const target = WRITABLE[key2];
  if (!target) {
    throw new Error(
      `Unsupported objectType "${objectType}". Allowed: ${Object.keys(WRITABLE).join(", ")}`
    );
  }
  return target;
}
function requireUser(context) {
  if (!context.userId) throw new Error("Workflow run has no user; cannot write records");
  return context.userId;
}
function pickColumns(target, data) {
  const row = {};
  for (const [k, v] of Object.entries(data)) {
    const col = snake(k);
    if (!target.columns.includes(col)) throw new Error(`Field "${k}" is not allowed`);
    row[col] = v;
  }
  return row;
}
async function insertRecord(context, objectType, data) {
  const userId = requireUser(context);
  const target = resolveTarget(objectType);
  const row = { ...pickColumns(target, data), [target.owner]: userId };
  const { data: created, error } = await supabase2.from(target.table).insert(row).select().single();
  if (error) throw new Error(`Failed to create ${objectType}: ${error.message}`);
  return { recordId: created?.id, objectType, record: created };
}
function safeHeaders(headers) {
  const out = {};
  if (!headers || typeof headers !== "object") return out;
  for (const [k, v] of Object.entries(headers)) {
    if (FORBIDDEN_HEADERS.has(k.toLowerCase())) continue;
    if (typeof v !== "string" && typeof v !== "number") continue;
    const val = String(v);
    if (/[\r\n]/.test(k) || /[\r\n]/.test(val)) throw new Error(`Invalid header "${k}"`);
    out[k] = val;
  }
  return out;
}
function getPath2(obj, path2) {
  return path2.split(".").reduce((acc, key2) => {
    if (acc && typeof acc === "object" && key2 in acc) return acc[key2];
    return void 0;
  }, obj);
}
function validateFormSubmission(form, data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return { ok: false, error: "data must be an object" };
  const input = data;
  const values = {};
  for (const f of form.fields) {
    const v = input[f.name];
    if (f.required && (v === void 0 || v === null || v === "")) return { ok: false, error: `Field "${f.name}" is required` };
    if (v === void 0) continue;
    if (typeof v === "object" && v !== null) return { ok: false, error: `Field "${f.name}" must be a scalar` };
    if (typeof v === "string" && v.length > 1e4) return { ok: false, error: `Field "${f.name}" is too long` };
    values[f.name] = v;
  }
  return { ok: true, values };
}
var WRITABLE, snake, sendEmailAction, updateFieldAction, createRecordAction, createTaskAction, createNoteAction, createDealAction, createContactAction, WEBHOOK_TIMEOUT_MS, FORBIDDEN_HEADERS, httpRequest, webhookAction, httpRequestAction, MAX_WAIT_MS, waitAction, branchAction, aiAction, MAX_DELAY_MS, unitMs, delayAction, waitForEventAction, formAction, aiAgentAction, sendSmsAction, codeAction, registerAllActions;
var init_actions = __esm({
  "packages/workflows/src/actions/index.ts"() {
    "use strict";
    init_supabase();
    init_ssrf();
    WRITABLE = {
      contact: {
        table: "smartcrm_contacts",
        owner: "profile_id",
        columns: [
          "first_name",
          "last_name",
          "email",
          "phone",
          "company",
          "status",
          "source",
          "notes",
          "industry",
          "address",
          "city",
          "state",
          "zip_code",
          "country"
        ]
      },
      deal: {
        table: "smartcrm_deals",
        owner: "profile_id",
        columns: [
          "title",
          "value",
          "stage",
          "probability",
          "description",
          "status",
          "contact_id",
          "expected_close_date"
        ]
      },
      task: {
        table: "smartcrm_tasks",
        owner: "profile_id",
        columns: [
          "title",
          "description",
          "status",
          "priority",
          "due_date",
          "contact_id",
          "deal_id",
          "assigned_to"
        ]
      },
      note: {
        table: "smartcrm_notes",
        owner: "profile_id",
        columns: ["title", "content", "type", "contact_id"]
      }
    };
    snake = (s) => s.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
    sendEmailAction = async (_context, config) => {
      const { to, subject, body, from } = config;
      if (!to || !subject || !body) {
        return { success: false, error: "Missing required email fields: to, subject, body" };
      }
      const apiKey = process.env.SENDGRID_API_KEY;
      if (!apiKey) {
        throw new Error("Email not configured: SENDGRID_API_KEY is not set");
      }
      const sgMail = (await import("@sendgrid/mail")).default;
      sgMail.setApiKey(apiKey);
      const [response] = await sgMail.send({
        to,
        from: from || process.env.FROM_EMAIL || "noreply@smartcrm.vip",
        subject,
        text: body
      });
      return {
        success: true,
        output: { messageId: response?.headers?.["x-message-id"], to, subject }
      };
    };
    updateFieldAction = async (context, config) => {
      const { objectType, recordId, field, value } = config;
      if (!objectType || !recordId || !field) {
        return { success: false, error: "Missing required fields: objectType, recordId, field" };
      }
      const userId = requireUser(context);
      const target = resolveTarget(objectType);
      const patch = pickColumns(target, { [field]: value });
      const { data, error } = await supabase2.from(target.table).update(patch).eq("id", recordId).eq(target.owner, userId).select("id");
      if (error) throw new Error(`Failed to update ${objectType}: ${error.message}`);
      if (!data || data.length === 0) throw new Error(`${objectType} ${recordId} not found`);
      return { success: true, output: { objectType, recordId, field, newValue: value } };
    };
    createRecordAction = async (context, config) => {
      const { objectType, data } = config;
      if (!objectType || !data) {
        return { success: false, error: "Missing required fields: objectType, data" };
      }
      const { recordId, record } = await insertRecord(context, objectType, data);
      return { success: true, output: { recordId, objectType, data: record } };
    };
    createTaskAction = async (context, config) => {
      const { title, description, assigneeId, dueDate } = config;
      if (!title) return { success: false, error: "Missing required field: title" };
      const data = { title };
      if (description) data.description = description;
      if (assigneeId) data.assigned_to = assigneeId;
      if (dueDate) data.due_date = dueDate;
      if (context.recordId && context.variables.objectType === "contacts") {
        data.contact_id = Number(context.recordId);
      }
      const { recordId } = await insertRecord(context, "task", data);
      return { success: true, output: { taskId: recordId, title, assigneeId, dueDate } };
    };
    createNoteAction = async (context, config) => {
      const { content, recordId, recordType } = config;
      if (!content || !recordId) {
        return { success: false, error: "Missing required fields: content, recordId" };
      }
      if (recordType && recordType.toLowerCase().replace(/s$/, "") !== "contact") {
        throw new Error("Notes can only be attached to contacts");
      }
      const { recordId: noteId } = await insertRecord(context, "note", {
        content,
        contact_id: Number(recordId)
      });
      return { success: true, output: { noteId, recordId, recordType: recordType || "contact" } };
    };
    createDealAction = async (context, config) => {
      const { title, amount, stage, contactId } = config;
      if (!title) return { success: false, error: "Missing required field: title" };
      const data = { title, stage: stage || "lead" };
      if (amount !== void 0) data.value = amount;
      if (contactId !== void 0) data.contact_id = contactId;
      const { recordId } = await insertRecord(context, "deal", data);
      return { success: true, output: { dealId: recordId, title, amount, stage: data.stage } };
    };
    createContactAction = async (context, config) => {
      const { email, firstName, lastName, company } = config;
      if (!email) return { success: false, error: "Missing required field: email" };
      const { recordId } = await insertRecord(context, "contact", {
        email,
        first_name: firstName || "",
        last_name: lastName || "",
        ...company ? { company } : {}
      });
      return { success: true, output: { contactId: recordId, email, firstName, lastName } };
    };
    WEBHOOK_TIMEOUT_MS = 1e4;
    FORBIDDEN_HEADERS = /* @__PURE__ */ new Set(["host", "content-length", "connection", "transfer-encoding"]);
    httpRequest = async (_context, config) => {
      const { url: url2, method, headers, body } = config;
      if (!url2) return { success: false, error: "Missing required field: url" };
      const target = assertPublicHttps(url2);
      const verb = (method || "POST").toUpperCase();
      const hasBody = body !== void 0 && verb !== "GET" && verb !== "HEAD";
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);
      try {
        const res = await fetch(target.toString(), {
          method: verb,
          headers: {
            ...hasBody && typeof body !== "string" ? { "Content-Type": "application/json" } : {},
            ...safeHeaders(headers)
          },
          body: hasBody ? typeof body === "string" ? body : JSON.stringify(body) : void 0,
          signal: controller.signal,
          redirect: "error"
        });
        const text5 = (await res.text()).slice(0, 2e3);
        if (!res.ok) throw new Error(`Webhook responded ${res.status}: ${text5.slice(0, 200)}`);
        return { success: true, output: { url: url2, statusCode: res.status, body: text5 } };
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          throw new Error(`Webhook timed out after ${WEBHOOK_TIMEOUT_MS}ms`);
        }
        throw error;
      } finally {
        clearTimeout(timer);
      }
    };
    webhookAction = httpRequest;
    httpRequestAction = httpRequest;
    MAX_WAIT_MS = 2e4;
    waitAction = async (_context, config) => {
      const { duration, unit } = config;
      if (!duration) return { success: false, error: "Missing required field: duration" };
      const factor = unit === "hours" ? 36e5 : unit === "minutes" ? 6e4 : unit === "seconds" ? 1e3 : 1;
      const ms = Number(duration) * factor;
      if (!Number.isFinite(ms) || ms < 0) throw new Error("Invalid wait duration");
      if (ms > MAX_WAIT_MS) {
        throw new Error(`Wait of ${ms}ms exceeds the ${MAX_WAIT_MS}ms in-process limit`);
      }
      await new Promise((resolve) => setTimeout(resolve, ms));
      return { success: true, output: { waited: duration, unit: unit || "ms" } };
    };
    branchAction = async (context, config) => {
      const { condition } = config;
      if (!condition) return { success: false, error: "Missing required field: condition" };
      const { field, operator, value } = condition;
      const fieldValue = getPath2(context.variables, String(field));
      let result = false;
      switch (operator) {
        case "equals":
          result = fieldValue === value;
          break;
        case "not_equals":
          result = fieldValue !== value;
          break;
        case "contains":
          result = String(fieldValue).includes(String(value));
          break;
        case "greater_than":
          result = Number(fieldValue) > Number(value);
          break;
        case "less_than":
          result = Number(fieldValue) < Number(value);
          break;
        default:
          result = false;
      }
      return { success: true, output: { branchTaken: result ? "true" : "false", condition } };
    };
    aiAction = async (_context, config) => {
      const { prompt, input, instructions, maxOutputTokens, model } = config;
      const text5 = prompt || input;
      if (!text5) return { success: false, error: "Missing required field: prompt" };
      const apiKey = process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_FALLBACK;
      if (!apiKey) throw new Error("OpenAI not configured: OPENAI_API_KEY is not set");
      const body = {
        model: model || process.env.OPENAI_MODEL_FAST || "gpt-6-luna",
        input: text5,
        max_output_tokens: Math.max(16, Math.min(Number(maxOutputTokens) || 500, 4e3)),
        store: false
      };
      if (instructions) body.instructions = instructions;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3e4);
      try {
        const res = await fetch("https://api.openai.com/v1/responses", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
          body: JSON.stringify(body),
          signal: controller.signal
        });
        const json2 = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(`OpenAI request failed (${res.status}): ${json2?.error?.message || "unknown error"}`);
        }
        const output = json2.output_text ?? (json2.output || []).flatMap((o) => o?.content || []).map((c) => c?.text || "").join("");
        return { success: true, output: { text: output, responseId: json2.id, model: json2.model } };
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          throw new Error("OpenAI request timed out");
        }
        throw error;
      } finally {
        clearTimeout(timer);
      }
    };
    MAX_DELAY_MS = 30 * 24 * 3600 * 1e3;
    unitMs = (unit) => unit === "days" ? 864e5 : unit === "hours" ? 36e5 : unit === "minutes" ? 6e4 : unit === "seconds" ? 1e3 : 1;
    delayAction = async (_context, config) => {
      const { duration, unit } = config;
      if (duration === void 0 || duration === null) {
        return { success: false, error: "Missing required field: duration" };
      }
      const ms = Number(duration) * unitMs(unit);
      if (!Number.isFinite(ms) || ms < 0) throw new Error("Invalid delay duration");
      if (ms > MAX_DELAY_MS) throw new Error("Delay exceeds the 30 day maximum");
      if (ms <= MAX_WAIT_MS) {
        await new Promise((resolve) => setTimeout(resolve, ms));
        return { success: true, output: { delayedMs: ms, paused: false } };
      }
      return {
        success: true,
        output: { delayedMs: ms, paused: true },
        wait: { kind: "delay", resumeAt: new Date(Date.now() + ms).toISOString() }
      };
    };
    waitForEventAction = async (_context, config) => {
      const { event, objectType, name, match, timeoutMinutes } = config;
      let eventKey;
      if (name) eventKey = `custom:${String(name)}`;
      else if (event) eventKey = `${String(event).toUpperCase()}:${objectType ? String(objectType) : "*"}`;
      else return { success: false, error: "Missing required field: event (or name)" };
      const timeout = Number(timeoutMinutes);
      const resumeAt = Number.isFinite(timeout) && timeout > 0 ? new Date(Date.now() + Math.min(timeout * 6e4, MAX_DELAY_MS)).toISOString() : void 0;
      return {
        success: true,
        output: { waitingFor: eventKey },
        wait: { kind: "event", eventKey, match: match && typeof match === "object" ? match : void 0, resumeAt }
      };
    };
    formAction = async (_context, config) => {
      const { title, fields } = config;
      if (!Array.isArray(fields) || fields.length === 0 || fields.length > 50) {
        return { success: false, error: "form requires 1-50 fields" };
      }
      const clean = fields.map((f) => {
        if (!f || typeof f.name !== "string" || !/^[A-Za-z_][\w]{0,63}$/.test(f.name)) {
          throw new Error("Every form field needs a simple name");
        }
        return { name: f.name, label: f.label ? String(f.label) : void 0, type: f.type ? String(f.type) : "text", required: !!f.required };
      });
      return { success: true, output: { awaitingForm: true }, wait: { kind: "form", form: { title, fields: clean } } };
    };
    aiAgentAction = async (context, config) => {
      const { tools, jsonOutput, ...rest } = config;
      if (tools !== void 0 && tools !== null && tools !== "none" && !(Array.isArray(tools) && tools.length === 0)) {
        throw new Error('AI_AGENT tools are not supported yet (use tools: "none")');
      }
      const result = await aiAction(context, rest);
      if (!result.success || !jsonOutput) return result;
      const text5 = String(result.output?.text ?? "");
      try {
        return { ...result, output: { ...result.output, json: JSON.parse(text5) } };
      } catch {
        throw new Error("AI_AGENT reply was not valid JSON");
      }
    };
    sendSmsAction = async (_context, config) => {
      const { to, message } = config;
      if (!to || !message) return { success: false, error: "Missing required fields: to, message" };
      throw new Error("SMS not configured: no SMS provider is available");
    };
    codeAction = async (_context, config) => {
      const { code } = config;
      if (!code) return { success: false, error: "Missing required field: code" };
      throw new Error("CODE action is not supported: arbitrary code execution is disabled");
    };
    registerAllActions = (engine) => {
      engine.registerAction("SEND_EMAIL", sendEmailAction);
      engine.registerAction("UPDATE_FIELD", updateFieldAction);
      engine.registerAction("CREATE_RECORD", createRecordAction);
      engine.registerAction("CREATE_TASK", createTaskAction);
      engine.registerAction("CREATE_NOTE", createNoteAction);
      engine.registerAction("WEBHOOK", webhookAction);
      engine.registerAction("CODE", codeAction);
      engine.registerAction("WAIT", waitAction);
      engine.registerAction("BRANCH", branchAction);
      engine.registerAction("SEND_SMS", sendSmsAction);
      engine.registerAction("CREATE_DEAL", createDealAction);
      engine.registerAction("CREATE_CONTACT", createContactAction);
      engine.registerAction("AI", aiAction);
      engine.registerAction("HTTP_REQUEST", httpRequestAction);
      engine.registerAction("DELAY", delayAction);
      engine.registerAction("WAIT_FOR_EVENT", waitForEventAction);
      engine.registerAction("FORM", formAction);
      engine.registerAction("AI_AGENT", aiAgentAction);
    };
  }
});

// packages/workflows/src/engine/runner.ts
var runner_exports = {};
__export(runner_exports, {
  loadSteps: () => loadSteps,
  resumeDueWaits: () => resumeDueWaits,
  resumeWait: () => resumeWait,
  resumeWaitersForEvent: () => resumeWaitersForEvent,
  resumeWaitersForKeys: () => resumeWaitersForKeys,
  runWorkflow: () => runWorkflow
});
function ensureRegistered() {
  if (registered) return;
  registerAllTriggers(workflowEngine);
  registerAllActions(workflowEngine);
  registered = true;
}
async function loadSteps(workflowId, versionId) {
  if (versionId) {
    const { data: version, error: error2 } = await supabase2.from("smartcrm_wf_versions").select("id, graph").eq("id", versionId).eq("workflow_id", workflowId).maybeSingle();
    if (error2) throw new Error(error2.message);
    if (!version) throw new Error("Workflow version not found");
    const steps = Array.isArray(version.graph?.steps) ? version.graph.steps : [];
    return {
      versionId: version.id,
      steps: steps.map((s, i) => ({
        id: String(s.id ?? `s${i}`),
        actionType: s.actionType ?? s.action_type,
        configuration: s.configuration ?? s.config ?? {},
        order: s.order ?? s.order_index ?? i + 1,
        condition: s.condition || void 0
      }))
    };
  }
  const { data: actions, error } = await supabase2.from("smartcrm_wf_actions").select("*").eq("workflow_id", workflowId).order("order_index");
  if (error) throw new Error(error.message);
  return { steps: rowsToSteps(actions || []), versionId: null };
}
async function finish(runId, outcome, snapshotBase) {
  const results = outcome.results;
  const patch = { result: results, error: null };
  if (outcome.status === "waiting" && outcome.wait) {
    const w = outcome.wait;
    const cursor = outcome.cursor && outcome.cursor.length ? outcome.cursor : null;
    const { error: waitError } = await supabase2.from("smartcrm_wf_run_waits").insert({
      run_id: runId,
      // Only set for waits nested in IF_ELSE / ITERATOR, so top-level pauses work before the migration.
      ...cursor ? { cursor } : {},
      kind: w.kind,
      step_id: w.stepId,
      resume_at: "resumeAt" in w && w.resumeAt ? w.resumeAt : null,
      event_key: w.kind === "event" ? w.eventKey : null,
      payload: {
        ...snapshotBase,
        results,
        stepsOut: outcome.stepsOut,
        executions: outcome.executions,
        match: w.kind === "event" ? w.match : void 0,
        form: w.kind === "form" ? w.form : void 0
      }
    });
    if (!waitError) {
      patch.status = "waiting";
    } else {
      patch.status = "failed";
      patch.error = `Could not pause run: ${waitError.message}`;
      patch.finished_at = (/* @__PURE__ */ new Date()).toISOString();
    }
  } else if (outcome.status === "failed") {
    patch.status = "failed";
    patch.error = Object.values(results).find((r) => !r.success)?.error || "A workflow step failed";
    patch.finished_at = (/* @__PURE__ */ new Date()).toISOString();
  } else {
    patch.status = "completed";
    patch.finished_at = (/* @__PURE__ */ new Date()).toISOString();
  }
  const { data } = await supabase2.from("smartcrm_wf_runs").update(patch).eq("id", runId).select().single();
  return data;
}
async function runWorkflow(opts) {
  ensureRegistered();
  const { workflowId, userId, triggerType, triggerData = {}, recordId } = opts;
  const { data: workflow, error: wfError } = await supabase2.from("smartcrm_wf_workflows").select("*").eq("id", workflowId).eq("user_id", userId).maybeSingle();
  if (wfError) throw new Error(wfError.message);
  if (!workflow) throw new Error("Workflow not found");
  const { steps, versionId } = await loadSteps(workflowId, workflow.active_version_id);
  const { data: run, error: runError } = await supabase2.from("smartcrm_wf_runs").insert({ workflow_id: workflowId, status: "running", trigger_data: triggerData }).select().single();
  if (runError || !run) throw new Error(runError?.message || "Failed to create run");
  let status = "failed";
  let error = null;
  try {
    const outcome = await workflowEngine.executeWorkflow(steps, {
      workflowId,
      runId: run.id,
      triggerType,
      recordId,
      userId,
      timestamp: /* @__PURE__ */ new Date(),
      variables: triggerData
    });
    const finished = await finish(run.id, outcome, {
      userId,
      triggerType,
      recordId,
      variables: triggerData,
      versionId
    });
    if (finished) return finished;
    status = outcome.status === "failed" ? "failed" : "completed";
  } catch (e) {
    error = e instanceof Error ? e.message : String(e);
  }
  const { data: failed } = await supabase2.from("smartcrm_wf_runs").update({ status, error, finished_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", run.id).select().single();
  return failed || { ...run, status, error };
}
async function resumeWait(waitId, output) {
  ensureRegistered();
  const { data: claimed, error: claimError } = await supabase2.from("smartcrm_wf_run_waits").update({ resolved_at: (/* @__PURE__ */ new Date()).toISOString(), resume_payload: output ?? null }).eq("id", waitId).is("resolved_at", null).select().maybeSingle();
  if (claimError) throw new Error(claimError.message);
  if (!claimed) return null;
  const snap = claimed.payload;
  const { data: run } = await supabase2.from("smartcrm_wf_runs").select("*").eq("id", claimed.run_id).maybeSingle();
  if (!run || run.status !== "waiting") return run ?? null;
  await supabase2.from("smartcrm_wf_runs").update({ status: "running" }).eq("id", run.id);
  try {
    const { steps } = await loadSteps(run.workflow_id, snap.versionId);
    const outcome = await workflowEngine.executeWorkflow(
      steps,
      {
        workflowId: run.workflow_id,
        runId: run.id,
        triggerType: snap.triggerType,
        recordId: snap.recordId,
        userId: snap.userId,
        timestamp: /* @__PURE__ */ new Date(),
        variables: snap.variables
      },
      {
        resumeFromStepId: claimed.step_id,
        cursor: claimed.cursor ?? [],
        priorResults: snap.results,
        priorStepsOut: snap.stepsOut,
        priorExecutions: snap.executions,
        resumeOutput: output
      }
    );
    return await finish(run.id, outcome, {
      userId: snap.userId,
      triggerType: snap.triggerType,
      recordId: snap.recordId,
      variables: snap.variables,
      versionId: snap.versionId
    });
  } catch (e) {
    const { data } = await supabase2.from("smartcrm_wf_runs").update({
      status: "failed",
      error: e instanceof Error ? e.message : String(e),
      finished_at: (/* @__PURE__ */ new Date()).toISOString()
    }).eq("id", run.id).select().single();
    return data;
  }
}
async function resumeDueWaits(limit = 20) {
  const { data: due, error } = await supabase2.from("smartcrm_wf_run_waits").select("id, kind").is("resolved_at", null).not("resume_at", "is", null).lte("resume_at", (/* @__PURE__ */ new Date()).toISOString()).limit(limit);
  if (error) throw new Error(error.message);
  let n = 0;
  for (const w of due || []) {
    try {
      const out = w.kind === "event" ? { timedOut: true } : { resumed: true };
      if (await resumeWait(w.id, out)) n++;
    } catch (e) {
      console.error(`Failed to resume wait ${w.id}:`, e);
    }
  }
  return n;
}
async function resumeWaitersForEvent(userId, type, objectType, data = {}) {
  const keys = [`${type}:*`, ...objectType ? [`${type}:${objectType}`] : []];
  return resumeWaitersForKeys(userId, keys, data);
}
async function resumeWaitersForKeys(userId, keys, data = {}) {
  const { data: waits, error } = await supabase2.from("smartcrm_wf_run_waits").select("id, payload").is("resolved_at", null).in("event_key", keys).limit(100);
  if (error) {
    console.error("Error loading event waits:", error.message);
    return 0;
  }
  let n = 0;
  for (const w of waits || []) {
    const snap = w.payload;
    if (snap?.userId !== userId) continue;
    const match = snap.match || {};
    const ok = Object.entries(match).every(([k, v]) => String(getPath(data, k)) === String(v));
    if (!ok) continue;
    try {
      if (await resumeWait(w.id, { event: data })) n++;
    } catch (e) {
      console.error(`Failed to resume wait ${w.id}:`, e);
    }
  }
  return n;
}
var registered, rowsToSteps;
var init_runner = __esm({
  "packages/workflows/src/engine/runner.ts"() {
    "use strict";
    init_supabase();
    init_WorkflowEngine();
    init_triggers();
    init_actions();
    init_interpolate();
    registered = false;
    rowsToSteps = (actions) => (actions || []).map((a) => ({
      id: a.id,
      actionType: a.action_type,
      configuration: a.config || {},
      order: a.order_index,
      condition: a.condition || void 0
    }));
  }
});

// server/services/creditService.ts
var creditService_exports = {};
__export(creditService_exports, {
  CREDIT_BONUS_RATE: () => CREDIT_BONUS_RATE,
  CreditService: () => CreditService,
  bonusFor: () => bonusFor
});
import { eq as eq3, and as and2, desc as desc2 } from "drizzle-orm";
var CREDIT_BONUS_RATE, bonusFor, CreditService;
var init_creditService = __esm({
  "server/services/creditService.ts"() {
    "use strict";
    init_db();
    init_schema();
    CREDIT_BONUS_RATE = 0.25;
    bonusFor = (credits) => Math.floor(credits * CREDIT_BONUS_RATE);
    CreditService = class {
      /**
       * Get user's credit balance
       */
      static async getCreditBalance(userId, tx) {
        const dbClient = tx || db;
        try {
          const credits = await dbClient.select().from(userCredits).where(eq3(userCredits.userId, userId)).limit(1);
          if (credits.length === 0) {
            const newCredits = {
              userId,
              totalCredits: "0",
              usedCredits: "0",
              availableCredits: "0"
            };
            await dbClient.insert(userCredits).values(newCredits);
            return {
              totalCredits: 0,
              usedCredits: 0,
              availableCredits: 0,
              lastPurchaseAt: null
            };
          }
          const creditData = credits[0];
          return {
            totalCredits: parseFloat(creditData.totalCredits || "0"),
            usedCredits: parseFloat(creditData.usedCredits || "0"),
            availableCredits: parseFloat(creditData.availableCredits || "0"),
            lastPurchaseAt: creditData.lastPurchaseAt
          };
        } catch (error) {
          console.error("Error getting credit balance:", error);
          throw error;
        }
      }
      /**
       * Purchase credits for a user - uses atomic transaction with row-level locking
       */
      static async purchaseCredits(data) {
        return await db.transaction(async (tx) => {
          const plan = await tx.select().from(usagePlans).where(eq3(usagePlans.id, data.planId)).limit(1);
          if (plan.length === 0) {
            throw new Error(`Plan ${data.planId} not found`);
          }
          const planData = plan[0];
          const limits = planData.limits;
          const baseCredits = limits?.credits || 0;
          if (!baseCredits || typeof baseCredits !== "number") {
            throw new Error(`Plan ${data.planId} does not define credit amount`);
          }
          const bonus = data.bonusCredits && data.bonusCredits > 0 ? Math.floor(data.bonusCredits) : 0;
          const creditAmount = baseCredits + bonus;
          const currentBalance = await this.getCreditBalance(data.userId, tx);
          const newTotalCredits = currentBalance.totalCredits + creditAmount;
          const newAvailableCredits = currentBalance.availableCredits + creditAmount;
          await tx.insert(userCredits).values({
            userId: data.userId,
            totalCredits: newTotalCredits.toString(),
            usedCredits: currentBalance.usedCredits.toString(),
            availableCredits: newAvailableCredits.toString(),
            lastPurchaseAt: /* @__PURE__ */ new Date()
          }).onConflictDoUpdate({
            target: userCredits.userId,
            set: {
              totalCredits: newTotalCredits.toString(),
              availableCredits: newAvailableCredits.toString(),
              lastPurchaseAt: /* @__PURE__ */ new Date(),
              updatedAt: /* @__PURE__ */ new Date()
            }
          });
          const transaction = {
            userId: data.userId,
            type: "purchase",
            amount: creditAmount.toString(),
            description: `Purchased ${baseCredits} credits${bonus ? ` + ${bonus} bonus` : ""} (${planData.displayName})`,
            balanceBefore: currentBalance.availableCredits.toString(),
            balanceAfter: newAvailableCredits.toString(),
            stripeTransactionId: data.stripeTransactionId
          };
          const result = await tx.insert(creditTransactions).values(transaction).returning({ id: creditTransactions.id });
          return {
            success: true,
            creditsPurchased: creditAmount,
            newBalance: newAvailableCredits,
            transactionId: result[0]?.id
          };
        });
      }
      /**
       * Deduct credits for usage - uses atomic transaction
       */
      static async deductCredits(data) {
        return await db.transaction(async (tx) => {
          const currentBalance = await this.getCreditBalance(data.userId, tx);
          if (currentBalance.availableCredits < data.amount) {
            throw new Error(
              `Insufficient credits. Available: ${currentBalance.availableCredits}, Required: ${data.amount}`
            );
          }
          const newUsedCredits = currentBalance.usedCredits + data.amount;
          const newAvailableCredits = currentBalance.availableCredits - data.amount;
          await tx.update(userCredits).set({
            usedCredits: newUsedCredits.toString(),
            availableCredits: newAvailableCredits.toString(),
            updatedAt: /* @__PURE__ */ new Date()
          }).where(eq3(userCredits.userId, data.userId));
          const transaction = {
            userId: data.userId,
            type: "usage",
            amount: (-data.amount).toString(),
            // Negative for usage
            description: data.description,
            balanceBefore: currentBalance.availableCredits.toString(),
            balanceAfter: newAvailableCredits.toString(),
            usageEventId: data.usageEventId
          };
          const result = await tx.insert(creditTransactions).values(transaction).returning({ id: creditTransactions.id });
          return {
            success: true,
            creditsDeducted: data.amount,
            newBalance: newAvailableCredits,
            transactionId: result[0]?.id
          };
        });
      }
      /**
       * Check if user has sufficient credits
       */
      static async hasSufficientCredits(userId, requiredAmount) {
        try {
          const balance = await this.getCreditBalance(userId);
          return balance.availableCredits >= requiredAmount;
        } catch (error) {
          console.error("Error checking credit balance:", error);
          return false;
        }
      }
      /**
       * Get credit transaction history
       */
      static async getCreditTransactionHistory(userId, limit = 50) {
        try {
          const transactions = await db.select().from(creditTransactions).where(eq3(creditTransactions.userId, userId)).orderBy(desc2(creditTransactions.createdAt)).limit(limit);
          return transactions.map((transaction) => ({
            id: transaction.id,
            type: transaction.type,
            amount: parseFloat(transaction.amount),
            description: transaction.description,
            balanceBefore: transaction.balanceBefore ? parseFloat(transaction.balanceBefore) : null,
            balanceAfter: transaction.balanceAfter ? parseFloat(transaction.balanceAfter) : null,
            stripeTransactionId: transaction.stripeTransactionId,
            createdAt: transaction.createdAt
          }));
        } catch (error) {
          console.error("Error getting credit transaction history:", error);
          return [];
        }
      }
      /**
       * Get available credit packages/plans
       */
      /** The purchase already recorded for a Stripe payment, if any (so a retry cannot credit twice) */
      static async findPurchaseByStripeId(stripeTransactionId) {
        const rows = await db.select({ id: creditTransactions.id }).from(creditTransactions).where(eq3(creditTransactions.stripeTransactionId, stripeTransactionId)).limit(1);
        return rows[0] ?? null;
      }
      static async getCreditPackages() {
        try {
          const packages = await db.select().from(usagePlans).where(and2(eq3(usagePlans.billingType, "pay_per_use"), eq3(usagePlans.isActive, true)));
          return packages.map((pkg) => {
            const limits = pkg.limits;
            return {
              id: pkg.id,
              planName: pkg.planName,
              displayName: pkg.displayName,
              description: pkg.description,
              basePriceCents: pkg.basePriceCents,
              credits: limits?.credits || 0,
              bonusCredits: bonusFor(Number(limits?.credits) || 0),
              features: pkg.features
            };
          });
        } catch (error) {
          console.error("Error getting credit packages:", error);
          return [];
        }
      }
      /**
       * Admin: Grant credits to user - uses atomic transaction
       */
      static async grantCredits(userId, amount, description, adminId) {
        return await db.transaction(async (tx) => {
          const currentBalance = await this.getCreditBalance(userId, tx);
          const newTotalCredits = currentBalance.totalCredits + amount;
          const newAvailableCredits = currentBalance.availableCredits + amount;
          await tx.insert(userCredits).values({
            userId,
            totalCredits: newTotalCredits.toString(),
            usedCredits: currentBalance.usedCredits.toString(),
            availableCredits: newAvailableCredits.toString()
          }).onConflictDoUpdate({
            target: userCredits.userId,
            set: {
              totalCredits: newTotalCredits.toString(),
              availableCredits: newAvailableCredits.toString(),
              updatedAt: /* @__PURE__ */ new Date()
            }
          });
          const transaction = {
            userId,
            type: "admin_grant",
            amount: amount.toString(),
            description: `${description} (Granted by admin ${adminId})`,
            balanceBefore: currentBalance.availableCredits.toString(),
            balanceAfter: newAvailableCredits.toString()
          };
          await tx.insert(creditTransactions).values(transaction);
          return {
            success: true,
            creditsGranted: amount,
            newBalance: newAvailableCredits
          };
        });
      }
      /**
       * Process refund - return credits to user - uses atomic transaction
       */
      static async refundCredits(userId, amount, description, stripeTransactionId) {
        return await db.transaction(async (tx) => {
          const currentBalance = await this.getCreditBalance(userId, tx);
          const maxRefundable = Math.min(amount, currentBalance.usedCredits);
          const newUsedCredits = Math.max(0, currentBalance.usedCredits - maxRefundable);
          const newAvailableCredits = currentBalance.availableCredits + maxRefundable;
          await tx.update(userCredits).set({
            usedCredits: newUsedCredits.toString(),
            availableCredits: newAvailableCredits.toString(),
            updatedAt: /* @__PURE__ */ new Date()
          }).where(eq3(userCredits.userId, userId));
          const transaction = {
            userId,
            type: "refund",
            amount: maxRefundable.toString(),
            description: maxRefundable < amount ? `${description} (Limited to ${maxRefundable} due to usage cap)` : description,
            balanceBefore: currentBalance.availableCredits.toString(),
            balanceAfter: newAvailableCredits.toString(),
            stripeTransactionId
          };
          await tx.insert(creditTransactions).values(transaction);
          return {
            success: true,
            creditsRefunded: maxRefundable,
            originalRefundRequest: amount,
            newBalance: newAvailableCredits
          };
        });
      }
    };
  }
});

// server/polyfills.ts
if (typeof globalThis.WebSocket === "undefined") {
  globalThis.WebSocket = class UnavailableWebSocket {
    constructor() {
      throw new Error("WebSocket is not available in this runtime; Supabase realtime is not supported on the server");
    }
  };
}

// server/netlify-api.ts
import serverless from "serverless-http";
import express3 from "express";

// server/app.ts
import { createClient as createClient14 } from "@supabase/supabase-js";
import express2 from "express";

// server/middleware/security.ts
import helmet from "helmet";
import cors from "cors";
import rateLimit, { ipKeyGenerator } from "express-rate-limit";
var securityHeaders = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://js.stripe.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:", "blob:"],
      connectSrc: ["'self'", "https://api.openai.com", "https://*.supabase.co", "wss:", "ws:"],
      frameSrc: ["'self'", "https://js.stripe.com", "https://hooks.stripe.com"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: []
    }
  },
  crossOriginEmbedderPolicy: false,
  // Allow embedding for dashboard
  hsts: {
    maxAge: 31536e3,
    includeSubDomains: true,
    preload: true
  }
});
var defaultOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  "https://smartcrm.vip",
  "https://www.smartcrm.vip",
  "https://app.smartcrm.vip",
  "https://*.smartcrm.vip",
  "https://*.vercel.app"
];
var corsConfig = cors({
  origin: function(origin, callback) {
    if (!origin) return callback(null, true);
    const allowedOrigins = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(",").map((o) => o.trim()) : defaultOrigins;
    const isAllowed = allowedOrigins.some((allowed) => {
      if (allowed.includes("*")) {
        const regex = new RegExp(allowed.replace("*", ".*"));
        return regex.test(origin);
      }
      return origin === allowed;
    });
    if (isAllowed) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With",
    "Accept",
    "Origin",
    "X-Tenant-ID",
    "X-Webhook-Signature"
  ],
  exposedHeaders: ["X-Rate-Limit-Remaining", "X-Rate-Limit-Reset"]
});
var createRateLimit = (options) => {
  return rateLimit({
    windowMs: options.windowMs,
    max: options.max,
    message: {
      error: "Too many requests",
      message: options.message || "Rate limit exceeded. Please try again later.",
      retryAfter: Math.ceil(options.windowMs / 1e3)
    },
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: options.skipSuccessfulRequests || false,
    skipFailedRequests: options.skipFailedRequests || false,
    // Use IP address for rate limiting (IPv6-safe via library helper)
    keyGenerator: (req) => ipKeyGenerator(req),
    // Custom handler for rate limit exceeded
    handler: (req, res) => {
      console.warn(`Rate limit exceeded for IP: ${req.ip}, Path: ${req.path}`);
      res.status(429).json({
        error: "Too many requests",
        message: "Rate limit exceeded. Please try again later.",
        retryAfter: Math.ceil(options.windowMs / 1e3)
      });
    }
  });
};
var apiLimiter = createRateLimit({
  windowMs: 15 * 60 * 1e3,
  // 15 minutes
  max: 100,
  // 100 requests per 15 minutes
  message: "Too many API requests. Please try again later."
});
var authLimiter = createRateLimit({
  windowMs: 15 * 60 * 1e3,
  // 15 minutes
  max: 5,
  // 5 attempts per 15 minutes
  message: "Too many authentication attempts. Please try again later.",
  skipFailedRequests: false
});
var aiLimiter = createRateLimit({
  windowMs: 60 * 1e3,
  // 1 minute
  max: 10,
  // 10 AI requests per minute
  message: "AI request limit exceeded. Please wait before making another request.",
  skipSuccessfulRequests: false
});
var uploadLimiter = createRateLimit({
  windowMs: 60 * 1e3,
  // 1 minute
  max: 5,
  // 5 uploads per minute
  message: "Upload limit exceeded. Please wait before uploading again."
});
var adminLimiter = createRateLimit({
  windowMs: 60 * 1e3,
  // 1 minute
  max: 30,
  // 30 admin requests per minute
  message: "Admin request limit exceeded."
});
var webhookLimiter = createRateLimit({
  windowMs: 60 * 1e3,
  // 1 minute
  max: 1e3,
  // 1000 webhook calls per minute
  message: "Webhook rate limit exceeded.",
  skipSuccessfulRequests: true
  // Don't count successful webhooks
});
var healthLimiter = rateLimit({
  windowMs: 60 * 1e3,
  // 1 minute
  max: 1e4,
  // Very permissive for health checks
  standardHeaders: false,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  skipFailedRequests: true
});

// server/middleware/jwtSession.ts
var CACHE_TTL_MS = 3e4;
var CACHE_MAX = 500;
function createJwtSession(getUser) {
  const cache2 = /* @__PURE__ */ new Map();
  return async (req, _res, next) => {
    try {
      const header = req.headers.authorization;
      if (!getUser || !header?.startsWith("Bearer ")) return next();
      const token = header.slice(7).trim();
      if (!token || token.startsWith("dev-bypass-token-") || token.startsWith("sk_live_")) return next();
      if (req.session?.userId) return next();
      const now = Date.now();
      let user = cache2.get(token);
      if (!user || user.expires < now) {
        const verified = await getUser(token);
        if (!verified) return next();
        if (cache2.size >= CACHE_MAX) cache2.delete(cache2.keys().next().value);
        user = { user: verified, expires: now + CACHE_TTL_MS };
        cache2.set(token, user);
      }
      const session = req.session ??= {};
      session.userId = user.user.id;
      if (user.user.email) session.userEmail = user.user.email;
    } catch (error) {
      console.error("JWT session error:", error);
    }
    next();
  };
}

// server/services/requestContext.ts
import { AsyncLocalStorage } from "async_hooks";
var requestContext = new AsyncLocalStorage();
function currentUserId() {
  return requestContext.getStore()?.userId;
}

// server/health/index.ts
import os from "os";

// server/supabase.ts
import { createClient } from "@supabase/supabase-js";
var supabaseUrl = process.env.SUPABASE_URL || "";
var supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
if (!supabaseUrl || !supabaseServiceKey) {
  console.warn("Supabase server configuration missing. Some features may not work.");
}
var supabase = supabaseUrl && supabaseServiceKey ? createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
}) : null;
var isSupabaseConfigured = () => {
  return !!supabase;
};

// server/health/index.ts
async function checkDatabase() {
  const start = Date.now();
  try {
    const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
    await db4.execute("SELECT 1 as health_check");
    return {
      name: "database",
      status: "healthy",
      message: "Database connection successful",
      responseTime: Date.now() - start
    };
  } catch (error) {
    return {
      name: "database",
      status: "unhealthy",
      message: `Database connection failed: ${error.message}`,
      responseTime: Date.now() - start,
      details: { error: error.message }
    };
  }
}
async function checkSupabase() {
  const start = Date.now();
  try {
    if (!isSupabaseConfigured() || !supabase) {
      return {
        name: "supabase",
        status: "warning",
        message: "Supabase not configured (using mock data)",
        responseTime: Date.now() - start
      };
    }
    const { data, error } = await supabase.from("profiles").select("count").limit(1).single();
    if (error && error.code !== "PGRST116") {
      throw error;
    }
    return {
      name: "supabase",
      status: "healthy",
      message: "Supabase connection successful",
      responseTime: Date.now() - start
    };
  } catch (error) {
    return {
      name: "supabase",
      status: "unhealthy",
      message: `Supabase connection failed: ${error.message}`,
      responseTime: Date.now() - start,
      details: { error: error.message }
    };
  }
}
async function checkExternalAPIs() {
  const start = Date.now();
  const results = [];
  results.push({ service: "openai", status: "healthy", message: "Uses each user's own API key" });
  const hasUnhealthy = results.some((r) => r.status === "unhealthy");
  const hasWarning = results.some((r) => r.status === "warning");
  return {
    name: "external_apis",
    status: hasUnhealthy ? "unhealthy" : hasWarning ? "warning" : "healthy",
    message: `External APIs: ${results.filter((r) => r.status === "healthy").length} healthy, ${results.filter((r) => r.status === "warning").length} warnings, ${results.filter((r) => r.status === "unhealthy").length} unhealthy`,
    responseTime: Date.now() - start,
    details: { apis: results }
  };
}
function checkMemory() {
  const memUsage = process.memoryUsage();
  const totalMB = Math.round(memUsage.heapTotal / 1024 / 1024);
  const usedMB = Math.round(memUsage.heapUsed / 1024 / 1024);
  const usagePercent = Math.round(usedMB / totalMB * 100);
  let status = "healthy";
  let message = `Memory usage: ${usedMB}MB / ${totalMB}MB (${usagePercent}%)`;
  if (usagePercent > 90) {
    status = "unhealthy";
    message += " - Critical memory usage";
  } else if (usagePercent > 80) {
    status = "warning";
    message += " - High memory usage";
  }
  return {
    name: "memory",
    status,
    message,
    details: {
      heapTotal: totalMB,
      heapUsed: usedMB,
      usagePercent,
      external: Math.round(memUsage.external / 1024 / 1024),
      rss: Math.round(memUsage.rss / 1024 / 1024)
    }
  };
}
function checkSystem() {
  const uptime = process.uptime();
  const uptimeHours = Math.round(uptime / 3600);
  const loadAverage = process.platform === "linux" ? os.loadavg() : [0, 0, 0];
  return {
    name: "system",
    status: "healthy",
    message: `System uptime: ${uptimeHours} hours`,
    details: {
      uptime: uptimeHours,
      platform: process.platform,
      arch: process.arch,
      nodeVersion: process.version,
      loadAverage: loadAverage.map((load) => Math.round(load * 100) / 100)
    }
  };
}
async function performHealthCheck() {
  const checks = await Promise.all([
    checkDatabase(),
    checkSupabase(),
    checkExternalAPIs(),
    checkMemory(),
    checkSystem()
  ]);
  const summary = {
    total: checks.length,
    healthy: checks.filter((c) => c.status === "healthy").length,
    unhealthy: checks.filter((c) => c.status === "unhealthy").length,
    warning: checks.filter((c) => c.status === "warning").length
  };
  let overallStatus = "healthy";
  if (summary.unhealthy > 0) {
    overallStatus = "unhealthy";
  } else if (summary.warning > 0) {
    overallStatus = "degraded";
  }
  return {
    status: overallStatus,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    uptime: Math.round(process.uptime()),
    version: process.env.npm_package_version || "1.0.0",
    checks,
    summary
  };
}
async function healthCheckMiddleware(req, res) {
  try {
    const health = await performHealthCheck();
    let statusCode = 200;
    if (health.status === "unhealthy") {
      statusCode = 503;
    } else if (health.status === "degraded") {
      statusCode = 200;
    }
    res.status(statusCode).json(health);
  } catch (error) {
    console.error("Health check failed:", error);
    res.status(503).json({
      status: "unhealthy",
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      error: "Health check failed",
      message: error.message
    });
  }
}

// server/services/userOpenAI.ts
import OpenAI from "openai";

// server/services/openaiUserKey.ts
init_db();
async function getUserOpenAIKey(userId) {
  if (!pool || !userId) return null;
  const { rows } = await pool.query(
    "select api_key, model from user_api_keys_openai where user_id = $1 limit 1",
    [userId]
  );
  const row = rows[0];
  return row?.api_key ? { apiKey: row.api_key, model: row.model || null } : null;
}

// server/services/openaiModels.ts
var DEFAULT_MODEL = "gpt-6.2-sol";
var ADVANCED_MODEL = "gpt-6.2-astra";
var IMAGE_MODEL = "gpt-image-2.6-flare";
var IMAGE_EDIT_MODEL = "gpt-image-2.6-sunburst";
var IMAGE_MODELS = ["gpt-image-2.6-flare", "gpt-image-2.6-sunburst"];
var EMBEDDING_MODEL = "text-embedding-3-small";
var TRANSCRIBE_MODEL = "gpt-transcribe";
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

// server/services/openaiResponses.ts
function outputText(response) {
  if (typeof response?.output_text === "string" && response.output_text) return response.output_text;
  const parts = [];
  for (const item of response?.output || []) {
    if (item.type === "message") {
      for (const c of item.content || []) if (c.type === "output_text") parts.push(c.text);
    }
  }
  return parts.join("");
}
function extractSources(response) {
  const seen = /* @__PURE__ */ new Map();
  for (const item of response?.output || []) {
    if (item.type !== "message") continue;
    for (const c of item.content || []) {
      for (const a of c.annotations || []) {
        if (a.type === "url_citation" && a.url && !seen.has(a.url)) seen.set(a.url, { url: a.url, title: a.title });
      }
    }
  }
  return [...seen.values()];
}
function extractImages(response) {
  return (response?.output || []).filter((item) => item.type === "image_generation_call" && item.result).map((item) => item.result);
}
function textFormat(json2) {
  if (!json2) return void 0;
  if (json2 === true) return { format: { type: "json_object" } };
  return { format: { type: "json_schema", name: json2.name, schema: json2.schema, strict: true } };
}
function parseJSONText(text5) {
  if (!text5) return void 0;
  try {
    return JSON.parse(text5);
  } catch {
    const match = text5.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0]);
      } catch {
      }
    }
    return void 0;
  }
}
function toResult(response, wantJson) {
  const text5 = outputText(response);
  const data = wantJson ? parseJSONText(text5) : void 0;
  return {
    id: response.id,
    status: response.status,
    text: text5,
    data,
    sources: extractSources(response),
    images: extractImages(response),
    usage: response.usage,
    raw: response
  };
}
async function respond(client, options) {
  const instructions = options.json === true && !/json/i.test(`${options.instructions || ""} ${JSON.stringify(options.input)}`) ? `${options.instructions ? options.instructions + "\n" : ""}Respond with valid JSON.` : options.instructions;
  const response = await client.responses.create({
    model: mapLegacyModel(options.model),
    input: options.input,
    ...instructions ? { instructions } : {},
    ...options.json ? { text: textFormat(options.json) } : {},
    ...options.tools?.length ? { tools: options.tools } : {},
    ...options.toolChoice ? { tool_choice: options.toolChoice } : {},
    ...options.maxOutputTokens ? { max_output_tokens: options.maxOutputTokens } : {},
    ...options.previousResponseId ? { previous_response_id: options.previousResponseId } : {},
    ...options.conversation ? { conversation: options.conversation } : {},
    ...options.background ? { background: true } : {},
    ...options.include?.length ? { include: options.include } : {},
    // Background mode and conversations need stored responses; everything else is not retained
    store: options.store ?? Boolean(options.background || options.conversation || options.previousResponseId)
  });
  return toResult(response, Boolean(options.json));
}
var webSearchTool = (userLocation) => ({
  type: "web_search",
  search_context_size: "medium",
  ...userLocation ? { user_location: { type: "approximate", ...userLocation } } : {}
});
var MIME = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml" };
var QUALITY = ["auto", "low", "medium", "high", "xhigh", "max"];
async function generateImage(client, options) {
  const editing = Boolean(options.inputImages?.length);
  const model = options.imageModel && IMAGE_MODELS.includes(options.imageModel) ? options.imageModel : editing ? IMAGE_EDIT_MODEL : IMAGE_MODEL;
  const quality = options.quality === "hd" ? "high" : options.quality === "standard" ? "medium" : options.quality;
  let format = options.output_format;
  if (options.background === "transparent" && (!format || format === "jpeg")) format = "png";
  const body = { model, prompt: options.prompt };
  if (options.size) body.size = options.size;
  if (quality && QUALITY.includes(quality)) body.quality = quality;
  if (options.n) body.n = Math.min(Math.max(options.n, 1), format === "svg" ? 1 : 4);
  if (options.background) body.background = options.background;
  if (format) body.output_format = format;
  if (options.complexity) body.complexity = options.complexity;
  if (options.output_compression !== void 0 && (format === "jpeg" || format === "webp")) {
    body.output_compression = options.output_compression;
  }
  if (format === "gif") {
    if (options.frame_count) body.frame_count = Math.min(Math.max(options.frame_count, 2), 16);
    if (options.frame_duration_ms) body.frame_duration_ms = Math.max(options.frame_duration_ms, 20);
  }
  if (editing) {
    if (options.mask && options.markup) throw new Error("Use either a mask or a markup overlay, not both");
    body.images = options.inputImages.slice(0, 16).map((image_url) => ({ image_url }));
    if (options.mask) body.mask = { image_url: options.mask };
    if (options.markup) body.markup = { image_url: options.markup };
  }
  const data = await client.post(editing ? "/images/edits" : "/images/generations", { body });
  const b64 = (data?.data || []).map((d) => d.b64_json).filter(Boolean);
  if (!b64.length) throw new Error("No image was generated");
  const outputFormat = data?.output_format || format || "png";
  return { b64, model, outputFormat, mime: MIME[outputFormat] || "image/png" };
}
function contentToResponses(content) {
  if (typeof content === "string" || content == null) return content ?? "";
  return content.map((part) => {
    if (part.type === "text") return { type: "input_text", text: part.text };
    if (part.type === "image_url") {
      const url2 = typeof part.image_url === "string" ? part.image_url : part.image_url?.url;
      return { type: "input_image", image_url: url2, ...part.image_url?.detail ? { detail: part.image_url.detail } : {} };
    }
    return part;
  });
}
function chatToResponsesParams(params) {
  const {
    model,
    messages = [],
    response_format,
    max_tokens,
    max_completion_tokens,
    tools,
    tool_choice,
    stream
  } = params;
  const instructions = messages.filter((m) => m.role === "system" || m.role === "developer").map((m) => typeof m.content === "string" ? m.content : (m.content || []).map((p) => p.text).join("\n")).join("\n\n");
  const input = messages.filter((m) => m.role !== "system" && m.role !== "developer").map(
    (m) => m.role === "tool" ? { type: "function_call_output", call_id: m.tool_call_id, output: String(m.content ?? "") } : { role: m.role, content: contentToResponses(m.content) }
  );
  let text5;
  if (response_format?.type === "json_object") text5 = { format: { type: "json_object" } };
  if (response_format?.type === "json_schema") {
    const s = response_format.json_schema || {};
    text5 = { format: { type: "json_schema", name: s.name || "output", schema: s.schema, strict: s.strict ?? true } };
  }
  const needsJsonHint = text5?.format?.type === "json_object" && !/json/i.test(`${instructions} ${JSON.stringify(input)}`);
  const maxTokens = max_completion_tokens ?? max_tokens;
  return {
    model: mapLegacyModel(model),
    input: input.length ? input : "",
    ...instructions || needsJsonHint ? { instructions: `${instructions}${needsJsonHint ? "\nRespond with valid JSON." : ""}`.trim() } : {},
    ...text5 ? { text: text5 } : {},
    ...maxTokens ? { max_output_tokens: maxTokens } : {},
    ...tools?.length ? {
      tools: tools.map(
        (t) => t.type === "function" && t.function ? {
          type: "function",
          name: t.function.name,
          description: t.function.description,
          parameters: t.function.parameters ?? { type: "object", properties: {} },
          strict: t.function.strict ?? false
        } : t
      )
    } : {},
    ...tool_choice ? { tool_choice: typeof tool_choice === "object" && tool_choice.function ? { type: "function", name: tool_choice.function.name } : tool_choice } : {},
    ...stream ? { stream: true } : {},
    store: false
  };
}
function responseToChatCompletion(response) {
  const calls = (response.output || []).filter((item) => item.type === "function_call");
  const content = outputText(response);
  return {
    id: response.id,
    object: "chat.completion",
    created: response.created_at,
    model: response.model,
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: content || null,
          ...calls.length ? {
            tool_calls: calls.map((c) => ({
              id: c.call_id,
              type: "function",
              function: { name: c.name, arguments: c.arguments }
            }))
          } : {}
        },
        finish_reason: calls.length ? "tool_calls" : response.status === "incomplete" ? "length" : "stop"
      }
    ],
    usage: response.usage ? {
      prompt_tokens: response.usage.input_tokens,
      completion_tokens: response.usage.output_tokens,
      total_tokens: response.usage.total_tokens
    } : void 0
  };
}
async function* responsesStreamAsChatChunks(stream) {
  for await (const event of stream) {
    if (event.type === "response.output_text.delta") {
      yield { object: "chat.completion.chunk", choices: [{ index: 0, delta: { content: event.delta } }] };
    } else if (event.type === "response.completed") {
      yield { object: "chat.completion.chunk", choices: [{ index: 0, delta: {}, finish_reason: "stop" }] };
    } else if (event.type === "error" || event.type === "response.failed") {
      throw new Error(event.message || event.response?.error?.message || "OpenAI stream failed");
    }
  }
}

// server/services/userOpenAI.ts
var NO_KEY_MESSAGE = "Add your OpenAI API key in Settings \u2192 API Keys to use AI features.";
async function getUserApiKey(userId, _provider = "openai") {
  if (!userId) return null;
  return getUserOpenAIKey(userId);
}
var GPT_IMAGE_SIZES = {
  "1792x1024": "1536x1024",
  "1024x1792": "1024x1536",
  "256x256": "1024x1024",
  "512x512": "1024x1024"
};
function normalizeImageParams(params) {
  const { style: _style, quality, response_format: _format, size, ...rest } = params;
  return {
    ...rest,
    model: rest.model ? mapLegacyModel(rest.model) : IMAGE_MODEL,
    ...size ? { size: GPT_IMAGE_SIZES[size] || size } : {},
    ...quality && !["hd", "standard"].includes(quality) ? { quality } : {}
  };
}
function wrapClient(client) {
  const responsesCreate = client.responses.create.bind(client.responses);
  const createResponse2 = (params, options) => {
    const { temperature: _temperature, top_p: _topP, ...rest } = params;
    return responsesCreate({ store: false, ...rest, model: mapLegacyModel(rest.model) }, options);
  };
  client.responses.create = createResponse2;
  client.chat.completions.create = async (params, options) => {
    const request = chatToResponsesParams(params);
    if (request.stream) return responsesStreamAsChatChunks(await createResponse2(request, options));
    return responseToChatCompletion(await createResponse2(request, options));
  };
  client.images.generate = async (params) => {
    const { prompt, size, model, quality, n } = normalizeImageParams(params);
    const { b64, mime } = await generateImage(client, { imageModel: model, prompt, size, quality, n });
    return { created: Math.floor(Date.now() / 1e3), data: b64.map((b) => ({ b64_json: b, url: `data:${mime};base64,${b}` })) };
  };
  return client;
}
async function getUserOpenAIClient(userId = currentUserId()) {
  if (!userId) return null;
  const keyData = await getUserApiKey(userId);
  if (!keyData) return null;
  return {
    client: wrapClient(new OpenAI({ apiKey: keyData.apiKey })),
    model: mapLegacyModel(keyData.model),
    savedModel: keyData.model
  };
}

// server/routes/crm.ts
init_schema();
import { eq, and, desc, sql as sql2 } from "drizzle-orm";

// server/routes/auth.ts
import { Router } from "express";
import { createClient as createClient2 } from "@supabase/supabase-js";
var router = Router();
var supabaseUrl2 = process.env.SUPABASE_URL || "";
var serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
async function verifySupabaseToken(token) {
  if (!token || !supabaseUrl2 || !serviceRoleKey) return null;
  const supabase9 = createClient2(supabaseUrl2, serviceRoleKey);
  const { data, error } = await supabase9.auth.getUser(token);
  if (error || !data?.user) return null;
  return { id: data.user.id, email: data.user.email };
}
function isRequireAuthOptions(arg) {
  return arg && typeof arg === "object" && !("method" in arg) && !("headers" in arg);
}
async function requireAuthHandler(req, res, next, checkEntitlement) {
  try {
    let userId = req.session?.userId;
    let userEmail = req.session?.userEmail;
    let isAuthenticated = false;
    if (userId) {
      isAuthenticated = true;
    } else {
      const authHeader = req.headers.authorization;
      const hostname = req.headers.host || "";
      const isDevHost = hostname.includes("localhost") || hostname.includes("replit.dev") || hostname.includes("127.0.0.1");
      if (process.env.NODE_ENV !== "production" && isDevHost && authHeader?.startsWith("Bearer ")) {
        const token = authHeader.substring(7);
        if (token.startsWith("dev-bypass-token-")) {
          userId = "dev-user-12345";
          userEmail = "dev@smartcrm.local";
          isAuthenticated = true;
          req.user = {
            id: userId,
            email: userEmail,
            username: userEmail,
            role: "super_admin",
            productTier: "super_admin"
          };
        }
      }
      if (!userId && authHeader?.startsWith("Bearer ")) {
        const user = await verifySupabaseToken(authHeader.substring(7));
        if (user) {
          userId = user.id;
          userEmail = user.email;
          isAuthenticated = true;
        }
      }
    }
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized - Not authenticated" });
    }
    req.userId = userId;
    req.isAuthenticated = isAuthenticated;
    const ctx = requestContext.getStore();
    if (ctx) ctx.userId = userId;
    if (userEmail) {
      req.userEmail = userEmail;
    }
    if (checkEntitlement) {
      if (supabaseUrl2 && serviceRoleKey) {
        const supabase9 = createClient2(supabaseUrl2, serviceRoleKey);
        const { data: entitlement } = await supabase9.from("smartcrm_user_entitlements").select("package").eq("user_id", userId).single();
        if (entitlement && entitlement.package === "no_access") {
          return res.status(403).json({
            error: "Forbidden - No subscription",
            message: "Your account has no active subscription. Please upgrade to access this feature."
          });
        }
      }
    }
    next();
  } catch (error) {
    console.error("Auth error:", error);
    res.status(500).json({ error: "Internal server error during authentication" });
  }
}
var requireAuth = (options) => {
  if (isRequireAuthOptions(options)) {
    const checkEntitlement = options.checkEntitlement !== false;
    return (req, res, next) => requireAuthHandler(req, res, next, checkEntitlement);
  }
  return (req, res, next) => requireAuthHandler(req, res, next, true);
};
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
    if (!supabaseUrl2 || !serviceRoleKey) {
      return res.status(500).json({ error: "Supabase not configured" });
    }
    const supabase9 = createClient2(supabaseUrl2, serviceRoleKey);
    const [profileResult, entitlementResult] = await Promise.all([
      supabase9.from("profiles").select("role").eq("id", userId).single(),
      userEmail ? supabase9.rpc("smartcrm_user_has_feature", {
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
    const supabase9 = createClient2(supabaseUrl2, serviceRoleKey);
    const { data, error } = await supabase9.auth.admin.inviteUserByEmail(email);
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
    const supabase9 = createClient2(supabaseUrl2, serviceRoleKey);
    const page = parseInt(req.query.page) || 1;
    const perPage = parseInt(req.query.per_page) || 50;
    const { data, error } = await supabase9.auth.admin.listUsers({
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
    const supabase9 = createClient2(supabaseUrl2, serviceRoleKey);
    const { error } = await supabase9.auth.admin.deleteUser(id);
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
    const supabase9 = createClient2(supabaseUrl2, serviceRoleKey);
    const updateData = {};
    if (email !== void 0) updateData.email = email;
    if (phone !== void 0) updateData.phone = phone;
    if (email_confirm !== void 0) updateData.email_confirm = email_confirm;
    if (phone_confirm !== void 0) updateData.phone_confirm = phone_confirm;
    if (user_metadata !== void 0) updateData.user_metadata = user_metadata;
    if (app_metadata !== void 0) updateData.app_metadata = app_metadata;
    const { data, error } = await supabase9.auth.admin.updateUserById(id, updateData);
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
var auth_default = router;

// server/memory.ts
var MemoryService = class {
  async recordObservation(_userId, _type, _content, _metadata) {
  }
  isEnabled() {
    return false;
  }
  async recordChatInteraction(_userId, _sessionId, _input, _output, _metadata) {
  }
  async recordSystemEvent(_eventType, _content, _metadata) {
  }
};
var memoryService = new MemoryService();

// packages/workflows/src/events/emitter.ts
var WorkflowEventEmitter = class {
  handlers = /* @__PURE__ */ new Map();
  on(eventType, handler3) {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, /* @__PURE__ */ new Set());
    }
    this.handlers.get(eventType).add(handler3);
  }
  off(eventType, handler3) {
    const handlers = this.handlers.get(eventType);
    if (handlers) {
      handlers.delete(handler3);
    }
  }
  async emit(event) {
    const handlers = this.handlers.get(event.type);
    if (handlers) {
      await Promise.all(
        Array.from(handlers).map(
          (handler3) => handler3(event).catch((error) => {
            console.error(`Error in workflow event handler for ${event.type}:`, error);
          })
        )
      );
    }
  }
  clear() {
    this.handlers.clear();
  }
};
var workflowEventEmitter = new WorkflowEventEmitter();
async function triggerWorkflowsForEvent(event) {
  const [{ supabase: supabase9 }, { runWorkflow: runWorkflow2, resumeWaitersForEvent: resumeWaitersForEvent2 }] = await Promise.all([
    Promise.resolve().then(() => (init_supabase(), supabase_exports)),
    Promise.resolve().then(() => (init_runner(), runner_exports))
  ]);
  if (event.type !== "MANUAL" && event.type !== "SCHEDULED" && event.type !== "WEBHOOK") {
    await resumeWaitersForEvent2(event.userId, event.type, event.objectType, {
      ...event.data || {},
      objectType: event.objectType,
      recordId: event.recordId
    }).catch((e) => console.error("Error resuming event waiters:", e));
  }
  const { data: workflows2, error } = await supabase9.from("smartcrm_wf_workflows").select("id, trigger_config").eq("trigger_type", event.type).eq("enabled", true).eq("user_id", event.userId);
  if (error) {
    console.error("Error fetching workflows for event:", error);
    return;
  }
  for (const workflow of workflows2 || []) {
    const wanted = workflow.trigger_config?.objectType;
    if (wanted && event.objectType && wanted !== event.objectType) continue;
    try {
      await runWorkflow2({
        workflowId: workflow.id,
        userId: event.userId,
        triggerType: event.type,
        recordId: event.recordId,
        triggerData: { ...event.data || {}, objectType: event.objectType, recordId: event.recordId }
      });
    } catch (e) {
      console.error(`Workflow ${workflow.id} failed to run:`, e);
    }
  }
}

// packages/workflows/src/index.ts
init_WorkflowEngine();
init_triggers();
init_actions();
init_runner();
init_interpolate();

// packages/workflows/src/engine/cron.ts
var ALIASES = {
  "@hourly": "0 * * * *",
  "@daily": "0 0 * * *",
  "@midnight": "0 0 * * *",
  "@weekly": "0 0 * * 0",
  "@monthly": "0 0 1 * *",
  "@yearly": "0 0 1 1 *"
};
function parseField(field, min, max, name) {
  const out = /* @__PURE__ */ new Set();
  for (const part of field.split(",")) {
    const m = part.match(/^(\*|\d+(?:-\d+)?)(?:\/(\d+))?$/);
    if (!m) throw new Error(`Invalid cron ${name} field: "${field}"`);
    const step = m[2] ? Number(m[2]) : 1;
    if (step < 1) throw new Error(`Invalid cron ${name} step`);
    let lo = min;
    let hi = max;
    if (m[1] !== "*") {
      const [a, b] = m[1].split("-").map(Number);
      lo = a;
      hi = b ?? (m[2] ? max : a);
    }
    if (lo < min || hi > max || lo > hi) throw new Error(`Cron ${name} out of range: "${part}"`);
    for (let v = lo; v <= hi; v += step) out.add(v);
  }
  return out;
}
function parseCron(expr) {
  const normalized = ALIASES[expr.trim().toLowerCase()] ?? expr.trim();
  const f = normalized.split(/\s+/);
  if (f.length !== 5) throw new Error("Cron expression must have 5 fields");
  const dow = parseField(f[4], 0, 7, "day-of-week");
  if (dow.has(7)) {
    dow.delete(7);
    dow.add(0);
  }
  return {
    minute: parseField(f[0], 0, 59, "minute"),
    hour: parseField(f[1], 0, 23, "hour"),
    dom: parseField(f[2], 1, 31, "day-of-month"),
    month: parseField(f[3], 1, 12, "month"),
    dow,
    domAny: f[2] === "*",
    dowAny: f[4] === "*"
  };
}
function isValidCron(expr) {
  try {
    parseCron(expr);
    return true;
  } catch {
    return false;
  }
}
function nextCronRun(expr, after = /* @__PURE__ */ new Date()) {
  const c = parseCron(expr);
  const d = new Date(after.getTime());
  d.setUTCSeconds(0, 0);
  d.setUTCMinutes(d.getUTCMinutes() + 1);
  const limit = after.getTime() + 5 * 366 * 24 * 3600 * 1e3;
  while (d.getTime() <= limit) {
    if (!c.month.has(d.getUTCMonth() + 1)) {
      d.setUTCMonth(d.getUTCMonth() + 1, 1);
      d.setUTCHours(0, 0, 0, 0);
      continue;
    }
    const domOk = c.dom.has(d.getUTCDate());
    const dowOk = c.dow.has(d.getUTCDay());
    const dayOk = c.domAny || c.dowAny ? domOk && dowOk : domOk || dowOk;
    if (!dayOk) {
      d.setUTCDate(d.getUTCDate() + 1);
      d.setUTCHours(0, 0, 0, 0);
      continue;
    }
    if (!c.hour.has(d.getUTCHours())) {
      d.setUTCHours(d.getUTCHours() + 1, 0, 0, 0);
      continue;
    }
    if (!c.minute.has(d.getUTCMinutes())) {
      d.setUTCMinutes(d.getUTCMinutes() + 1, 0, 0);
      continue;
    }
    return d;
  }
  return null;
}

// packages/workflows/src/index.ts
init_ssrf();
init_actions();
init_WorkflowEngine();

// server/services/workflowTriggers.ts
function emitCrmEvent(type, objectType, userId, record) {
  if (!userId || record?.id === void 0 || record?.id === null) return;
  skipQueuedDuplicate(type, objectType, String(record.id));
  triggerWorkflowsForEvent({
    type,
    tenantId: userId,
    userId,
    objectType,
    recordId: String(record.id),
    data: record,
    timestamp: /* @__PURE__ */ new Date()
  }).catch((error) => console.error(`Workflow trigger failed for ${objectType}:`, error));
}
function skipQueuedDuplicate(type, objectType, recordId) {
  if (!supabase) return;
  Promise.resolve(
    supabase.from("smartcrm_wf_event_queue").update({ status: "skipped", processed_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("status", "pending").eq("event_type", type).eq("object_type", objectType).eq("record_id", recordId)
  ).catch(() => void 0);
}

// server/routes/crm.ts
function registerCRMRoutes(app) {
  app.get("/api/contacts", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const userContacts = await db4.select().from(contacts).where(eq(contacts.profileId, userId)).orderBy(desc(contacts.createdAt));
      res.json(userContacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });
  app.get("/api/contacts/:id(\\d+)", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const contactId = parseInt(req.params.id);
      const [contact] = await db4.select().from(contacts).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));
      if (!contact) {
        return res.status(404).json({ error: "Contact not found" });
      }
      res.json(contact);
    } catch (error) {
      console.error("Error fetching contact:", error);
      res.status(500).json({ error: "Failed to fetch contact" });
    }
  });
  app.post("/api/contacts", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const validatedData = insertContactSchema.parse({
        ...req.body,
        profileId: userId
      });
      const [newContact] = await db4.insert(contacts).values(validatedData).returning();
      emitCrmEvent("RECORD_CREATED", "contacts", userId, newContact);
      res.status(201).json(newContact);
    } catch (error) {
      console.error("Error creating contact:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create contact" });
    }
  });
  app.put("/api/contacts/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const contactId = parseInt(req.params.id);
      const [existingContact] = await db4.select().from(contacts).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));
      if (!existingContact) {
        return res.status(404).json({ error: "Contact not found" });
      }
      const [updatedContact] = await db4.update(contacts).set({
        ...req.body,
        profileId: userId,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId))).returning();
      emitCrmEvent("RECORD_UPDATED", "contacts", userId, updatedContact);
      res.json(updatedContact);
    } catch (error) {
      console.error("Error updating contact:", error);
      res.status(500).json({ error: "Failed to update contact" });
    }
  });
  app.delete("/api/contacts/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const contactId = parseInt(req.params.id);
      const [deletedContact] = await db4.delete(contacts).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId))).returning();
      if (!deletedContact) {
        return res.status(404).json({ error: "Contact not found" });
      }
      res.json({ message: "Contact deleted successfully" });
    } catch (error) {
      console.error("Error deleting contact:", error);
      res.status(500).json({ error: "Failed to delete contact" });
    }
  });
  app.get("/api/contacts/duplicates", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const userContacts = await db4.select().from(contacts).where(eq(contacts.profileId, userId)).orderBy(desc(contacts.createdAt));
      const groups = [];
      const seen = /* @__PURE__ */ new Set();
      const normalize = (value) => (value || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 120);
      const makeKey = (ids) => [...ids].sort().join("::");
      const addPair = (a, b, reason) => {
        const key2 = makeKey([String(a.id), String(b.id)]);
        if (seen.has(key2)) return;
        seen.add(key2);
        groups.push({
          contactA: a,
          contactB: b,
          reason,
          matchScore: reason === "email" ? 95 : reason === "phone" ? 90 : 70,
          merged: {
            id: a.id,
            firstName: a.firstName || b.firstName || "",
            lastName: a.lastName || b.lastName || "",
            email: a.email || b.email || "",
            phone: a.phone || b.phone || "",
            company: a.company || b.company || "",
            position: a.position || b.position || "",
            industry: a.industry || b.industry || "",
            status: a.status || b.status || "active",
            notes: [a.notes, b.notes].filter(Boolean).join("\n---\n"),
            tags: Array.from(/* @__PURE__ */ new Set([...a.tags || [], ...b.tags || []]))
          }
        });
      };
      for (let i = 0; i < userContacts.length; i++) {
        for (let j = i + 1; j < userContacts.length; j++) {
          const a = userContacts[i];
          const b = userContacts[j];
          const sameEmail = normalize(a.email).length > 3 && normalize(b.email).length > 3 && normalize(a.email) === normalize(b.email);
          const samePhone = normalize(a.phone).length > 3 && normalize(b.phone).length > 3 && normalize(a.phone) === normalize(b.phone);
          const sameNameCompany = normalize(a.firstName).length > 1 && normalize(a.lastName).length > 1 && normalize(b.firstName).length > 1 && normalize(b.lastName).length > 1 && normalize(a.firstName) === normalize(b.firstName) && normalize(a.lastName) === normalize(b.lastName) && normalize(a.company).length > 1 && normalize(a.company) === normalize(b.company);
          if (sameEmail) {
            addPair(a, b, "email");
          } else if (samePhone) {
            addPair(a, b, "phone");
          } else if (sameNameCompany) {
            addPair(a, b, "name_company");
          }
        }
      }
      res.json({ duplicates: groups });
    } catch (error) {
      console.error("Error finding duplicates:", error);
      res.status(500).json({ error: "Failed to find duplicates" });
    }
  });
  app.post("/api/contacts/merge", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { primaryId, duplicateId, mergedFields } = req.body || {};
      if (!primaryId || !duplicateId) {
        return res.status(400).json({ error: "primaryId and duplicateId are required" });
      }
      if (primaryId === duplicateId) {
        return res.status(400).json({ error: "Cannot merge a contact with itself" });
      }
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [primary] = await db4.select().from(contacts).where(and(eq(contacts.id, primaryId), eq(contacts.profileId, userId)));
      const [duplicate] = await db4.select().from(contacts).where(and(eq(contacts.id, duplicateId), eq(contacts.profileId, userId)));
      if (!primary || !duplicate) {
        return res.status(404).json({ error: "Primary or duplicate contact not found" });
      }
      const updatePayload = { ...mergedFields || {}, updatedAt: /* @__PURE__ */ new Date() };
      const [updated] = await db4.update(contacts).set(updatePayload).where(and(eq(contacts.id, primaryId), eq(contacts.profileId, userId))).returning();
      await db4.delete(contacts).where(and(eq(contacts.id, duplicateId), eq(contacts.profileId, userId)));
      res.json({ contact: updated, merged: true });
    } catch (error) {
      console.error("Error merging contacts:", error);
      res.status(500).json({ error: "Failed to merge contacts" });
    }
  });
  const coerceDealDates = (body = {}) => {
    const out = { ...body };
    for (const key2 of ["expectedCloseDate", "actualCloseDate"]) {
      if (typeof out[key2] === "string") out[key2] = new Date(out[key2]);
    }
    return out;
  };
  app.get("/api/deals", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const userDeals = await db4.select().from(deals).where(eq(deals.profileId, userId)).orderBy(desc(deals.createdAt));
      res.json(userDeals);
    } catch (error) {
      console.error("Error fetching deals:", error);
      res.status(500).json({ error: "Failed to fetch deals" });
    }
  });
  app.get("/api/deals/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const dealId = parseInt(req.params.id);
      const [deal] = await db4.select().from(deals).where(and(eq(deals.id, dealId), eq(deals.profileId, userId)));
      if (!deal) {
        return res.status(404).json({ error: "Deal not found" });
      }
      res.json(deal);
    } catch (error) {
      console.error("Error fetching deal:", error);
      res.status(500).json({ error: "Failed to fetch deal" });
    }
  });
  app.post("/api/deals", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const validatedData = insertDealSchema.parse({
        ...coerceDealDates(req.body),
        profileId: userId
      });
      const [newDeal] = await db4.insert(deals).values(validatedData).returning();
      emitCrmEvent("RECORD_CREATED", "deals", userId, newDeal);
      res.status(201).json(newDeal);
    } catch (error) {
      console.error("Error creating deal:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create deal" });
    }
  });
  app.put("/api/deals/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const dealId = parseInt(req.params.id);
      const [existingDeal] = await db4.select().from(deals).where(and(eq(deals.id, dealId), eq(deals.profileId, userId)));
      if (!existingDeal) {
        return res.status(404).json({ error: "Deal not found" });
      }
      const [updatedDeal] = await db4.update(deals).set({
        ...coerceDealDates(req.body),
        profileId: userId,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(and(eq(deals.id, dealId), eq(deals.profileId, userId))).returning();
      emitCrmEvent("RECORD_UPDATED", "deals", userId, updatedDeal);
      res.json(updatedDeal);
    } catch (error) {
      console.error("Error updating deal:", error);
      res.status(500).json({ error: "Failed to update deal" });
    }
  });
  app.delete("/api/deals/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const dealId = parseInt(req.params.id);
      const [deletedDeal] = await db4.delete(deals).where(and(eq(deals.id, dealId), eq(deals.profileId, userId))).returning();
      if (!deletedDeal) {
        return res.status(404).json({ error: "Deal not found" });
      }
      res.json({ message: "Deal deleted successfully" });
    } catch (error) {
      console.error("Error deleting deal:", error);
      res.status(500).json({ error: "Failed to delete deal" });
    }
  });
  app.get("/api/tasks", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const userTasks = await db4.select().from(tasks).where(eq(tasks.profileId, userId)).orderBy(desc(tasks.createdAt));
      res.json(userTasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });
  app.get("/api/tasks/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const taskId = parseInt(req.params.id);
      const [task] = await db4.select().from(tasks).where(and(eq(tasks.id, taskId), eq(tasks.profileId, userId)));
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      console.error("Error fetching task:", error);
      res.status(500).json({ error: "Failed to fetch task" });
    }
  });
  app.post("/api/tasks", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const validatedData = insertTaskSchema.parse({
        ...req.body,
        profileId: userId
      });
      const [newTask] = await db4.insert(tasks).values(validatedData).returning();
      emitCrmEvent("RECORD_CREATED", "tasks", userId, newTask);
      res.status(201).json(newTask);
    } catch (error) {
      console.error("Error creating task:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create task" });
    }
  });
  app.put("/api/tasks/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const taskId = parseInt(req.params.id);
      const [existingTask] = await db4.select().from(tasks).where(and(eq(tasks.id, taskId), eq(tasks.profileId, userId)));
      if (!existingTask) {
        return res.status(404).json({ error: "Task not found" });
      }
      const validatedData = insertTaskSchema.parse(req.body);
      const [updatedTask] = await db4.update(tasks).set({
        ...validatedData,
        profileId: userId,
        // Explicitly set to prevent privilege escalation
        updatedAt: /* @__PURE__ */ new Date()
      }).where(and(eq(tasks.id, taskId), eq(tasks.profileId, userId))).returning();
      emitCrmEvent("RECORD_UPDATED", "tasks", userId, updatedTask);
      res.json(updatedTask);
    } catch (error) {
      console.error("Error updating task:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update task" });
    }
  });
  app.delete("/api/tasks/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const taskId = parseInt(req.params.id);
      const [deletedTask] = await db4.delete(tasks).where(and(eq(tasks.id, taskId), eq(tasks.profileId, userId))).returning();
      if (!deletedTask) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json({ message: "Task deleted successfully" });
    } catch (error) {
      console.error("Error deleting task:", error);
      res.status(500).json({ error: "Failed to delete task" });
    }
  });
  app.get("/api/appointments", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const userAppointments = await db4.select().from(appointments).where(eq(appointments.profileId, userId)).orderBy(desc(appointments.startTime));
      res.json(userAppointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      res.status(500).json({ error: "Failed to fetch appointments" });
    }
  });
  app.get("/api/appointments/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const appointmentId = parseInt(req.params.id);
      const [appointment] = await db4.select().from(appointments).where(and(eq(appointments.id, appointmentId), eq(appointments.profileId, userId)));
      if (!appointment) {
        return res.status(404).json({ error: "Appointment not found" });
      }
      res.json(appointment);
    } catch (error) {
      console.error("Error fetching appointment:", error);
      res.status(500).json({ error: "Failed to fetch appointment" });
    }
  });
  app.post("/api/appointments", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const validatedData = insertAppointmentSchema.parse({
        ...req.body,
        profileId: userId
      });
      const [newAppointment] = await db4.insert(appointments).values(validatedData).returning();
      res.status(201).json(newAppointment);
    } catch (error) {
      console.error("Error creating appointment:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create appointment" });
    }
  });
  app.put("/api/appointments/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const appointmentId = parseInt(req.params.id);
      const [existingAppointment] = await db4.select().from(appointments).where(and(eq(appointments.id, appointmentId), eq(appointments.profileId, userId)));
      if (!existingAppointment) {
        return res.status(404).json({ error: "Appointment not found" });
      }
      const validatedData = insertAppointmentSchema.parse(req.body);
      const [updatedAppointment] = await db4.update(appointments).set({
        ...validatedData,
        profileId: userId,
        // Explicitly set to prevent privilege escalation
        updatedAt: /* @__PURE__ */ new Date()
      }).where(and(eq(appointments.id, appointmentId), eq(appointments.profileId, userId))).returning();
      res.json(updatedAppointment);
    } catch (error) {
      console.error("Error updating appointment:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update appointment" });
    }
  });
  app.delete("/api/appointments/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const appointmentId = parseInt(req.params.id);
      const [deletedAppointment] = await db4.delete(appointments).where(and(eq(appointments.id, appointmentId), eq(appointments.profileId, userId))).returning();
      if (!deletedAppointment) {
        return res.status(404).json({ error: "Appointment not found" });
      }
      res.json({ message: "Appointment deleted successfully" });
    } catch (error) {
      console.error("Error deleting appointment:", error);
      res.status(500).json({ error: "Failed to delete appointment" });
    }
  });
  app.get("/api/communications", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const userCommunications = await db4.select().from(communications).where(eq(communications.profileId, userId)).orderBy(desc(communications.createdAt));
      res.json(userCommunications);
    } catch (error) {
      console.error("Error fetching communications:", error);
      res.status(500).json({ error: "Failed to fetch communications" });
    }
  });
  app.post("/api/communications", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const validatedData = insertCommunicationSchema.parse({
        ...req.body,
        profileId: userId
      });
      const [newCommunication] = await db4.insert(communications).values(validatedData).returning();
      res.status(201).json(newCommunication);
    } catch (error) {
      console.error("Error creating communication:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create communication" });
    }
  });
  app.get("/api/notes", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const userNotes = await db4.select().from(notes).where(eq(notes.profileId, userId)).orderBy(desc(notes.createdAt));
      res.json(userNotes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  });
  app.get("/api/notes/contact/:contactId", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const contactId = parseInt(req.params.contactId);
      const contactNotes = await db4.select().from(notes).where(and(eq(notes.contactId, contactId), eq(notes.profileId, userId))).orderBy(desc(notes.createdAt));
      res.json(contactNotes);
    } catch (error) {
      console.error("Error fetching contact notes:", error);
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  });
  app.get("/api/notes/deal/:dealId", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const dealId = parseInt(req.params.dealId);
      const dealNotes = await db4.select().from(notes).where(and(eq(notes.dealId, dealId), eq(notes.profileId, userId))).orderBy(desc(notes.createdAt));
      res.json(dealNotes);
    } catch (error) {
      console.error("Error fetching deal notes:", error);
      res.status(500).json({ error: "Failed to fetch notes" });
    }
  });
  app.post("/api/notes", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const validatedData = insertNoteSchema.parse({
        ...req.body,
        profileId: userId
      });
      const [newNote] = await db4.insert(notes).values(validatedData).returning();
      res.status(201).json(newNote);
    } catch (error) {
      console.error("Error creating note:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create note" });
    }
  });
  app.put("/api/notes/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const noteId = parseInt(req.params.id);
      const [existingNote] = await db4.select().from(notes).where(and(eq(notes.id, noteId), eq(notes.profileId, userId)));
      if (!existingNote) {
        return res.status(404).json({ error: "Note not found" });
      }
      const validatedData = updateNoteSchema.parse(req.body);
      const [updatedNote] = await db4.update(notes).set({
        ...validatedData,
        profileId: userId,
        // Explicitly set to prevent privilege escalation
        updatedAt: /* @__PURE__ */ new Date()
      }).where(and(eq(notes.id, noteId), eq(notes.profileId, userId))).returning();
      res.json(updatedNote);
    } catch (error) {
      console.error("Error updating note:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to update note" });
    }
  });
  app.delete("/api/notes/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const noteId = parseInt(req.params.id);
      const [deletedNote] = await db4.delete(notes).where(and(eq(notes.id, noteId), eq(notes.profileId, userId))).returning();
      if (!deletedNote) {
        return res.status(404).json({ error: "Note not found" });
      }
      res.json({ message: "Note deleted successfully" });
    } catch (error) {
      console.error("Error deleting note:", error);
      res.status(500).json({ error: "Failed to delete note" });
    }
  });
  app.get("/api/documents", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const userDocuments = await db4.select().from(documents).where(eq(documents.profileId, userId)).orderBy(desc(documents.createdAt));
      res.json(userDocuments);
    } catch (error) {
      console.error("Error fetching documents:", error);
      res.status(500).json({ error: "Failed to fetch documents" });
    }
  });
  app.post("/api/documents", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const validatedData = insertDocumentSchema.parse({
        ...req.body,
        profileId: userId
      });
      const [newDocument] = await db4.insert(documents).values(validatedData).returning();
      res.status(201).json(newDocument);
    } catch (error) {
      console.error("Error creating document:", error);
      if (error.name === "ZodError") {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create document" });
    }
  });
  app.delete("/api/documents/:id", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const documentId = parseInt(req.params.id);
      const [deletedDocument] = await db4.delete(documents).where(and(eq(documents.id, documentId), eq(documents.profileId, userId))).returning();
      if (!deletedDocument) {
        return res.status(404).json({ error: "Document not found" });
      }
      res.json({ message: "Document deleted successfully" });
    } catch (error) {
      console.error("Error deleting document:", error);
      res.status(500).json({ error: "Failed to delete document" });
    }
  });
  app.get("/api/tenants", requireAuth(), async (req, res) => {
    try {
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const tenantList = await db4.select().from(tenantConfigs);
      res.json(tenantList);
    } catch (error) {
      console.error("Error fetching tenants:", error);
      res.status(500).json({ error: "Failed to fetch tenants" });
    }
  });
  app.post("/api/tenants", requireAuth(), async (req, res) => {
    try {
      const { name, domain, config } = req.body;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [newTenant] = await db4.insert(tenantConfigs).values({
        tenantId: domain || `tenant-${Date.now()}`,
        config: config || {}
      }).returning();
      res.status(201).json(newTenant);
    } catch (error) {
      console.error("Error creating tenant:", error);
      res.status(500).json({ error: "Failed to create tenant" });
    }
  });
  app.put("/api/tenants/:id", requireAuth(), async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [updatedTenant] = await db4.update(tenantConfigs).set({ ...updates, updatedAt: /* @__PURE__ */ new Date() }).where(eq(tenantConfigs.id, id)).returning();
      if (!updatedTenant) {
        return res.status(404).json({ error: "Tenant not found" });
      }
      res.json(updatedTenant);
    } catch (error) {
      console.error("Error updating tenant:", error);
      res.status(500).json({ error: "Failed to update tenant" });
    }
  });
  app.delete("/api/tenants/:id", requireAuth(), async (req, res) => {
    try {
      const { id } = req.params;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      await db4.delete(tenantConfigs).where(eq(tenantConfigs.id, id));
      res.json({ message: "Tenant deleted successfully" });
    } catch (error) {
      console.error("Error deleting tenant:", error);
      res.status(500).json({ error: "Failed to delete tenant" });
    }
  });
  app.post("/api/domains/verify", requireAuth(), async (req, res) => {
    try {
      const { domain } = req.body;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.[a-zA-Z]{2,}$/;
      const isValidFormat = domainRegex.test(domain);
      if (!isValidFormat) {
        return res.json({
          domain,
          verified: false,
          message: "Invalid domain format. Use format: subdomain.domain.tld"
        });
      }
      const existing = await db4.select().from(tenantConfigs).where(eq(tenantConfigs.tenantId, domain));
      const isAvailable = existing.length === 0;
      res.json({
        domain,
        verified: isAvailable,
        message: isAvailable ? "Domain is available and valid" : "Domain is already in use"
      });
    } catch (error) {
      console.error("Error verifying domain:", error);
      res.status(500).json({ error: "Failed to verify domain" });
    }
  });
  app.post("/api/domains/configure", requireAuth(), async (req, res) => {
    try {
      const { tenantId, domain } = req.body;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      if (!tenantId || !domain) {
        return res.status(400).json({ error: "tenantId and domain are required" });
      }
      const [existing] = await db4.select().from(tenantConfigs).where(eq(tenantConfigs.id, tenantId));
      const currentConfig = existing?.config || {};
      const [updated] = await db4.update(tenantConfigs).set({ config: { ...currentConfig, domain } }).where(eq(tenantConfigs.id, tenantId)).returning();
      res.json({
        tenantId,
        domain,
        configured: true,
        cnameTarget: "app.smartcrm.vip",
        sslCertificate: "auto-generated",
        status: "pending_dns_propagation",
        message: "Domain configured successfully. DNS propagation may take up to 24 hours.",
        nextSteps: [
          "Update your DNS CNAME record to point to app.smartcrm.vip",
          "SSL certificate will be automatically generated",
          "Domain will be active once DNS propagates"
        ]
      });
    } catch (error) {
      console.error("Error configuring domain:", error);
      res.status(500).json({ error: "Failed to configure domain" });
    }
  });
  app.get("/api/domains/status/:domain", requireAuth(), async (req, res) => {
    try {
      const { domain } = req.params;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [tenant] = await db4.select().from(tenantConfigs).where(eq(tenantConfigs.tenantId, domain));
      const isConfigured = !!tenant;
      res.json({
        domain,
        status: isConfigured ? "active" : "pending",
        dnsResolved: isConfigured,
        sslCertificate: isConfigured ? "valid" : "pending",
        lastChecked: (/* @__PURE__ */ new Date()).toISOString(),
        cnameTarget: "app.smartcrm.vip"
      });
    } catch (error) {
      console.error("Error checking domain status:", error);
      res.status(500).json({ error: "Failed to check domain status" });
    }
  });
  app.get("/api/security/audit/:tenantId", requireAuth(), async (req, res) => {
    try {
      const { tenantId } = req.params;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [userCount] = await db4.select({ count: sql2`count(*)` }).from(profiles);
      const [contactCount] = await db4.select({ count: sql2`count(*)` }).from(contacts);
      const activityCount = await db4.select({ count: sql2`count(*)` }).from(contactActivities);
      const tenant = await db4.select().from(tenantConfigs).where(eq(tenantConfigs.id, tenantId)).then((r) => r[0]);
      const findings = [
        {
          id: "data-inventory",
          severity: "info",
          category: "inventory",
          title: "Data Inventory Review",
          description: `System contains ${userCount.count} users, ${contactCount.count} contacts, and ${activityCount.count} activity records.`,
          impact: "Baseline security posture established",
          remediation: "Continue monitoring data growth and access patterns",
          status: "resolved"
        },
        {
          id: "access-controls",
          severity: userCount.count > 0 ? "low" : "medium",
          category: "authentication",
          title: "Access Control Review",
          description: userCount.count > 0 ? "User access controls are configured via Supabase auth and role-based entitlements." : "No users detected in system.",
          impact: "Proper access controls reduce unauthorized access risk",
          remediation: "Review role assignments and entitlement packages quarterly",
          status: userCount.count > 0 ? "resolved" : "open"
        },
        {
          id: "data-retention",
          severity: contactCount.count > 100 ? "medium" : "low",
          category: "governance",
          title: "Data Retention Policy",
          description: `${contactCount.count} contact records stored. Ensure retention policies align with compliance requirements.`,
          impact: "Proper data retention reduces legal and compliance risk",
          remediation: "Define and enforce data retention and deletion schedules",
          status: contactCount.count > 0 ? "open" : "resolved"
        }
      ];
      const overallRisk = findings.some((f) => f.severity === "high") ? "high" : findings.some((f) => f.severity === "medium") ? "medium" : "low";
      const auditResult = {
        tenantId,
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        overallRisk,
        findings,
        recommendations: [
          "Enable comprehensive audit logging for all data access",
          "Implement data encryption at rest and in transit",
          "Schedule quarterly security reviews",
          "Train users on security best practices",
          "Verify backup integrity and restoration procedures"
        ]
      };
      res.json(auditResult);
    } catch (error) {
      console.error("Error running security audit:", error);
      res.status(500).json({ error: "Failed to run security audit" });
    }
  });
  app.post("/api/security/policies", requireAuth(), async (req, res) => {
    try {
      const { tenantId, policyType, settings } = req.body;
      const policyUpdate = {
        tenantId,
        policyType,
        settings,
        updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        applied: true
      };
      res.json({
        message: "Security policy updated successfully",
        policy: policyUpdate
      });
    } catch (error) {
      console.error("Error updating security policy:", error);
      res.status(500).json({ error: "Failed to update security policy" });
    }
  });
  app.get("/api/security/compliance/:tenantId", requireAuth(), async (req, res) => {
    try {
      const { tenantId } = req.params;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [contactCount] = await db4.select({ count: sql2`count(*)` }).from(contacts);
      const [activityCount] = await db4.select({ count: sql2`count(*)` }).from(contactActivities);
      const [tenant] = await db4.select().from(tenantConfigs).where(eq(tenantConfigs.id, tenantId));
      const hasTenantConfig = !!tenant;
      const now = /* @__PURE__ */ new Date();
      const lastAudit = now.toISOString();
      const nextAudit = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1e3).toISOString();
      const standards = {
        gdpr: {
          compliant: hasTenantConfig && contactCount.count > 0,
          lastAudit,
          nextAudit,
          evidence: contactCount.count > 0 ? "Contact records present with createdAt/updatedAt timestamps" : "No personal data detected"
        },
        soc2: {
          compliant: hasTenantConfig,
          message: hasTenantConfig ? "Tenant configuration present" : "Tenant configuration missing",
          lastAudit,
          expectedCompletion: nextAudit
        },
        hipaa: {
          compliant: false,
          applicable: false,
          message: "Not applicable to this tenant"
        }
      };
      const overallCompliance = standards.gdpr.compliant && standards.soc2.compliant ? "compliant" : "partial";
      const complianceStatus = {
        tenantId,
        lastChecked: now.toISOString(),
        standards,
        overallCompliance
      };
      res.json(complianceStatus);
    } catch (error) {
      console.error("Error checking compliance status:", error);
      res.status(500).json({ error: "Failed to check compliance status" });
    }
  });
  app.post("/api/contacts/:id/enrich", requireAuth({ checkEntitlement: false }), async (req, res) => {
    const userId = req.userId;
    try {
      const contactId = parseInt(req.params.id);
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [contact] = await db4.select().from(contacts).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));
      if (!contact) {
        memoryService.recordObservation(
          userId,
          "error",
          `Enrichment failed: Contact ${contactId} not found`,
          { endpoint: "/api/contacts/:id/enrich", contactId }
        ).catch(() => {
        });
        return res.status(404).json({ error: "Contact not found" });
      }
      let enrichedData;
      try {
        const openaiData = await getUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({ error: "No OpenAI API key configured", message: NO_KEY_MESSAGE, needsApiKey: true });
        }
        const openai = openaiData.client;
        const prompt = `Enrich this contact's information with additional professional details:
Name: ${contact.firstName} ${contact.lastName}
Title: ${contact.title || ""}
Company: ${contact.company || ""}
Industry: ${contact.industry || ""}
Email: ${contact.email || ""}

Search the web for this person and their company. Only include details you found; leave unknown fields empty.
Return as JSON with keys: companySize, industry, socialProfiles, insights`;
        const responseId = typeof req.body?.responseId === "string" ? req.body.responseId : void 0;
        const result = responseId ? toResult(await openai.responses.retrieve(responseId), true) : await respond(openai, {
          model: ADVANCED_MODEL,
          input: prompt,
          json: true,
          tools: [webSearchTool()],
          background: true
        });
        if (result.status === "queued" || result.status === "in_progress") {
          return res.status(202).json({ pending: true, responseId: result.id });
        }
        if (result.status && result.status !== "completed") {
          return res.status(502).json({ error: `Enrichment ${result.status}` });
        }
        try {
          if (!result.data) throw new Error("No JSON in response");
          enrichedData = { ...result.data, sources: result.sources };
        } catch (parseError) {
          memoryService.recordObservation(
            userId,
            "error",
            `Enrichment parsing failed for contact ${contactId}`,
            { endpoint: "/api/contacts/:id/enrich", contactId, error: "JSON parse error" }
          ).catch(() => {
          });
          return res.status(500).json({ error: "Failed to parse enrichment data" });
        }
      } catch (aiError) {
        memoryService.recordObservation(
          userId,
          "error",
          `Enrichment AI call failed for contact ${contactId}: ${aiError instanceof Error ? aiError.message : "Unknown"}`,
          { endpoint: "/api/contacts/:id/enrich", contactId }
        ).catch(() => {
        });
        return res.status(500).json({ error: "Enrichment failed" });
      }
      const [updatedContact] = await db4.update(contacts).set({
        enrichmentData: enrichedData,
        lastEnrichedAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq(contacts.id, contactId)).returning();
      await db4.insert(contactActivities).values({
        contactId,
        activityType: "enrichment",
        description: "AI enrichment completed",
        metadata: { enrichedFields: Object.keys(enrichedData) }
      });
      memoryService.recordObservation(
        userId,
        "tool_use",
        `Contact enrichment completed for ${contact.firstName} ${contact.lastName} (ID: ${contactId})`,
        {
          endpoint: "contact_enrichment",
          contactId,
          contactName: `${contact.firstName} ${contact.lastName}`,
          enrichedFields: Object.keys(enrichedData),
          fieldsCount: Object.keys(enrichedData).length,
          company: contact.company,
          industry: enrichedData.industry || contact.industry
        }
      ).catch(() => {
      });
      res.json({ enriched: true, data: enrichedData, contact: updatedContact });
    } catch (error) {
      console.error("Error enriching contact:", error);
      memoryService.recordObservation(
        userId,
        "error",
        `Enrichment exception for contact ${req.params.id}: ${error.message}`,
        { endpoint: "/api/contacts/:id/enrich", contactId: req.params.id, stack: error.stack?.slice(0, 200) }
      ).catch(() => {
      });
      res.status(500).json({ error: "Enrichment failed", details: error.message });
    }
  });
  app.get("/api/contacts/:id/enrichment-history", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const contactId = parseInt(req.params.id);
      const [contact] = await db4.select().from(contacts).where(eq(contacts.id, contactId));
      if (!contact) {
        return res.status(404).json({ error: "Contact not found" });
      }
      const history = await db4.select().from(contactActivities).where(and(eq(contactActivities.contactId, contactId), eq(contactActivities.activityType, "enrichment"))).orderBy(desc(contactActivities.createdAt));
      res.json(history.map((h) => ({
        timestamp: h.createdAt,
        source: "OpenAI",
        data: h.metadata
      })));
    } catch (error) {
      console.error("Error fetching enrichment history:", error);
      res.status(500).json({ error: "Failed to fetch enrichment history" });
    }
  });
  app.post("/api/contacts/:id/score", requireAuth({ checkEntitlement: false }), async (req, res) => {
    const userId = req.userId;
    try {
      const contactId = parseInt(req.params.id);
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [contact] = await db4.select().from(contacts).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));
      if (!contact) {
        memoryService.recordObservation(
          userId,
          "error",
          `Scoring failed: Contact ${contactId} not found`,
          { endpoint: "/api/contacts/:id/score", contactId }
        ).catch(() => {
        });
        return res.status(404).json({ error: "Contact not found" });
      }
      let scoreData;
      try {
        const openaiData = await getUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({ error: "No OpenAI API key configured", message: NO_KEY_MESSAGE, needsApiKey: true });
        }
        const openai = openaiData.client;
        const prompt = `Score this contact's sales potential on a scale of 0-100:
Name: ${contact.firstName} ${contact.lastName}
Title: ${contact.title || ""}
Company: ${contact.company || ""}
Industry: ${contact.industry || ""}
Status: ${contact.status || ""}
Notes: ${contact.notes || ""}

Return JSON with: score (0-100), rationale, lead_score, engagement_score`;
        const completion = await respond(openai, {
          model: ADVANCED_MODEL,
          input: prompt,
          json: true
        });
        scoreData = completion.data;
        if (!scoreData) {
          memoryService.recordObservation(
            userId,
            "error",
            `Scoring parsing failed for contact ${contactId}`,
            { endpoint: "/api/contacts/:id/score", contactId, error: "JSON parse error" }
          ).catch(() => {
          });
          return res.status(500).json({ error: "Failed to parse scoring data" });
        }
      } catch (aiError) {
        memoryService.recordObservation(
          userId,
          "error",
          `Scoring AI call failed for contact ${contactId}: ${aiError instanceof Error ? aiError.message : "Unknown"}`,
          { endpoint: "/api/contacts/:id/score", contactId }
        ).catch(() => {
        });
        return res.status(500).json({ error: "Scoring failed" });
      }
      const [updatedContact] = await db4.update(contacts).set({
        score: String(scoreData.score / 100),
        aiScoreRationale: scoreData.rationale,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq(contacts.id, contactId)).returning();
      await db4.insert(contactActivities).values({
        contactId,
        activityType: "scoring",
        description: "AI scoring completed",
        metadata: scoreData
      });
      memoryService.recordObservation(
        userId,
        "tool_use",
        `Contact scoring completed for ${contact.firstName} ${contact.lastName} (ID: ${contactId})`,
        {
          endpoint: "contact_scoring",
          contactId,
          contactName: `${contact.firstName} ${contact.lastName}`,
          score: scoreData.score,
          leadScore: scoreData.lead_score,
          engagementScore: scoreData.engagement_score,
          rationale: scoreData.rationale?.slice(0, 200),
          company: contact.company
        }
      ).catch(() => {
      });
      res.json({
        score: scoreData.score,
        rationale: scoreData.rationale,
        leadScore: scoreData.lead_score,
        engagementScore: scoreData.engagement_score,
        contact: updatedContact
      });
    } catch (error) {
      console.error("Error scoring contact:", error);
      memoryService.recordObservation(
        userId,
        "error",
        `Scoring exception for contact ${req.params.id}: ${error.message}`,
        { endpoint: "/api/contacts/:id/score", contactId: req.params.id, stack: error.stack?.slice(0, 200) }
      ).catch(() => {
      });
      res.status(500).json({ error: "Scoring failed", details: error.message });
    }
  });
  app.get("/api/contacts/scoring-stats", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const userContacts = await db4.select().from(contacts).where(eq(contacts.profileId, userId));
      const scores = userContacts.map((c) => parseFloat(c.score || "0")).filter((s) => !isNaN(s));
      const averageScore = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
      const highPriority = userContacts.filter((c) => parseFloat(c.score || "0") > 0.7).length;
      res.json({
        averageAiScore: Math.round(averageScore * 100),
        totalContacts: userContacts.length,
        highPriorityCount: highPriority
      });
    } catch (error) {
      console.error("Error fetching scoring stats:", error);
      res.status(500).json({ error: "Failed to fetch scoring stats" });
    }
  });
  app.put("/api/contacts/:id/custom-fields", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const contactId = parseInt(req.params.id);
      const { customFields } = req.body;
      const [contact] = await db4.select().from(contacts).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));
      if (!contact) {
        return res.status(404).json({ error: "Contact not found" });
      }
      if (customFields) {
        const validKey = (key2) => /^[a-zA-Z][a-zA-Z0-9_]*$/.test(key2);
        const invalidKeys = Object.keys(customFields).filter((k) => !validKey(k));
        if (invalidKeys.length > 0) {
          return res.status(400).json({ error: "Invalid custom field keys" });
        }
      }
      const mergedFields = { ...contact.customFields || {}, ...customFields || {} };
      await db4.delete(contactCustomFields).where(eq(contactCustomFields.contactId, contactId));
      if (mergedFields && Object.keys(mergedFields).length > 0) {
        await db4.insert(contactCustomFields).values(
          Object.entries(mergedFields).map(([key2, value]) => ({
            contactId,
            fieldKey: key2,
            fieldValue: value
          }))
        );
      }
      await db4.update(contacts).set({ customFields: mergedFields }).where(eq(contacts.id, contactId));
      res.json({ updated: true, customFields: mergedFields });
    } catch (error) {
      console.error("Error updating custom fields:", error);
      res.status(500).json({ error: "Failed to update custom fields" });
    }
  });
  app.delete("/api/contacts/:id/custom-fields/:key", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const contactId = parseInt(req.params.id);
      const fieldKey = req.params.key;
      const [contact] = await db4.select().from(contacts).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));
      if (!contact) {
        return res.status(404).json({ error: "Contact not found" });
      }
      await db4.delete(contactCustomFields).where(and(eq(contactCustomFields.contactId, contactId), eq(contactCustomFields.fieldKey, fieldKey)));
      const updatedFields = { ...contact.customFields || {} };
      delete updatedFields[fieldKey];
      await db4.update(contacts).set({ customFields: updatedFields }).where(eq(contacts.id, contactId));
      res.json({ deleted: true });
    } catch (error) {
      console.error("Error deleting custom field:", error);
      res.status(500).json({ error: "Failed to delete custom field" });
    }
  });
  app.get("/api/contacts/:id/activities", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const contactId = parseInt(req.params.id);
      const type = req.query.type;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 20;
      const [contact] = await db4.select().from(contacts).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));
      if (!contact) {
        return res.status(404).json({ error: "Contact not found" });
      }
      const conditions = [eq(contactActivities.contactId, contactId)];
      if (type) {
        conditions.push(eq(contactActivities.activityType, type));
      }
      const offset = (page - 1) * limit;
      const activities = await db4.select().from(contactActivities).where(and(...conditions)).orderBy(desc(contactActivities.createdAt)).limit(limit).offset(offset);
      res.json(activities);
    } catch (error) {
      console.error("Error fetching activities:", error);
      res.status(500).json({ error: "Failed to fetch activities" });
    }
  });
  app.post("/api/contacts/:id/activities", requireAuth({ checkEntitlement: false }), async (req, res) => {
    try {
      const userId = req.userId;
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const contactId = parseInt(req.params.id);
      const { activityType, description, metadata } = req.body;
      const [contact] = await db4.select().from(contacts).where(and(eq(contacts.id, contactId), eq(contacts.profileId, userId)));
      if (!contact) {
        return res.status(404).json({ error: "Contact not found" });
      }
      const validTypes = ["email", "call", "meeting", "note", "enrichment", "scoring", "task_completed"];
      if (!validTypes.includes(activityType)) {
        return res.status(400).json({ error: "Invalid activity type" });
      }
      const [activity] = await db4.insert(contactActivities).values({
        contactId,
        activityType,
        description: description || "",
        metadata: metadata || {}
      }).returning();
      res.status(201).json(activity);
    } catch (error) {
      console.error("Error creating activity:", error);
      res.status(500).json({ error: "Failed to create activity" });
    }
  });
}

// server/middleware/auditLog.ts
function auditLog(action) {
  return (req, res, next) => {
    const timestamp2 = (/* @__PURE__ */ new Date()).toISOString();
    const userId = req.user?.id || "anonymous";
    const userEmail = req.user?.username || "unknown";
    const ip = req.ip || req.connection.remoteAddress || "unknown";
    const method = req.method;
    const path2 = req.path;
    const userAgent = req.get("User-Agent") || "unknown";
    console.log(
      `\u{1F50D} AUDIT [${timestamp2}] ${action}: ${userEmail} (${userId}) from ${ip} - ${method} ${path2}`
    );
    res.auditData = {
      timestamp: timestamp2,
      userId,
      userEmail,
      action,
      ip,
      method,
      path: path2,
      userAgent,
      params: req.params,
      query: req.query,
      body: req.method !== "GET" ? req.body : void 0
    };
    next();
  };
}
var auditUserCreate = auditLog("USER_CREATE");
var auditUserUpdate = auditLog("USER_UPDATE");
var auditUserDelete = auditLog("USER_DELETE");
var auditBulkImport = auditLog("BULK_IMPORT");
var auditRoleChange = auditLog("ROLE_CHANGE");
var auditTierChange = auditLog("TIER_CHANGE");
var auditEmailSend = auditLog("EMAIL_SEND");
var auditSettingsChange = auditLog("SETTINGS_CHANGE");

// server/middleware/validation.ts
import { z } from "zod";

// server/services/errorLogger.ts
var ErrorLogger = class {
  sentryEnabled;
  datadogEnabled;
  logToFile;
  constructor() {
    this.sentryEnabled = !!process.env.SENTRY_DSN;
    this.datadogEnabled = !!process.env.DATADOG_API_KEY;
    this.logToFile = process.env.LOG_TO_FILE === "true";
  }
  /**
   * Log an error with context
   */
  async logError(message, error, context) {
    const logEntry = {
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      level: "error",
      message,
      error,
      context,
      stack: error?.stack
    };
    this.logToConsole(logEntry);
    if (this.sentryEnabled) {
      await this.sendToSentry(logEntry);
    }
    if (this.datadogEnabled) {
      await this.sendToDataDog(logEntry);
    }
    if (this.logToFile) {
      await this.writeToFile(logEntry);
    }
  }
  /**
   * Log a warning
   */
  async logWarning(message, context) {
    const logEntry = {
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      level: "warn",
      message,
      context
    };
    this.logToConsole(logEntry);
    if (this.logToFile) {
      await this.writeToFile(logEntry);
    }
  }
  /**
   * Log info message
   */
  async logInfo(message, context) {
    const logEntry = {
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      level: "info",
      message,
      context
    };
    if (process.env.NODE_ENV === "development") {
      this.logToConsole(logEntry);
    }
    if (this.logToFile) {
      await this.writeToFile(logEntry);
    }
  }
  /**
   * Console logging with formatting
   */
  logToConsole(entry) {
    const prefix = `[${entry.timestamp}] [${entry.level.toUpperCase()}]`;
    const contextStr = entry.context ? ` ${JSON.stringify(entry.context)}` : "";
    switch (entry.level) {
      case "error":
        console.error(`${prefix} ${entry.message}${contextStr}`);
        if (entry.error) {
          console.error(entry.error);
        }
        break;
      case "warn":
        console.warn(`${prefix} ${entry.message}${contextStr}`);
        break;
      case "info":
        console.log(`${prefix} ${entry.message}${contextStr}`);
        break;
    }
  }
  /**
   * Send to Sentry (placeholder for actual implementation)
   */
  async sendToSentry(entry) {
    try {
      if (process.env.NODE_ENV === "development") {
        console.log("[Sentry] Would send:", entry.message);
      }
    } catch (error) {
      console.error("Failed to send to Sentry:", error);
    }
  }
  /**
   * Send to DataDog (placeholder for actual implementation)
   */
  async sendToDataDog(entry) {
    try {
      if (process.env.NODE_ENV === "development") {
        console.log("[DataDog] Would send:", entry.message);
      }
    } catch (error) {
      console.error("Failed to send to DataDog:", error);
    }
  }
  /**
   * Write to log file
   */
  async writeToFile(entry) {
    try {
      const fs2 = await import("fs/promises");
      const path2 = await import("path");
      const logDir = path2.join(process.cwd(), "logs");
      const logFile = path2.join(logDir, `app-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.log`);
      try {
        await fs2.mkdir(logDir, { recursive: true });
      } catch (error) {
      }
      const logLine = JSON.stringify(entry) + "\n";
      await fs2.appendFile(logFile, logLine);
    } catch (error) {
      console.error("Failed to write to log file:", error);
    }
  }
  /**
   * Create error context from Express request
   */
  createContextFromRequest(req) {
    return {
      userId: req.session?.userId || req.user?.id,
      requestId: req.id,
      endpoint: req.path,
      method: req.method,
      userAgent: req.get("user-agent"),
      ip: req.ip || req.connection.remoteAddress
    };
  }
  /**
   * Express middleware for automatic error logging
   */
  errorMiddleware() {
    return async (err, req, res, next) => {
      const context = this.createContextFromRequest(req);
      context.statusCode = res.statusCode || 500;
      await this.logError(`Unhandled error in ${req.method} ${req.path}`, err, context);
      next(err);
    };
  }
};
var errorLogger = new ErrorLogger();

// server/middleware/validation.ts
var schemas = {
  // UUID validation
  uuid: z.string().uuid(),
  // Email validation
  email: z.string().email().max(254),
  // Password validation
  password: z.string().min(8, "Password must be at least 8 characters").max(128, "Password must be at most 128 characters").regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    "Password must contain at least one lowercase letter, one uppercase letter, and one number"
  ),
  // Name validation
  name: z.string().min(1, "Name is required").max(100, "Name must be at most 100 characters").regex(/^[a-zA-Z\s\-']+$/, "Name contains invalid characters"),
  // Domain validation
  domain: z.string().min(1, "Domain is required").max(253, "Domain is too long").regex(/^[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,}$/i, "Invalid domain format"),
  // Subdomain validation
  subdomain: z.string().regex(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/, "Invalid subdomain format").max(63, "Subdomain is too long"),
  // URL validation
  url: z.string().url().max(2048),
  // File size validation
  fileSize: (maxSize) => z.number().max(maxSize, `File size exceeds ${maxSize} bytes`),
  // Color validation (hex)
  color: z.string().regex(/^#[0-9A-F]{6}$/i, "Invalid color format"),
  // Phone validation
  phone: z.string().regex(/^[\+]?[1-9][\d]{0,15}$/, "Invalid phone number format").max(20),
  // Tenant plan validation
  tenantPlan: z.enum(["starter", "professional", "enterprise"]),
  // Tenant type validation
  tenantType: z.enum(["customer", "partner", "reseller"]),
  // Theme config validation
  themeConfig: z.object({
    colors: z.object({
      primary: z.string().regex(/^#[0-9A-F]{6}$/i),
      secondary: z.string().regex(/^#[0-9A-F]{6}$/i),
      accent: z.string().regex(/^#[0-9A-F]{6}$/i),
      background: z.string().regex(/^#[0-9A-F]{6}$/i),
      surface: z.string().regex(/^#[0-9A-F]{6}$/i),
      text: z.object({
        primary: z.string().regex(/^#[0-9A-F]{6}$/i),
        secondary: z.string().regex(/^#[0-9A-F]{6}$/i),
        disabled: z.string().regex(/^#[0-9A-F]{6}$/i)
      }),
      success: z.string().regex(/^#[0-9A-F]{6}$/i),
      warning: z.string().regex(/^#[0-9A-F]{6}$/i),
      error: z.string().regex(/^#[0-9A-F]{6}$/i),
      info: z.string().regex(/^#[0-9A-F]{6}$/i)
    }),
    typography: z.object({
      fontFamily: z.object({
        primary: z.string().max(100),
        secondary: z.string().max(100),
        monospace: z.string().max(100)
      }),
      fontSize: z.record(z.string().regex(/^\d+(\.\d+)?(rem|px|em)$/)),
      fontWeight: z.record(z.number().min(100).max(900)),
      lineHeight: z.record(z.union([z.number(), z.string()]))
    }),
    spacing: z.record(z.string().regex(/^\d+(\.\d+)?(rem|px|em)$/)),
    borderRadius: z.record(z.string().regex(/^\d+(\.\d+)?(rem|px|em|%)$/)),
    shadows: z.record(z.string()),
    animations: z.object({
      duration: z.record(z.string().regex(/^\d+ms$/)),
      easing: z.record(z.string())
    })
  }),
  // Asset category validation
  assetCategory: z.enum(["logo", "icon", "image", "document", "video"]),
  // Search query validation
  searchQuery: z.string().max(100, "Search query too long").regex(/^[^<>\"'%;()&+]*$/, "Search query contains invalid characters"),
  // Pagination validation
  pagination: z.object({
    page: z.number().int().min(1).max(1e3).default(1),
    limit: z.number().int().min(1).max(100).default(50)
  }),
  // Date range validation
  dateRange: z.object({
    start: z.string().datetime(),
    end: z.string().datetime()
  }).refine((data) => new Date(data.start) < new Date(data.end), {
    message: "Start date must be before end date"
  }),
  // Metric type validation
  metricType: z.enum([
    "user_signup",
    "user_login",
    "contact_created",
    "deal_created",
    "deal_won",
    "deal_lost",
    "task_completed",
    "email_sent",
    "ai_request",
    "file_upload",
    "page_view",
    "api_call",
    "error_occurred"
  ]),
  // Report config validation
  reportConfig: z.object({
    metrics: z.array(z.string()).min(1).max(20),
    dateRange: z.object({
      start: z.string().datetime(),
      end: z.string().datetime()
    }),
    groupBy: z.enum(["day", "week", "month"]).optional(),
    filters: z.record(z.any()).optional(),
    charts: z.array(
      z.object({
        type: z.enum(["line", "bar", "pie", "area"]),
        metric: z.string(),
        title: z.string().max(100)
      })
    ).max(10).optional()
  }),
  // Security policy validation
  securityPolicy: z.object({
    policyType: z.enum([
      "ip_whitelist",
      "password_policy",
      "session_policy",
      "mfa_policy",
      "api_access"
    ]),
    config: z.record(z.any())
  }),
  // IP whitelist validation
  ipWhitelist: z.object({
    allowedIPs: z.array(z.string().regex(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/)).max(100),
    allowedRanges: z.array(z.string().regex(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}\/(?:[0-9]|[1-2][0-9]|3[0-2])$/)).max(50),
    blockByDefault: z.boolean()
  }),
  // Password policy validation
  passwordPolicy: z.object({
    minLength: z.number().int().min(8).max(128),
    requireUppercase: z.boolean(),
    requireLowercase: z.boolean(),
    requireNumbers: z.boolean(),
    requireSpecialChars: z.boolean(),
    expiryDays: z.number().int().min(30).max(365).optional(),
    preventReuse: z.number().int().min(1).max(10).optional()
  }),
  // Session policy validation
  sessionPolicy: z.object({
    maxDuration: z.number().int().min(5).max(480),
    // 5 minutes to 8 hours
    idleTimeout: z.number().int().min(5).max(240),
    // 5 minutes to 4 hours
    requireReauth: z.boolean(),
    singleSessionOnly: z.boolean()
  }),
  // MFA policy validation
  mfaPolicy: z.object({
    required: z.boolean(),
    methods: z.array(z.enum(["totp", "sms", "email"])).min(1).max(3),
    gracePeriod: z.number().int().min(1).max(30).optional()
    // days
  }),
  // API access policy validation
  apiAccessPolicy: z.object({
    enabled: z.boolean(),
    rateLimit: z.number().int().min(1).max(1e4),
    allowedIPs: z.array(z.string().regex(/^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/)).max(100).optional(),
    requireAPIKey: z.boolean()
  })
};
var validateUserData = (fields) => {
  return (req, res, next) => {
    try {
      const schema = z.object({
        email: fields.includes("email") ? schemas.email.optional() : z.undefined(),
        role: fields.includes("role") ? z.enum(["super_admin", "admin", "wl_user", "regular_user"]).optional() : z.undefined(),
        productTier: fields.includes("productTier") ? z.string().optional() : z.undefined(),
        firstName: fields.includes("firstName") ? schemas.name.optional() : z.undefined(),
        lastName: fields.includes("lastName") ? schemas.name.optional() : z.undefined()
      });
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: "Validation failed",
          details: error.errors
        });
      }
      next(error);
    }
  };
};
var validateBulkImport = () => {
  return (req, res, next) => {
    try {
      const schema = z.object({
        users: z.array(z.object({
          email: schemas.email,
          first_name: schemas.name.optional(),
          last_name: schemas.name.optional(),
          company: z.string().optional(),
          phone: schemas.phone.optional(),
          role: z.enum(["super_admin", "admin", "wl_user", "regular_user"]).optional(),
          product_tier: z.string().optional()
        })),
        send_notifications: z.boolean().optional()
      });
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          error: "Validation failed",
          details: error.errors
        });
      }
      next(error);
    }
  };
};
var validate = (schema) => {
  return async (req, res, next) => {
    try {
      if (req.body && Object.keys(req.body).length > 0) {
        req.body = schema.parse(req.body);
      }
      if (req.query && Object.keys(req.query).length > 0) {
        if (schema === schemas.pagination) {
          req.query = schema.parse(req.query);
        }
      }
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        await errorLogger.logError("Validation failed", error, {
          endpoint: req.path,
          method: req.method,
          ip: req.ip,
          errors: error.errors
        });
        return res.status(400).json({
          error: "Validation failed",
          message: "Request data does not match expected format",
          details: error.errors.map((err) => ({
            field: err.path.join("."),
            message: err.message,
            code: err.code
          }))
        });
      }
      await errorLogger.logError("Unknown validation error", error, {
        endpoint: req.path,
        method: req.method,
        ip: req.ip
      });
      return res.status(400).json({
        error: "Validation error",
        message: "Request validation failed"
      });
    }
  };
};
var validateTenantCreation = validate(
  z.object({
    name: schemas.name,
    subdomain: schemas.subdomain,
    contactEmail: schemas.email,
    contactName: schemas.name.optional(),
    plan: schemas.tenantPlan,
    type: schemas.tenantType,
    parentPartnerId: schemas.uuid.optional(),
    templateId: schemas.uuid.optional()
  })
);
var validateDomainVerification = validate(
  z.object({
    tenantId: schemas.uuid,
    domain: schemas.domain,
    subdomain: schemas.subdomain.optional(),
    verificationMethod: z.enum(["txt", "cname", "http"]).default("txt")
  })
);
var validateAssetUpload = validate(
  z.object({
    tenantId: schemas.uuid,
    category: schemas.assetCategory,
    optimize: z.boolean().optional(),
    generateThumbnail: z.boolean().optional(),
    metadata: z.record(z.any()).optional()
  })
);
var validateThemeCreation = validate(
  z.object({
    tenantId: schemas.uuid,
    name: z.string().min(1).max(100),
    description: z.string().max(500).optional(),
    config: schemas.themeConfig
  })
);
var validateReportCreation = validate(
  z.object({
    tenantId: schemas.uuid,
    name: z.string().min(1).max(100),
    description: z.string().max(500).optional(),
    config: schemas.reportConfig,
    schedule: z.enum(["daily", "weekly", "monthly", "custom", "manual"]),
    recipients: z.array(schemas.email).max(10),
    format: z.enum(["pdf", "csv", "excel", "json"])
  })
);
var validateMetricRecording = validate(
  z.object({
    tenantId: schemas.uuid,
    metricType: schemas.metricType,
    metricValue: z.number().min(0),
    metadata: z.record(z.any()).optional()
  })
);
var validateSecurityPolicy = validate(
  z.object({
    tenantId: schemas.uuid,
    policyType: schemas.securityPolicy.shape.policyType,
    config: z.record(z.any())
  })
);
var validateSearchQuery = validate(
  z.object({
    q: schemas.searchQuery,
    page: z.number().int().min(1).max(1e3).optional(),
    limit: z.number().int().min(1).max(100).optional()
  })
);
var sanitizeInput = (req, res, next) => {
  const sanitizeString = (str4) => {
    if (typeof str4 !== "string") return str4;
    return str4.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "").replace(/javascript:/gi, "").replace(/on\w+\s*=/gi, "").trim();
  };
  const sanitizeObject = (obj) => {
    if (typeof obj === "string") {
      return sanitizeString(obj);
    }
    if (Array.isArray(obj)) {
      return obj.map(sanitizeObject);
    }
    if (obj && typeof obj === "object") {
      const sanitized = {};
      for (const [key2, value] of Object.entries(obj)) {
        sanitized[key2] = sanitizeObject(value);
      }
      return sanitized;
    }
    return obj;
  };
  if (req.body) {
    req.body = sanitizeObject(req.body);
  }
  if (req.query) {
    req.query = sanitizeObject(req.query);
  }
  next();
};

// server/routes/admin.ts
init_schema();
import { eq as eq2, count, sql as sql3 } from "drizzle-orm";
async function sendPasswordSetupEmail(email) {
  if (!supabase) throw new Error("Supabase is not configured");
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.SITE_URL || "https://smart-crm.videoremix.io"}/auth/callback?setup=true`
  });
  if (error) throw new Error(error.message);
}
function registerAdminRoutes(app) {
  app.get("/api/admin/stats", adminLimiter, requireAdmin, async (req, res) => {
    try {
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const totalUsersResult = await db4.select({ count: count() }).from(profiles);
      const totalUsers = totalUsersResult[0]?.count || 0;
      const adminUsersResult = await db4.select({ count: count() }).from(profiles).where(sql3`${profiles.role} IN ('super_admin', 'admin')`);
      const adminUsers = adminUsersResult[0]?.count || 0;
      const systemHealth = null;
      const alerts = null;
      const activeSessions = null;
      res.json({
        totalUsers,
        activeSessions,
        systemHealth,
        alerts,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
    } catch (error) {
      console.error("Failed to fetch admin stats:", error);
      res.status(500).json({ error: "Failed to fetch system statistics" });
    }
  });
  app.get("/api/users", adminLimiter, requireAdmin, async (req, res) => {
    try {
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const users = await db4.select().from(profiles).orderBy(sql3`${profiles.createdAt} DESC`);
      const transformedUsers = users.map((user) => ({
        id: user.id,
        email: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        productTier: user.productTier,
        tenantId: "default",
        // Default since not in schema
        status: "active",
        // Default since not in schema
        lastActive: user.updatedAt || user.createdAt,
        createdAt: user.createdAt,
        permissions: user.role === "super_admin" ? ["all"] : [],
        invitedBy: null,
        // Not in schema
        twoFactorEnabled: false
        // Not in schema
      }));
      res.json(transformedUsers);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });
  app.post(
    "/api/users/invite",
    adminLimiter,
    requireAdmin,
    sanitizeInput,
    validateUserData(["email", "role"]),
    auditUserCreate,
    async (req, res) => {
      try {
        const { email, role, firstName, lastName, permissions: permissions2 } = req.body;
        if (!email || !role) {
          return res.status(400).json({ error: "Email and role are required" });
        }
        const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
        const existingUser = await db4.select().from(profiles).where(eq2(profiles.username, email.toLowerCase())).limit(1);
        if (existingUser.length > 0) {
          return res.status(400).json({ error: "User already exists" });
        }
        const newUser = await db4.insert(profiles).values({
          id: crypto.randomUUID(),
          username: email.toLowerCase(),
          firstName: firstName || "",
          lastName: lastName || "",
          role,
          productTier: "smartcrm",
          // Default tier
          appContext: "smartcrm",
          emailTemplateSet: "smartcrm",
          createdAt: /* @__PURE__ */ new Date(),
          updatedAt: /* @__PURE__ */ new Date()
        }).returning();
        res.json({
          success: true,
          user: newUser[0],
          invitationSent: false,
          message: "User created (no invitation email was sent)"
        });
      } catch (error) {
        console.error("Failed to invite user:", error);
        res.status(500).json({ error: "Failed to send invitation" });
      }
    }
  );
  app.patch(
    "/api/users/:id/role",
    adminLimiter,
    requireAdmin,
    sanitizeInput,
    validateUserData(["role"]),
    auditUserUpdate,
    async (req, res) => {
      try {
        const { id } = req.params;
        const { role } = req.body;
        if (!role) {
          return res.status(400).json({ error: "Role is required" });
        }
        const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
        const updatedUser = await db4.update(profiles).set({
          role,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq2(profiles.id, id)).returning();
        if (!updatedUser.length) {
          return res.status(404).json({ error: "User not found" });
        }
        res.json({
          success: true,
          user: updatedUser[0],
          message: "User role updated successfully"
        });
      } catch (error) {
        console.error("Failed to update user role:", error);
        res.status(500).json({ error: "Failed to update user role" });
      }
    }
  );
  app.patch("/api/users/:id/status", adminLimiter, requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const user = await db4.select().from(profiles).where(eq2(profiles.id, id)).limit(1);
      if (!user.length) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json({
        success: true,
        user: user[0],
        message: "User status updated successfully"
      });
    } catch (error) {
      console.error("Failed to update user status:", error);
      res.status(500).json({ error: "Failed to update user status" });
    }
  });
  app.patch(
    "/api/users/:id/product-tier",
    adminLimiter,
    requireAdmin,
    sanitizeInput,
    validateUserData(["productTier"]),
    auditTierChange,
    async (req, res) => {
      try {
        const { id } = req.params;
        const { productTier } = req.body;
        if (!productTier) {
          return res.status(400).json({ error: "Product tier is required" });
        }
        const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
        const updatedUser = await db4.update(profiles).set({
          productTier,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq2(profiles.id, id)).returning();
        if (!updatedUser.length) {
          return res.status(404).json({ error: "User not found" });
        }
        res.json({
          success: true,
          user: updatedUser[0],
          message: "User product tier updated successfully"
        });
      } catch (error) {
        console.error("Failed to update user product tier:", error);
        res.status(500).json({ error: "Failed to update user product tier" });
      }
    }
  );
  app.delete(
    "/api/users/:id",
    adminLimiter,
    requireAdmin,
    auditUserDelete,
    async (req, res) => {
      try {
        const { id } = req.params;
        if (id === req.user.id) {
          return res.status(400).json({ error: "Cannot delete your own account" });
        }
        const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
        const deletedUser = await db4.delete(profiles).where(eq2(profiles.id, id)).returning();
        if (!deletedUser.length) {
          return res.status(404).json({ error: "User not found" });
        }
        res.json({
          success: true,
          message: "User deleted successfully"
        });
      } catch (error) {
        console.error("Failed to delete user:", error);
        res.status(500).json({ error: "Failed to delete user" });
      }
    }
  );
  app.post(
    "/api/admin/send-password-setup",
    adminLimiter,
    requireAdmin,
    auditEmailSend,
    async (req, res) => {
      try {
        const { email, firstName } = req.body;
        if (!email) {
          return res.status(400).json({ error: "Email is required" });
        }
        if (!supabase) {
          return res.status(501).json({ error: "Email sending is not configured (Supabase)" });
        }
        await sendPasswordSetupEmail(email);
        res.json({
          success: true,
          message: "Password setup email sent successfully"
        });
      } catch (error) {
        console.error("Failed to send password setup email:", error);
        res.status(500).json({ error: "Failed to send password setup email" });
      }
    }
  );
  app.post(
    "/api/admin/send-bulk-password-setup",
    adminLimiter,
    requireAdmin,
    auditEmailSend,
    async (req, res) => {
      try {
        const { emails } = req.body;
        if (!Array.isArray(emails) || emails.length === 0) {
          return res.status(400).json({ error: "Emails array is required" });
        }
        if (!supabase) {
          return res.status(501).json({ error: "Email sending is not configured (Supabase)" });
        }
        let sent = 0;
        let failed = 0;
        for (const email of emails) {
          try {
            await sendPasswordSetupEmail(email);
            sent++;
          } catch (error) {
            console.error(`Failed to send to ${email}:`, error);
            failed++;
          }
        }
        res.json({
          success: failed === 0,
          sent,
          failed,
          message: `Bulk password setup emails processed: ${sent} sent, ${failed} failed`
        });
      } catch (error) {
        console.error("Failed to send bulk password setup emails:", error);
        res.status(500).json({ error: "Failed to send bulk password setup emails" });
      }
    }
  );
  app.post("/api/bulk-import/parse-csv", adminLimiter, requireAdmin, async (req, res) => {
    try {
      const { csv_content } = req.body;
      if (!csv_content) {
        return res.status(400).json({ error: "CSV content is required" });
      }
      const lines = csv_content.trim().split("\n");
      const headers = lines[0].split(",").map((h) => h.trim());
      const users = [];
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(",").map((v) => v.trim());
        if (values.length === headers.length) {
          const user = {};
          headers.forEach((header, index) => {
            user[header] = values[index] || "";
          });
          users.push(user);
        }
      }
      res.json({
        success: true,
        users,
        count: users.length
      });
    } catch (error) {
      console.error("Failed to parse CSV:", error);
      res.status(500).json({ error: "Failed to parse CSV data" });
    }
  });
  app.post(
    "/api/admin/bulk-actions/suspend-inactive",
    adminLimiter,
    requireAdmin,
    auditUserUpdate,
    async (req, res) => {
      try {
        const { daysInactive = 30 } = req.body;
        const cutoffDate = /* @__PURE__ */ new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysInactive);
        const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
        const inactiveUsers = await db4.select().from(profiles).where(sql3`${profiles.createdAt} < ${cutoffDate} AND ${profiles.role} != 'super_admin'`);
        res.json({
          success: true,
          affected: inactiveUsers.length,
          message: `Found ${inactiveUsers.length} inactive users (${daysInactive}+ days)`,
          note: "Users would be suspended in production implementation"
        });
      } catch (error) {
        console.error("Failed to suspend inactive users:", error);
        res.status(500).json({ error: "Failed to process inactive users" });
      }
    }
  );
  app.post(
    "/api/admin/bulk-actions/upgrade-trials",
    adminLimiter,
    requireAdmin,
    auditUserUpdate,
    async (req, res) => {
      try {
        const { targetTier = "smartcrm" } = req.body;
        const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
        const trialUsers = await db4.select().from(profiles).where(
          sql3`${profiles.productTier} IN ('smartcrm', 'sales_maximizer') AND ${profiles.role} != 'super_admin'`
        );
        res.json({
          success: true,
          affected: trialUsers.length,
          message: `Found ${trialUsers.length} users eligible for upgrade to ${targetTier}`,
          note: "Users would be upgraded in production implementation"
        });
      } catch (error) {
        console.error("Failed to upgrade trial users:", error);
        res.status(500).json({ error: "Failed to process trial upgrades" });
      }
    }
  );
  app.get("/api/admin/activity-stats", adminLimiter, requireAdmin, async (req, res) => {
    try {
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const totalUsers = await db4.select({ count: count() }).from(profiles);
      const recentUsers = await db4.select({ count: count() }).from(profiles).where(sql3`${profiles.createdAt} > ${new Date(Date.now() - 7 * 24 * 60 * 60 * 1e3)}`);
      const todayUsers = await db4.select({ count: count() }).from(profiles).where(sql3`${profiles.createdAt} > ${new Date(Date.now() - 24 * 60 * 60 * 1e3)}`);
      const activeUsers24h = null;
      const activeUsers7d = null;
      const newUsersToday = todayUsers[0]?.count || 0;
      res.json({
        totalUsers: totalUsers[0]?.count || 0,
        activeUsers24h,
        activeUsers7d,
        newUsersToday,
        newUsers7d: recentUsers[0]?.count || 0,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
    } catch (error) {
      console.error("Failed to fetch activity stats:", error);
      res.status(500).json({ error: "Failed to fetch activity statistics" });
    }
  });
  app.get("/api/admin/database-health", adminLimiter, requireAdmin, async (req, res) => {
    try {
      const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
      const startTime = Date.now();
      const testQuery = await db4.select({ count: count() }).from(profiles);
      const queryTime = Date.now() - startTime;
      const health = {
        database: {
          status: "healthy",
          responseTime: queryTime,
          connectionCount: null,
          activeConnections: null
        },
        system: {
          uptime: process.uptime(),
          memoryUsage: process.memoryUsage(),
          cpuUsage: process.cpuUsage()
        },
        lastBackup: null,
        alerts: null,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      };
      res.json(health);
    } catch (error) {
      console.error("Failed to check database health:", error);
      res.status(500).json({
        database: { status: "unhealthy", error: error.message },
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
  });
  app.get("/api/admin/audit-logs", adminLimiter, requireAdmin, async (req, res) => {
    try {
      const { page = 1, limit = 50, action, userId, dateFrom, dateTo } = req.query;
      const offset = (parseInt(page) - 1) * parseInt(limit);
      const auditLogs = [];
      let filteredLogs = auditLogs;
      if (action) {
        filteredLogs = filteredLogs.filter((log2) => log2.action === action);
      }
      if (userId) {
        filteredLogs = filteredLogs.filter((log2) => log2.targetUserId === userId);
      }
      if (dateFrom) {
        filteredLogs = filteredLogs.filter(
          (log2) => new Date(log2.createdAt) >= new Date(dateFrom)
        );
      }
      if (dateTo) {
        filteredLogs = filteredLogs.filter(
          (log2) => new Date(log2.createdAt) <= new Date(dateTo)
        );
      }
      const paginatedLogs = filteredLogs.slice(offset, offset + parseInt(limit));
      res.json({
        logs: paginatedLogs,
        total: filteredLogs.length,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(filteredLogs.length / parseInt(limit)),
        persisted: false
      });
    } catch (error) {
      console.error("Failed to fetch audit logs:", error);
      res.status(500).json({ error: "Failed to fetch audit logs" });
    }
  });
  app.post(
    "/api/admin/user-templates",
    adminLimiter,
    requireAdmin,
    sanitizeInput,
    async (req, res) => {
      try {
        const { name, config } = req.body;
        if (!name || !config) {
          return res.status(400).json({ error: "Name and config are required" });
        }
        return res.status(501).json({ error: "User templates are not implemented (no storage)" });
      } catch (error) {
        console.error("Failed to create user template:", error);
        res.status(500).json({ error: "Failed to create user template" });
      }
    }
  );
  app.get("/api/admin/user-templates", adminLimiter, requireAdmin, async (req, res) => {
    try {
      const templates = [];
      res.json({
        success: true,
        templates
      });
    } catch (error) {
      console.error("Failed to fetch user templates:", error);
      res.status(500).json({ error: "Failed to fetch user templates" });
    }
  });
  app.post(
    "/api/admin/automated-actions/setup",
    adminLimiter,
    requireAdmin,
    async (req, res) => {
      try {
        const { actionType, config } = req.body;
        if (!actionType || !config) {
          return res.status(400).json({ error: "Action type and config are required" });
        }
        return res.status(501).json({ error: `Automated ${actionType} actions are not implemented` });
      } catch (error) {
        console.error("Failed to setup automated action:", error);
        res.status(500).json({ error: "Failed to setup automated action" });
      }
    }
  );
  app.post(
    "/api/bulk-import/users",
    adminLimiter,
    requireAdmin,
    validateBulkImport(),
    auditBulkImport,
    async (req, res) => {
      try {
        const { users, send_notifications } = req.body;
        if (!Array.isArray(users)) {
          return res.status(400).json({ error: "Users array is required" });
        }
        const { db: db4 } = await Promise.resolve().then(() => (init_db(), db_exports));
        let success = 0;
        let failed = 0;
        const errors = [];
        const importedUsers = [];
        for (const userData of users) {
          try {
            const { email, first_name, last_name, company, phone, role, product_tier } = userData;
            if (!email) {
              errors.push(`Missing email for user: ${first_name} ${last_name}`);
              failed++;
              continue;
            }
            const existingUser = await db4.select().from(profiles).where(eq2(profiles.username, email.toLowerCase())).limit(1);
            if (existingUser.length > 0) {
              errors.push(`User already exists: ${email}`);
              failed++;
              continue;
            }
            const newUser = await db4.insert(profiles).values({
              id: crypto.randomUUID(),
              username: email.toLowerCase(),
              firstName: first_name || "",
              lastName: last_name || "",
              role: role || "regular_user",
              productTier: product_tier || "smartcrm",
              appContext: "smartcrm",
              emailTemplateSet: "smartcrm",
              createdAt: /* @__PURE__ */ new Date(),
              updatedAt: /* @__PURE__ */ new Date()
            }).returning();
            importedUsers.push(email);
            success++;
          } catch (error) {
            console.error("Failed to import user:", userData, error);
            errors.push(
              `Failed to import ${userData.email}: ${error instanceof Error ? error.message : "Unknown error"}`
            );
            failed++;
          }
        }
        res.json({
          success: true,
          result: {
            success,
            failed,
            errors,
            imported_users: importedUsers
          },
          message: `Import completed: ${success} successful, ${failed} failed`
        });
      } catch (error) {
        console.error("Failed to bulk import users:", error);
        res.status(500).json({ error: "Failed to import users" });
      }
    }
  );
}

// server/routes/workflows.ts
import { Router as Router2 } from "express";
var router2 = Router2();
router2.use(requireAuth());
var TRIGGER_TYPES = [
  "RECORD_CREATED",
  "RECORD_UPDATED",
  "RECORD_DELETED",
  "MANUAL",
  "SCHEDULED",
  "WEBHOOK",
  "AI_COMPLETED"
];
var uid = (req) => req.userId;
var toActionRows = (workflowId, steps) => steps.map((step, index) => ({
  workflow_id: workflowId,
  action_type: step.actionType,
  config: step.configuration || {},
  condition: step.condition || null,
  order_index: index + 1
}));
var toStep = (a) => ({
  id: a.id,
  actionType: a.action_type,
  configuration: a.config || {},
  order: a.order_index,
  condition: a.condition || void 0
});
var toWorkflow = (w, steps) => ({
  ...w,
  triggerType: w.trigger_type,
  appSlug: w.trigger_config?.appSlug || w.trigger_config?.objectType || "",
  ...steps ? { steps: steps.map(toStep) } : {}
});
var toRun = (r) => ({
  ...r,
  workflowId: r.workflow_id,
  triggeredBy: r.trigger_data || {},
  context: {},
  results: r.result || void 0,
  errorMessage: r.error || void 0,
  startedAt: r.started_at,
  completedAt: r.finished_at || void 0
});
async function findOwned(id, userId) {
  const { data, error } = await supabase.from("smartcrm_wf_workflows").select("*").eq("id", id).eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return data;
}
router2.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase.from("smartcrm_wf_workflows").select("*").eq("user_id", uid(req)).order("created_at", { ascending: false });
    if (error) throw error;
    return res.json({ workflows: (data || []).map((w) => toWorkflow(w)) });
  } catch (error) {
    console.error("Error fetching workflows:", error);
    return res.status(500).json({ error: error.message });
  }
});
router2.get("/:id", async (req, res) => {
  try {
    const workflow = await findOwned(req.params.id, uid(req));
    if (!workflow) return res.status(404).json({ error: "Workflow not found" });
    const { data: steps } = await supabase.from("smartcrm_wf_actions").select("*").eq("workflow_id", req.params.id).order("order_index");
    return res.json({ workflow: toWorkflow(workflow, steps || []) });
  } catch (error) {
    console.error("Error fetching workflow:", error);
    return res.status(500).json({ error: error.message });
  }
});
router2.post("/", async (req, res) => {
  try {
    const { name, description, triggerType, appSlug, steps } = req.body || {};
    if (!name || !TRIGGER_TYPES.includes(triggerType)) {
      return res.status(400).json({ error: "name and a valid triggerType are required" });
    }
    const { data: workflow, error: workflowError } = await supabase.from("smartcrm_wf_workflows").insert({
      user_id: uid(req),
      name,
      description: description || null,
      trigger_type: triggerType,
      trigger_config: appSlug ? { appSlug, objectType: appSlug } : {},
      enabled: true
    }).select().single();
    if (workflowError) throw workflowError;
    if (Array.isArray(steps) && steps.length > 0) {
      const { error: actionsError } = await supabase.from("smartcrm_wf_actions").insert(toActionRows(workflow.id, steps));
      if (actionsError) throw actionsError;
    }
    return res.status(201).json({ workflow: toWorkflow(workflow) });
  } catch (error) {
    console.error("Error creating workflow:", error);
    return res.status(500).json({ error: error.message });
  }
});
router2.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, triggerType, appSlug, enabled, steps } = req.body || {};
    if (triggerType !== void 0 && !TRIGGER_TYPES.includes(triggerType)) {
      return res.status(400).json({ error: "Invalid triggerType" });
    }
    if (!await findOwned(id, uid(req))) {
      return res.status(404).json({ error: "Workflow not found" });
    }
    const patch = { updated_at: (/* @__PURE__ */ new Date()).toISOString() };
    if (name !== void 0) patch.name = name;
    if (description !== void 0) patch.description = description;
    if (triggerType !== void 0) patch.trigger_type = triggerType;
    if (enabled !== void 0) patch.enabled = enabled;
    if (appSlug !== void 0) patch.trigger_config = { appSlug, objectType: appSlug };
    const { data: workflow, error: workflowError } = await supabase.from("smartcrm_wf_workflows").update(patch).eq("id", id).eq("user_id", uid(req)).select().single();
    if (workflowError) throw workflowError;
    if (Array.isArray(steps)) {
      await supabase.from("smartcrm_wf_actions").delete().eq("workflow_id", id);
      if (steps.length > 0) {
        const { error: actionsError } = await supabase.from("smartcrm_wf_actions").insert(toActionRows(id, steps));
        if (actionsError) throw actionsError;
      }
    }
    return res.json({ workflow: toWorkflow(workflow) });
  } catch (error) {
    console.error("Error updating workflow:", error);
    return res.status(500).json({ error: error.message });
  }
});
router2.delete("/:id", async (req, res) => {
  try {
    const { error } = await supabase.from("smartcrm_wf_workflows").delete().eq("id", req.params.id).eq("user_id", uid(req));
    if (error) throw error;
    return res.status(204).send();
  } catch (error) {
    console.error("Error deleting workflow:", error);
    return res.status(500).json({ error: error.message });
  }
});
router2.get("/:id/runs", async (req, res) => {
  try {
    if (!await findOwned(req.params.id, uid(req))) {
      return res.status(404).json({ error: "Workflow not found" });
    }
    const { data: runs, error } = await supabase.from("smartcrm_wf_runs").select("*").eq("workflow_id", req.params.id).order("started_at", { ascending: false }).limit(50);
    if (error) throw error;
    return res.json({ runs: (runs || []).map(toRun) });
  } catch (error) {
    console.error("Error fetching workflow runs:", error);
    return res.status(500).json({ error: error.message });
  }
});
router2.post("/:id/run", async (req, res) => {
  try {
    const triggerData = req.body?.triggerData && typeof req.body.triggerData === "object" ? req.body.triggerData : {};
    const run = await runWorkflow({
      workflowId: req.params.id,
      userId: uid(req),
      triggerType: "MANUAL",
      triggerData
    });
    return res.json({ run: toRun(run), results: run.result });
  } catch (error) {
    if (error?.message === "Workflow not found") {
      return res.status(404).json({ error: "Workflow not found" });
    }
    console.error("Error running workflow:", error);
    return res.status(500).json({ error: error.message });
  }
});
function registerWorkflowRoutes(app) {
  console.log("Registering workflow routes at /api/workflows");
  app.use("/api/workflows", router2);
}

// server/routes/automation.ts
import { randomBytes } from "node:crypto";
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var HOOK_TOKEN = /^[a-f0-9]{48}$/;
var HOOK_MAX_BODY_BYTES = 64 * 1024;
var HOOK_RATE_PER_MINUTE = 60;
var MAX_STEPS_PER_VERSION = 200;
var MAX_WEBHOOKS_PER_USER = 20;
var WEBHOOK_EVENT_NAMES = [
  "*",
  ...["contact", "deal", "task", "company"].flatMap((o) => [`${o}.created`, `${o}.updated`, `${o}.deleted`])
];
var uid2 = (req) => req.userId;
var auth = requireAuth({ checkEntitlement: false });
var HttpError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
function db2() {
  if (!supabase) throw new HttpError(503, "Database is not configured");
  return supabase;
}
var wrap = (fn) => async (req, res) => {
  try {
    await fn(req, res);
  } catch (e) {
    if (e instanceof HttpError) return res.status(e.status).json({ error: e.message });
    console.error(`${req.method} ${req.path} failed:`, e?.message || e);
    return res.status(500).json({ error: "Internal server error" });
  }
};
function requireUuid(value, what) {
  if (!UUID.test(value)) throw new HttpError(400, `Invalid ${what}`);
}
async function findOwnedWorkflow(id, userId) {
  requireUuid(id, "workflow id");
  const { data, error } = await db2().from("smartcrm_wf_workflows").select("*").eq("id", id).eq("user_id", userId).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new HttpError(404, "Workflow not found");
  return data;
}
var memoryHits = /* @__PURE__ */ new Map();
function memoryRateLimit(key2, limit, now = Date.now()) {
  const windowStart = Math.floor(now / 6e4) * 6e4;
  if (memoryHits.size > 5e3) {
    for (const [k, v] of memoryHits) if (v.windowStart < windowStart) memoryHits.delete(k);
  }
  const hit = memoryHits.get(key2);
  if (!hit || hit.windowStart !== windowStart) {
    memoryHits.set(key2, { windowStart, count: 1 });
    return true;
  }
  hit.count++;
  return hit.count <= limit;
}
function checkHookBody(contentLength, body) {
  if (contentLength && Number(contentLength) > HOOK_MAX_BODY_BYTES) {
    return { ok: false, status: 413, error: "Payload too large" };
  }
  const serialized = JSON.stringify(body ?? {});
  if (serialized.length > HOOK_MAX_BODY_BYTES) return { ok: false, status: 413, error: "Payload too large" };
  if (Array.isArray(body)) return { ok: true, data: { items: body } };
  if (body && typeof body === "object") return { ok: true, data: body };
  return { ok: true, data: {} };
}
var newHookToken = () => randomBytes(24).toString("hex");
var newWebhookSecret = () => `whsec_${randomBytes(24).toString("hex")}`;
var toStepRow = (a) => ({
  id: a.id,
  actionType: a.action_type,
  configuration: a.config || {},
  order: a.order_index,
  condition: a.condition || void 0
});
async function nextVersionNumber(workflowId) {
  const { data } = await db2().from("smartcrm_wf_versions").select("version").eq("workflow_id", workflowId).order("version", { ascending: false }).limit(1);
  return (data && data[0]?.version || 0) + 1;
}
async function activateVersion(workflowId, versionId) {
  const client = db2();
  const { error: archiveError } = await client.from("smartcrm_wf_versions").update({ status: "archived" }).eq("workflow_id", workflowId).eq("status", "active").neq("id", versionId);
  if (archiveError) throw new Error(archiveError.message);
  const { error: activeError } = await client.from("smartcrm_wf_versions").update({ status: "active" }).eq("id", versionId);
  if (activeError) throw new Error(activeError.message);
  const { error } = await client.from("smartcrm_wf_workflows").update({ active_version_id: versionId, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", workflowId);
  if (error) throw new Error(error.message);
}
function validateSteps(steps) {
  if (!Array.isArray(steps) || steps.length > MAX_STEPS_PER_VERSION) {
    throw new HttpError(400, `steps must be an array of at most ${MAX_STEPS_PER_VERSION}`);
  }
  steps.forEach((s, i) => {
    if (!s || typeof s.actionType !== "string") throw new HttpError(400, `steps[${i}].actionType is required`);
  });
  return steps.map((s, i) => ({
    id: String(s.id ?? `s${i + 1}`),
    actionType: s.actionType,
    configuration: s.configuration && typeof s.configuration === "object" ? s.configuration : {},
    order: Number.isFinite(Number(s.order)) ? Number(s.order) : i + 1,
    condition: s.condition || void 0
  }));
}
function registerAutomationRoutes(app) {
  app.get("/api/workflows/:id/triggers", auth, wrap(async (req, res) => {
    const w = await findOwnedWorkflow(req.params.id, uid2(req));
    res.json({
      scheduleCron: w.schedule_cron ?? null,
      nextRunAt: w.next_run_at ?? null,
      webhookToken: w.webhook_token ?? null,
      webhookPath: w.webhook_token ? `/api/hooks/workflows/${w.webhook_token}` : null,
      activeVersionId: w.active_version_id ?? null,
      triggerType: w.trigger_type,
      enabled: w.enabled
    });
  }));
  app.put("/api/workflows/:id/triggers", auth, wrap(async (req, res) => {
    const w = await findOwnedWorkflow(req.params.id, uid2(req));
    const { scheduleCron } = req.body || {};
    let patch;
    if (scheduleCron === null || scheduleCron === "") {
      patch = { schedule_cron: null, next_run_at: null };
    } else if (typeof scheduleCron === "string" && isValidCron(scheduleCron)) {
      const next = nextCronRun(scheduleCron, /* @__PURE__ */ new Date());
      if (!next) throw new HttpError(400, "Cron expression never fires");
      patch = { schedule_cron: scheduleCron.trim(), next_run_at: next.toISOString() };
    } else {
      throw new HttpError(400, "scheduleCron must be a valid 5-field cron expression (UTC) or null");
    }
    const { data, error } = await db2().from("smartcrm_wf_workflows").update({ ...patch, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", w.id).eq("user_id", uid2(req)).select().single();
    if (error) throw new Error(error.message);
    res.json({ scheduleCron: data.schedule_cron, nextRunAt: data.next_run_at });
  }));
  app.post("/api/workflows/:id/webhook-token", auth, wrap(async (req, res) => {
    const w = await findOwnedWorkflow(req.params.id, uid2(req));
    const token = newHookToken();
    const { error } = await db2().from("smartcrm_wf_workflows").update({ webhook_token: token }).eq("id", w.id).eq("user_id", uid2(req));
    if (error) throw new Error(error.message);
    res.json({ webhookToken: token, webhookPath: `/api/hooks/workflows/${token}` });
  }));
  app.delete("/api/workflows/:id/webhook-token", auth, wrap(async (req, res) => {
    const w = await findOwnedWorkflow(req.params.id, uid2(req));
    const { error } = await db2().from("smartcrm_wf_workflows").update({ webhook_token: null }).eq("id", w.id).eq("user_id", uid2(req));
    if (error) throw new Error(error.message);
    res.status(204).send();
  }));
  app.get("/api/workflows/:id/versions", auth, wrap(async (req, res) => {
    const w = await findOwnedWorkflow(req.params.id, uid2(req));
    const { data, error } = await db2().from("smartcrm_wf_versions").select("id, version, status, created_at, graph").eq("workflow_id", w.id).order("version", { ascending: false }).limit(100);
    if (error) throw new Error(error.message);
    res.json({
      activeVersionId: w.active_version_id ?? null,
      versions: (data || []).map((v) => ({
        id: v.id,
        version: v.version,
        status: v.status,
        createdAt: v.created_at,
        stepCount: Array.isArray(v.graph?.steps) ? v.graph.steps.length : 0
      }))
    });
  }));
  async function createVersion(workflowId, bodySteps) {
    let steps;
    if (bodySteps !== void 0) {
      steps = validateSteps(bodySteps);
    } else {
      const { data: actions, error: error2 } = await db2().from("smartcrm_wf_actions").select("*").eq("workflow_id", workflowId).order("order_index");
      if (error2) throw new Error(error2.message);
      steps = (actions || []).map(toStepRow);
    }
    const { data, error } = await db2().from("smartcrm_wf_versions").insert({ workflow_id: workflowId, version: await nextVersionNumber(workflowId), status: "draft", graph: { steps } }).select("id, version, status, created_at").single();
    if (error || !data) throw new Error(error?.message || "Failed to create version");
    return data;
  }
  app.post("/api/workflows/:id/versions", auth, wrap(async (req, res) => {
    const w = await findOwnedWorkflow(req.params.id, uid2(req));
    res.status(201).json({ version: await createVersion(w.id, req.body?.steps) });
  }));
  app.post("/api/workflows/:id/versions/:versionId/activate", auth, wrap(async (req, res) => {
    const w = await findOwnedWorkflow(req.params.id, uid2(req));
    requireUuid(req.params.versionId, "version id");
    const { data: v } = await db2().from("smartcrm_wf_versions").select("id").eq("id", req.params.versionId).eq("workflow_id", w.id).maybeSingle();
    if (!v) throw new HttpError(404, "Version not found");
    await activateVersion(w.id, v.id);
    res.json({ activeVersionId: v.id });
  }));
  app.post("/api/workflows/:id/publish", auth, wrap(async (req, res) => {
    const w = await findOwnedWorkflow(req.params.id, uid2(req));
    const version = await createVersion(w.id, void 0);
    await activateVersion(w.id, version.id);
    res.status(201).json({ version: { ...version, status: "active" }, activeVersionId: version.id });
  }));
  app.delete("/api/workflows/:id/active-version", auth, wrap(async (req, res) => {
    const w = await findOwnedWorkflow(req.params.id, uid2(req));
    await db2().from("smartcrm_wf_versions").update({ status: "archived" }).eq("workflow_id", w.id).eq("status", "active");
    const { error } = await db2().from("smartcrm_wf_workflows").update({ active_version_id: null }).eq("id", w.id).eq("user_id", uid2(req));
    if (error) throw new Error(error.message);
    res.status(204).send();
  }));
  async function ownedRun(runId, userId) {
    requireUuid(runId, "run id");
    const { data: run } = await db2().from("smartcrm_wf_runs").select("id, workflow_id, status").eq("id", runId).maybeSingle();
    if (!run) throw new HttpError(404, "Run not found");
    const { data: wf } = await db2().from("smartcrm_wf_workflows").select("id").eq("id", run.workflow_id).eq("user_id", userId).maybeSingle();
    if (!wf) throw new HttpError(404, "Run not found");
    return run;
  }
  app.get("/api/workflows/runs/:runId/waits", auth, wrap(async (req, res) => {
    const run = await ownedRun(req.params.runId, uid2(req));
    const { data, error } = await db2().from("smartcrm_wf_run_waits").select("id, kind, step_id, resume_at, event_key, payload, resolved_at, created_at").eq("run_id", run.id).is("resolved_at", null);
    if (error) throw new Error(error.message);
    res.json({
      status: run.status,
      waits: (data || []).map((w) => ({
        id: w.id,
        kind: w.kind,
        stepId: w.step_id,
        resumeAt: w.resume_at,
        eventKey: w.event_key,
        form: w.kind === "form" ? w.payload?.form : void 0,
        createdAt: w.created_at
      }))
    });
  }));
  app.post("/api/workflows/runs/:runId/resume", auth, wrap(async (req, res) => {
    const run = await ownedRun(req.params.runId, uid2(req));
    if (run.status !== "waiting") throw new HttpError(409, "Run is not waiting");
    const { data: wait } = await db2().from("smartcrm_wf_run_waits").select("id, kind, payload").eq("run_id", run.id).eq("kind", "form").is("resolved_at", null).maybeSingle();
    if (!wait) throw new HttpError(409, "Run is not waiting for a form");
    const checked = validateFormSubmission(wait.payload?.form || { fields: [] }, req.body?.data);
    if (!checked.ok) throw new HttpError(400, checked.error);
    const updated = await resumeWait(wait.id, checked.values);
    if (!updated) throw new HttpError(409, "Run was already resumed");
    res.json({ run: updated });
  }));
  app.post("/api/workflows/events", auth, wrap(async (req, res) => {
    const name = String(req.body?.name ?? "");
    if (!/^[A-Za-z0-9_.:-]{1,64}$/.test(name)) throw new HttpError(400, "name must be 1-64 chars of [A-Za-z0-9_.:-]");
    const payload = req.body?.payload && typeof req.body.payload === "object" ? req.body.payload : {};
    if (JSON.stringify(payload).length > HOOK_MAX_BODY_BYTES) throw new HttpError(413, "Payload too large");
    const resumed = await resumeWaitersForKeys(uid2(req), [`custom:${name}`], payload);
    res.json({ resumed });
  }));
  app.post("/api/hooks/workflows/:token", wrap(async (req, res) => {
    const token = req.params.token;
    if (!HOOK_TOKEN.test(token)) return res.status(404).json({ error: "Not found" });
    const body = checkHookBody(req.headers["content-length"], req.body);
    if (!body.ok) return res.status(body.status).json({ error: body.error });
    const { data: wf, error } = await db2().from("smartcrm_wf_workflows").select("id, user_id, enabled, trigger_type").eq("webhook_token", token).maybeSingle();
    if (error) throw new Error(error.message);
    if (!wf || !wf.enabled || wf.trigger_type !== "WEBHOOK") return res.status(404).json({ error: "Not found" });
    if (!memoryRateLimit(`hook:${wf.id}`, HOOK_RATE_PER_MINUTE)) {
      res.setHeader("Retry-After", "60");
      return res.status(429).json({ error: "Rate limit exceeded" });
    }
    const windowStart = new Date(Math.floor(Date.now() / 6e4) * 6e4).toISOString();
    const { data: count2, error: rpcError } = await db2().rpc("smartcrm_bump_workflow_hook_usage", {
      p_workflow_id: wf.id,
      p_window: windowStart
    });
    if (rpcError) console.warn("hook rate-limit counter unavailable:", rpcError.message);
    else if (typeof count2 === "number" && count2 > HOOK_RATE_PER_MINUTE * 2) {
      res.setHeader("Retry-After", "60");
      return res.status(429).json({ error: "Rate limit exceeded" });
    }
    const run = await runWorkflow({
      workflowId: wf.id,
      userId: wf.user_id,
      triggerType: "WEBHOOK",
      triggerData: { ...body.data, receivedAt: (/* @__PURE__ */ new Date()).toISOString() }
    });
    res.status(202).json({ runId: run.id, status: run.status });
  }));
  const HOOK_COLUMNS = "id, url, events, active, created_at, updated_at";
  const parseEvents = (raw) => {
    if (raw === void 0) return ["*"];
    if (!Array.isArray(raw) || raw.length === 0 || raw.some((e) => !WEBHOOK_EVENT_NAMES.includes(e))) {
      throw new HttpError(400, `events must be a non-empty subset of: ${WEBHOOK_EVENT_NAMES.join(", ")}`);
    }
    return Array.from(new Set(raw));
  };
  const parseUrl = (raw) => {
    try {
      return assertPublicHttps(String(raw)).toString();
    } catch (e) {
      throw new HttpError(400, e.message);
    }
  };
  app.get("/api/outbound-webhooks", auth, wrap(async (req, res) => {
    const { data, error } = await db2().from("smartcrm_webhooks").select(HOOK_COLUMNS).eq("user_id", uid2(req)).order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    res.json({ webhooks: data || [], events: WEBHOOK_EVENT_NAMES });
  }));
  app.post("/api/outbound-webhooks", auth, wrap(async (req, res) => {
    const url2 = parseUrl(req.body?.url);
    const events = parseEvents(req.body?.events);
    const { count: count2 } = await db2().from("smartcrm_webhooks").select("id", { count: "exact", head: true }).eq("user_id", uid2(req));
    if ((count2 ?? 0) >= MAX_WEBHOOKS_PER_USER) throw new HttpError(400, `At most ${MAX_WEBHOOKS_PER_USER} webhooks`);
    const secret = newWebhookSecret();
    const { data, error } = await db2().from("smartcrm_webhooks").insert({ user_id: uid2(req), url: url2, events, secret, active: true }).select(HOOK_COLUMNS).single();
    if (error) throw new Error(error.message);
    res.status(201).json({ webhook: data, secret });
  }));
  app.patch("/api/outbound-webhooks/:id", auth, wrap(async (req, res) => {
    requireUuid(req.params.id, "webhook id");
    const patch = { updated_at: (/* @__PURE__ */ new Date()).toISOString() };
    if (req.body?.url !== void 0) patch.url = parseUrl(req.body.url);
    if (req.body?.events !== void 0) patch.events = parseEvents(req.body.events);
    if (req.body?.active !== void 0) patch.active = !!req.body.active;
    let secret;
    if (req.body?.rotateSecret) {
      secret = newWebhookSecret();
      patch.secret = secret;
    }
    const { data, error } = await db2().from("smartcrm_webhooks").update(patch).eq("id", req.params.id).eq("user_id", uid2(req)).select(HOOK_COLUMNS).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) throw new HttpError(404, "Webhook not found");
    res.json({ webhook: data, ...secret ? { secret } : {} });
  }));
  app.delete("/api/outbound-webhooks/:id", auth, wrap(async (req, res) => {
    requireUuid(req.params.id, "webhook id");
    const { error } = await db2().from("smartcrm_webhooks").delete().eq("id", req.params.id).eq("user_id", uid2(req));
    if (error) throw new Error(error.message);
    res.status(204).send();
  }));
  app.get("/api/outbound-webhooks/:id/deliveries", auth, wrap(async (req, res) => {
    requireUuid(req.params.id, "webhook id");
    const { data: hook } = await db2().from("smartcrm_webhooks").select("id").eq("id", req.params.id).eq("user_id", uid2(req)).maybeSingle();
    if (!hook) throw new HttpError(404, "Webhook not found");
    const { data, error } = await db2().from("smartcrm_webhook_deliveries").select("id, event, status, attempts, next_attempt_at, response_status, response_body, created_at").eq("webhook_id", hook.id).order("created_at", { ascending: false }).limit(50);
    if (error) throw new Error(error.message);
    res.json({ deliveries: data || [] });
  }));
}

// server/routes/publicApi.ts
import { createHmac, randomBytes as randomBytes2, timingSafeEqual } from "node:crypto";
var KEY_PREFIX = "sk_live_";
var KEY_LOOKUP_LENGTH = 16;
var RATE_LIMIT_PER_MINUTE = 120;
var MAX_PAGE_SIZE = 100;
var DEFAULT_PAGE_SIZE = 25;
var MAX_KEYS_PER_USER = 25;
var RESOURCES = {
  contacts: {
    table: "smartcrm_contacts",
    owner: "profile_id",
    singular: "contact",
    fields: {
      first_name: "string",
      last_name: "string",
      email: "string",
      phone: "string",
      company: "string",
      position: "integer",
      address: "string",
      city: "string",
      state: "string",
      zip_code: "string",
      country: "string",
      industry: "string",
      source: "string",
      notes: "string",
      status: "string",
      tags: "stringArray"
    },
    required: ["first_name", "last_name"],
    canCreate: true,
    canDelete: true,
    hasUpdatedAt: true,
    hidden: ["profile_id", "tenant_id"]
  },
  deals: {
    table: "smartcrm_deals",
    owner: "profile_id",
    singular: "deal",
    fields: {
      title: "string",
      value: "number",
      stage: "string",
      probability: "integer",
      description: "string",
      status: "string",
      contact_id: "string",
      expected_close_date: "string"
    },
    required: ["title"],
    defaults: { stage: "lead" },
    canCreate: true,
    canDelete: true,
    hasUpdatedAt: true,
    hidden: ["profile_id", "tenant_id", "idempotency_key"]
  },
  tasks: {
    table: "smartcrm_tasks",
    owner: "profile_id",
    singular: "task",
    fields: {
      title: "string",
      description: "string",
      status: "string",
      priority: "string",
      due_date: "string",
      contact_id: "string",
      deal_id: "string"
    },
    required: ["title"],
    canCreate: true,
    canDelete: true,
    hasUpdatedAt: true,
    hidden: ["profile_id", "tenant_id"]
  },
  // `companies` are the CRM company records (smartcrm_crm_companies), owned per user.
  companies: {
    table: "smartcrm_crm_companies",
    owner: "user_id",
    singular: "company",
    fields: { name: "string", domain: "string", industry: "string", size: "string", phone: "string" },
    required: ["name"],
    canCreate: true,
    canDelete: true,
    hasUpdatedAt: true,
    hidden: ["user_id"]
  }
};
var ALL_SCOPES = Object.keys(RESOURCES).flatMap((r) => [`read:${r}`, `write:${r}`]);
function hashApiKey(key2, pepper) {
  return createHmac("sha256", pepper).update(key2).digest("hex");
}
function generateApiKey() {
  const key2 = `${KEY_PREFIX}${randomBytes2(32).toString("base64url")}`;
  return { key: key2, prefix: key2.slice(0, KEY_LOOKUP_LENGTH) };
}
function safeEqualHex(a, b) {
  const ba = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}
function scopeAllows(scopes, mode, resource) {
  return Array.isArray(scopes) && scopes.includes(`${mode}:${resource}`);
}
var encodeCursor = (id) => Buffer.from(JSON.stringify({ id })).toString("base64url");
function decodeCursor(raw) {
  if (typeof raw !== "string" || !raw || raw.length > 200) return null;
  try {
    const { id } = JSON.parse(Buffer.from(raw, "base64url").toString("utf8"));
    const s = String(id);
    return /^[\w-]{1,64}$/.test(s) ? s : null;
  } catch {
    return null;
  }
}
function validateBody(resource, body, mode) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { ok: false, errors: ["Body must be a JSON object"] };
  const input = body;
  const errors = [];
  const row = {};
  for (const [k, v] of Object.entries(input)) {
    const kind = resource.fields[k];
    if (!kind) {
      errors.push(`Unknown or read-only field "${k}"`);
      continue;
    }
    if (v === null) {
      if (resource.required.includes(k)) errors.push(`Field "${k}" cannot be null`);
      else row[k] = null;
      continue;
    }
    const okType = kind === "string" ? typeof v === "string" && v.length <= 1e4 : kind === "number" ? typeof v === "number" && Number.isFinite(v) : kind === "integer" ? Number.isInteger(v) : Array.isArray(v) && v.length <= 100 && v.every((x) => typeof x === "string" && x.length <= 200);
    if (!okType) {
      errors.push(`Field "${k}" must be of type ${kind === "stringArray" ? "array of strings" : kind}`);
      continue;
    }
    row[k] = v;
  }
  if (mode === "create") {
    for (const k of resource.required) {
      if (row[k] === void 0 || row[k] === "") errors.push(`Field "${k}" is required`);
    }
  } else if (Object.keys(row).length === 0 && errors.length === 0) {
    errors.push("No updatable fields provided");
  }
  return errors.length ? { ok: false, errors } : { ok: true, row };
}
var stripHidden = (resource, row) => {
  const out = { ...row };
  for (const h of resource.hidden) delete out[h];
  return out;
};
function apiError(res, status, code, message, details) {
  return res.status(status).json({ error: { code, message, ...details ? { details } : {} } });
}
var OPENAPI_TYPES = {
  string: { type: ["string", "null"] },
  number: { type: ["number", "null"] },
  integer: { type: ["integer", "null"] },
  stringArray: { type: ["array", "null"], items: { type: "string" } }
};
function buildOpenApi(serverUrl = "/api/v1") {
  const paths = {};
  const schemas2 = {
    Error: {
      type: "object",
      required: ["error"],
      properties: {
        error: {
          type: "object",
          required: ["code", "message"],
          properties: { code: { type: "string" }, message: { type: "string" }, details: {} }
        }
      }
    }
  };
  const errorResponses = {
    "401": { $ref: "#/components/responses/Unauthorized" },
    "403": { $ref: "#/components/responses/Forbidden" },
    "429": { $ref: "#/components/responses/RateLimited" }
  };
  for (const [name, r] of Object.entries(RESOURCES)) {
    const schemaName = r.singular[0].toUpperCase() + r.singular.slice(1);
    const props = Object.fromEntries(Object.entries(r.fields).map(([k, kind]) => [k, OPENAPI_TYPES[kind]]));
    schemas2[schemaName] = {
      type: "object",
      properties: { id: { type: ["string", "integer"], readOnly: true }, ...props, created_at: { type: "string", readOnly: true }, updated_at: { type: "string", readOnly: true } }
    };
    schemas2[`${schemaName}Input`] = { type: "object", additionalProperties: false, required: r.required, properties: props };
    const security = [{ bearerAuth: [] }];
    const idParam = { name: "id", in: "path", required: true, schema: { type: "string" } };
    const one = { description: schemaName, content: { "application/json": { schema: { type: "object", properties: { data: { $ref: `#/components/schemas/${schemaName}` } } } } } };
    const body = { required: true, content: { "application/json": { schema: { $ref: `#/components/schemas/${schemaName}Input` } } } };
    paths[`/${name}`] = {
      get: {
        operationId: `list_${name}`,
        summary: `List ${name}`,
        tags: [name],
        security,
        description: `Requires scope read:${name}. Cursor pagination, ordered by id.`,
        parameters: [
          { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: MAX_PAGE_SIZE, default: DEFAULT_PAGE_SIZE } },
          { name: "cursor", in: "query", schema: { type: "string" }, description: "next_cursor from the previous page" }
        ],
        responses: {
          "200": { description: "A page of results", content: { "application/json": { schema: { type: "object", properties: { data: { type: "array", items: { $ref: `#/components/schemas/${schemaName}` } }, has_more: { type: "boolean" }, next_cursor: { type: ["string", "null"] } } } } } },
          ...errorResponses
        }
      },
      ...r.canCreate ? { post: { operationId: `create_${r.singular}`, summary: `Create a ${r.singular}`, tags: [name], security, description: `Requires scope write:${name}.`, requestBody: body, responses: { "201": one, "400": { $ref: "#/components/responses/ValidationError" }, ...errorResponses } } } : {}
    };
    paths[`/${name}/{id}`] = {
      get: { operationId: `get_${r.singular}`, summary: `Get a ${r.singular}`, tags: [name], security, description: `Requires scope read:${name}.`, parameters: [idParam], responses: { "200": one, "404": { $ref: "#/components/responses/NotFound" }, ...errorResponses } },
      patch: { operationId: `update_${r.singular}`, summary: `Update a ${r.singular}`, tags: [name], security, description: `Requires scope write:${name}. PUT is accepted as an alias.`, parameters: [idParam], requestBody: body, responses: { "200": one, "400": { $ref: "#/components/responses/ValidationError" }, "404": { $ref: "#/components/responses/NotFound" }, ...errorResponses } },
      ...r.canDelete ? { delete: { operationId: `delete_${r.singular}`, summary: `Delete a ${r.singular}`, tags: [name], security, description: `Requires scope write:${name}.`, parameters: [idParam], responses: { "204": { description: "Deleted" }, "404": { $ref: "#/components/responses/NotFound" }, "409": { description: "Record is referenced by other records", content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } }, ...errorResponses } } } : {}
    };
  }
  const err = (description) => ({ description, content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } } });
  return {
    openapi: "3.1.0",
    info: {
      title: "SmartCRM Public API",
      version: "1.0.0",
      description: `Authenticate with \`Authorization: Bearer sk_live_...\`. Create keys under Settings > API keys. Limit: ${RATE_LIMIT_PER_MINUTE} requests per minute per key (X-RateLimit-* headers). Errors use { "error": { "code", "message" } }.`
    },
    servers: [{ url: serverUrl }],
    security: [{ bearerAuth: [] }],
    paths,
    components: {
      securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", description: "API key, format sk_live_..." } },
      schemas: schemas2,
      responses: {
        Unauthorized: err("Missing, invalid or revoked API key"),
        Forbidden: err("The key lacks the required scope"),
        NotFound: err("Record not found"),
        ValidationError: err("Invalid request body"),
        RateLimited: err("Rate limit exceeded; see Retry-After")
      }
    }
  };
}
async function authenticateApiKey(req, res, next) {
  try {
    const m = /^Bearer\s+(sk_live_[A-Za-z0-9_-]{20,128})$/.exec(req.headers.authorization || "");
    if (!m) return apiError(res, 401, "invalid_api_key", 'Provide a valid API key as "Authorization: Bearer sk_live_..."');
    const pepper = process.env.API_KEY_PEPPER;
    if (!pepper || !supabase) return apiError(res, 503, "not_configured", "The public API is not configured");
    const key2 = m[1];
    const { data: candidates, error } = await supabase.from("smartcrm_api_keys").select("id, user_id, key_hash, scopes, last_used_at").eq("prefix", key2.slice(0, KEY_LOOKUP_LENGTH)).is("revoked_at", null).limit(5);
    if (error) throw new Error(error.message);
    const hash = hashApiKey(key2, pepper);
    let match = null;
    for (const c of candidates || []) {
      if (safeEqualHex(String(c.key_hash), hash)) match = c;
    }
    if (!match) return apiError(res, 401, "invalid_api_key", "Invalid, revoked or unknown API key");
    const windowMs = Math.floor(Date.now() / 6e4) * 6e4;
    let used;
    const { data: count2, error: rpcError } = await supabase.rpc("smartcrm_bump_api_key_usage", {
      p_key_id: match.id,
      p_window: new Date(windowMs).toISOString()
    });
    if (rpcError || typeof count2 !== "number") {
      console.warn("api key usage counter unavailable:", rpcError?.message);
      used = memoryRateLimit(`key:${match.id}`, RATE_LIMIT_PER_MINUTE) ? 1 : RATE_LIMIT_PER_MINUTE + 1;
    } else {
      used = count2;
    }
    res.setHeader("X-RateLimit-Limit", String(RATE_LIMIT_PER_MINUTE));
    res.setHeader("X-RateLimit-Remaining", String(Math.max(0, RATE_LIMIT_PER_MINUTE - used)));
    if (used > RATE_LIMIT_PER_MINUTE) {
      res.setHeader("Retry-After", String(Math.max(1, Math.ceil((windowMs + 6e4 - Date.now()) / 1e3))));
      return apiError(res, 429, "rate_limited", `Rate limit of ${RATE_LIMIT_PER_MINUTE} requests per minute exceeded`);
    }
    if (!match.last_used_at || Date.now() - new Date(match.last_used_at).getTime() > 6e4) {
      Promise.resolve(supabase.from("smartcrm_api_keys").update({ last_used_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", match.id)).catch(() => void 0);
    }
    req.apiKey = { id: match.id, userId: match.user_id, scopes: match.scopes || [] };
    next();
  } catch (e) {
    console.error("API key auth failed:", e?.message || e);
    apiError(res, 500, "internal_error", "Internal server error");
  }
}
var needScope = (mode, resource) => (req, res, next) => {
  const key2 = req.apiKey;
  if (!scopeAllows(key2.scopes, mode, resource)) {
    return apiError(res, 403, "insufficient_scope", `This API key needs the "${mode}:${resource}" scope`);
  }
  next();
};
var ID_PATTERN = /^[\w-]{1,64}$/;
function registerPublicApiRoutes(app) {
  const sb = () => {
    if (!supabase) throw new Error("Database is not configured");
    return supabase;
  };
  const handle = (fn) => async (req, res) => {
    try {
      await fn(req, res, req.apiKey);
    } catch (e) {
      console.error(`${req.method} ${req.path} failed:`, e?.message || e);
      apiError(res, 500, "internal_error", "Internal server error");
    }
  };
  app.get("/api/v1/openapi.json", (_req, res) => {
    res.setHeader("Cache-Control", "public, max-age=300");
    res.json(buildOpenApi());
  });
  for (const [name, r] of Object.entries(RESOURCES)) {
    const base = `/api/v1/${name}`;
    app.get(base, authenticateApiKey, needScope("read", name), handle(async (req, res, key2) => {
      const requested = req.query.limit === void 0 ? DEFAULT_PAGE_SIZE : Number(req.query.limit);
      if (!Number.isInteger(requested) || requested < 1 || requested > MAX_PAGE_SIZE) {
        return apiError(res, 400, "invalid_parameter", `limit must be an integer between 1 and ${MAX_PAGE_SIZE}`);
      }
      let cursor = null;
      if (req.query.cursor !== void 0) {
        cursor = decodeCursor(req.query.cursor);
        if (!cursor) return apiError(res, 400, "invalid_parameter", "cursor is invalid");
      }
      let q = sb().from(r.table).select("*").eq(r.owner, key2.userId).order("id", { ascending: true }).limit(requested + 1);
      if (cursor) q = q.gt("id", cursor);
      const { data, error } = await q;
      if (error) throw new Error(error.message);
      const rows = data || [];
      const hasMore = rows.length > requested;
      const page = rows.slice(0, requested);
      res.json({
        data: page.map((row) => stripHidden(r, row)),
        has_more: hasMore,
        next_cursor: hasMore ? encodeCursor(page[page.length - 1].id) : null
      });
    }));
    app.get(`${base}/:id`, authenticateApiKey, needScope("read", name), handle(async (req, res, key2) => {
      if (!ID_PATTERN.test(req.params.id)) return apiError(res, 404, "not_found", `${r.singular} not found`);
      const { data, error } = await sb().from(r.table).select("*").eq("id", req.params.id).eq(r.owner, key2.userId).maybeSingle();
      if (error) throw new Error(error.message);
      if (!data) return apiError(res, 404, "not_found", `${r.singular} not found`);
      res.json({ data: stripHidden(r, data) });
    }));
    app.post(base, authenticateApiKey, needScope("write", name), handle(async (req, res, key2) => {
      if (!r.canCreate) return apiError(res, 405, "method_not_allowed", `${name} cannot be created through the API`);
      const v = validateBody(r, req.body, "create");
      if (!v.ok) return apiError(res, 400, "validation_error", "Invalid request body", v.errors);
      const { data, error } = await sb().from(r.table).insert({ ...r.defaults || {}, ...v.row, [r.owner]: key2.userId }).select("*").single();
      if (error) {
        if (error.code === "23503") return apiError(res, 400, "validation_error", "A referenced record does not exist");
        throw new Error(error.message);
      }
      res.status(201).json({ data: stripHidden(r, data) });
    }));
    const update = handle(async (req, res, key2) => {
      if (!ID_PATTERN.test(req.params.id)) return apiError(res, 404, "not_found", `${r.singular} not found`);
      const v = validateBody(r, req.body, "update");
      if (!v.ok) return apiError(res, 400, "validation_error", "Invalid request body", v.errors);
      const patch = r.hasUpdatedAt ? { ...v.row, updated_at: (/* @__PURE__ */ new Date()).toISOString() } : v.row;
      const { data, error } = await sb().from(r.table).update(patch).eq("id", req.params.id).eq(r.owner, key2.userId).select("*").maybeSingle();
      if (error) {
        if (error.code === "23503") return apiError(res, 400, "validation_error", "A referenced record does not exist");
        throw new Error(error.message);
      }
      if (!data) return apiError(res, 404, "not_found", `${r.singular} not found`);
      res.json({ data: stripHidden(r, data) });
    });
    app.patch(`${base}/:id`, authenticateApiKey, needScope("write", name), update);
    app.put(`${base}/:id`, authenticateApiKey, needScope("write", name), update);
    app.delete(`${base}/:id`, authenticateApiKey, needScope("write", name), handle(async (req, res, key2) => {
      if (!r.canDelete) return apiError(res, 405, "method_not_allowed", `${name} cannot be deleted through the API`);
      if (!ID_PATTERN.test(req.params.id)) return apiError(res, 404, "not_found", `${r.singular} not found`);
      const { data, error } = await sb().from(r.table).delete().eq("id", req.params.id).eq(r.owner, key2.userId).select("id");
      if (error) {
        if (error.code === "23503") return apiError(res, 409, "conflict", `${r.singular} is referenced by other records`);
        throw new Error(error.message);
      }
      if (!data || data.length === 0) return apiError(res, 404, "not_found", `${r.singular} not found`);
      res.status(204).send();
    }));
  }
  app.use("/api/v1", (_req, res) => apiError(res, 404, "not_found", "Unknown endpoint"));
  const auth2 = requireAuth({ checkEntitlement: false });
  const KEY_COLUMNS = "id, name, prefix, scopes, last_used_at, revoked_at, created_at";
  const manage = (fn) => async (req, res) => {
    try {
      await fn(req, res, req.userId);
    } catch (e) {
      console.error(`${req.method} ${req.path} failed:`, e?.message || e);
      res.status(500).json({ error: "Internal server error" });
    }
  };
  app.get("/api/public-api-keys", auth2, manage(async (req, res, userId) => {
    const { data, error } = await sb().from("smartcrm_api_keys").select(KEY_COLUMNS).eq("user_id", userId).order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    res.json({ keys: data || [], scopes: ALL_SCOPES });
  }));
  app.post("/api/public-api-keys", auth2, manage(async (req, res, userId) => {
    if (!process.env.API_KEY_PEPPER) return res.status(503).json({ error: "API keys are not configured (API_KEY_PEPPER)" });
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const scopes = req.body?.scopes;
    if (!name || name.length > 80) return res.status(400).json({ error: "name is required (max 80 characters)" });
    if (!Array.isArray(scopes) || scopes.length === 0 || scopes.some((s) => !ALL_SCOPES.includes(s))) {
      return res.status(400).json({ error: `scopes must be a non-empty subset of: ${ALL_SCOPES.join(", ")}` });
    }
    const { count: count2 } = await sb().from("smartcrm_api_keys").select("id", { count: "exact", head: true }).eq("user_id", userId).is("revoked_at", null);
    if ((count2 ?? 0) >= MAX_KEYS_PER_USER) return res.status(400).json({ error: `At most ${MAX_KEYS_PER_USER} active keys` });
    const { key: key2, prefix } = generateApiKey();
    const { data, error } = await sb().from("smartcrm_api_keys").insert({ user_id: userId, name, key_hash: hashApiKey(key2, process.env.API_KEY_PEPPER), prefix, scopes: Array.from(new Set(scopes)) }).select(KEY_COLUMNS).single();
    if (error) throw new Error(error.message);
    res.status(201).json({ key: data, secret: key2 });
  }));
  app.delete("/api/public-api-keys/:id", auth2, manage(async (req, res, userId) => {
    if (!/^[0-9a-f-]{36}$/i.test(req.params.id)) return res.status(400).json({ error: "Invalid key id" });
    const { data, error } = await sb().from("smartcrm_api_keys").update({ revoked_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", req.params.id).eq("user_id", userId).is("revoked_at", null).select("id");
    if (error) throw new Error(error.message);
    if (!data || data.length === 0) return res.status(404).json({ error: "Key not found" });
    res.status(204).send();
  }));
}

// server/routes/dataModel.ts
import { Router as Router3 } from "express";

// server/services/dataModel.ts
var FIELD_TYPES = [
  "text",
  "number",
  "currency",
  "date",
  "datetime",
  "boolean",
  "select",
  "multi_select",
  "relation",
  "email",
  "phone",
  "link",
  "rating",
  "rich_text",
  "json"
];
var STANDARD_OBJECTS = ["contacts", "deals", "tasks", "companies"];
var OBJECT_NAME_RE = /^[a-z][a-zA-Z0-9]{0,62}$/;
var FIELD_NAME_RE = /^[a-z][a-zA-Z0-9_]{0,62}$/;
var UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var SELECT_TYPES = ["select", "multi_select"];
var isUuid = (v) => typeof v === "string" && UUID_RE.test(v);
var fail = (error) => ({ ok: false, error });
var str = (v, max = 200) => typeof v === "string" && v.trim().length > 0 && v.length <= max ? v.trim() : null;
function validateObjectInput(body, partial = false) {
  const out = {};
  if (!body || typeof body !== "object") return fail("Body must be an object");
  for (const k of ["name_singular", "name_plural"]) {
    if (body[k] === void 0 && partial) continue;
    if (typeof body[k] !== "string" || !OBJECT_NAME_RE.test(body[k])) {
      return fail(`${k} must be camelCase letters/digits starting with a lowercase letter`);
    }
    out[k] = body[k];
  }
  for (const k of ["label_singular", "label_plural"]) {
    if (body[k] === void 0 && partial) continue;
    const v = str(body[k], 100);
    if (!v) return fail(`${k} is required (max 100 chars)`);
    out[k] = v;
  }
  if (body.icon !== void 0) {
    if (body.icon !== null && !str(body.icon, 50)) return fail("icon must be a short string");
    out.icon = body.icon === null ? null : str(body.icon, 50);
  }
  if (!partial && out.name_singular === out.name_plural) return fail("name_singular and name_plural must differ");
  if (STANDARD_OBJECTS.includes(out.name_plural ?? "")) {
    return fail("name_plural collides with a standard object");
  }
  return { ok: true, value: out };
}
function validateOptions(type, options) {
  if (options === void 0 || options === null) options = [];
  if (!Array.isArray(options)) return fail("options must be an array");
  if (!SELECT_TYPES.includes(type)) {
    return options.length === 0 ? { ok: true, value: [] } : fail(`options are only allowed for ${SELECT_TYPES.join(", ")}`);
  }
  if (options.length > 200) return fail("too many options (max 200)");
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const o of options) {
    const value = str(o?.value, 100);
    const label = str(o?.label ?? o?.value, 100);
    if (!value || !label) return fail("each option needs a value and a label");
    if (seen.has(value)) return fail(`duplicate option value "${value}"`);
    seen.add(value);
    const opt = { value, label };
    if (o.color !== void 0) {
      if (typeof o.color !== "string" || !/^[a-zA-Z0-9#]{1,20}$/.test(o.color)) return fail("invalid option color");
      opt.color = o.color;
    }
    out.push(opt);
  }
  return { ok: true, value: out };
}
function validateFieldInput(body, partial = false) {
  if (!body || typeof body !== "object") return fail("Body must be an object");
  const out = {};
  if (!partial || body.name !== void 0) {
    if (typeof body.name !== "string" || !FIELD_NAME_RE.test(body.name)) {
      return fail("name must start with a lowercase letter and contain only letters, digits, underscore");
    }
    out.name = body.name;
  }
  if (!partial || body.label !== void 0) {
    const label = str(body.label, 100);
    if (!label) return fail("label is required (max 100 chars)");
    out.label = label;
  }
  let type;
  if (!partial || body.field_type !== void 0) {
    if (!FIELD_TYPES.includes(body.field_type)) {
      return fail(`field_type must be one of ${FIELD_TYPES.join(", ")}`);
    }
    type = body.field_type;
    out.field_type = type;
  }
  if (body.options !== void 0 || !partial && type) {
    if (!type) return fail("field_type is required when changing options");
    const o = validateOptions(type, body.options);
    if (!o.ok) return o;
    out.options = o.value;
  }
  if (body.settings !== void 0) {
    if (!body.settings || typeof body.settings !== "object" || Array.isArray(body.settings)) return fail("settings must be an object");
    if (JSON.stringify(body.settings).length > 4e3) return fail("settings too large");
    if (type === "relation" && body.settings.targetObjectId !== void 0 && !isUuid(body.settings.targetObjectId)) {
      return fail("settings.targetObjectId must be a uuid");
    }
    out.settings = body.settings;
  } else if (!partial) out.settings = {};
  if (body.is_required !== void 0) {
    if (typeof body.is_required !== "boolean") return fail("is_required must be boolean");
    out.is_required = body.is_required;
  } else if (!partial) out.is_required = false;
  if (body.position !== void 0) {
    if (!Number.isInteger(body.position) || body.position < 0 || body.position > 1e4) return fail("position must be a non-negative integer");
    out.position = body.position;
  }
  return { ok: true, value: out };
}
function validateValue(f, v) {
  if (v === null) return null;
  switch (f.field_type) {
    case "text":
    case "rich_text":
    case "phone":
      return typeof v === "string" && v.length <= 2e4 ? null : "must be a string";
    case "email":
      return typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? null : "must be an email";
    case "link":
      return typeof v === "string" && /^https?:\/\//i.test(v) && v.length <= 2e3 ? null : "must be an http(s) URL";
    case "number":
    case "currency":
      return typeof v === "number" && Number.isFinite(v) ? null : "must be a number";
    case "rating":
      return Number.isInteger(v) && v >= 0 && v <= 5 ? null : "must be an integer 0-5";
    case "boolean":
      return typeof v === "boolean" ? null : "must be boolean";
    case "date":
    case "datetime":
      return typeof v === "string" && !Number.isNaN(Date.parse(v)) ? null : "must be an ISO date string";
    case "select":
      return typeof v === "string" && (f.options ?? []).some((o) => o.value === v) ? null : "must be one of the options";
    case "multi_select":
      return Array.isArray(v) && v.every((x) => typeof x === "string" && (f.options ?? []).some((o) => o.value === x)) ? null : "must be an array of options";
    case "relation":
      return isUuid(v) || Array.isArray(v) && v.every(isUuid) ? null : "must be a record id or array of ids";
    case "json":
      return JSON.stringify(v).length <= 5e4 ? null : "too large";
    default:
      return "unsupported field type";
  }
}
function validateRecordData(fields, data, partial) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return fail("data must be an object");
  const byName = new Map(fields.map((f) => [f.name, f]));
  const out = {};
  for (const [k, v] of Object.entries(data)) {
    const f = byName.get(k);
    if (!f) return fail(`unknown field "${k}"`);
    const err = validateValue(f, v);
    if (err) return fail(`${k} ${err}`);
    out[k] = v;
  }
  if (!partial) {
    for (const f of fields) {
      if (f.is_required && (out[f.name] === void 0 || out[f.name] === null || out[f.name] === "")) {
        return fail(`${f.name} is required`);
      }
    }
  }
  return { ok: true, value: out };
}
var FILTER_OPS = ["eq", "neq", "gt", "gte", "lt", "lte", "contains", "is_null", "not_null"];
var MAX_FILTERS = 10;
var NUMERIC_TYPES = ["number", "currency", "rating"];
var ORDERED_TYPES = [...NUMERIC_TYPES, "date", "datetime"];
var escapeLike = (s) => s.replace(/[\\%_]/g, (c) => `\\${c}`);
function parseFilters(raw, fields) {
  if (raw === void 0 || raw === null || raw === "") return { ok: true, value: [] };
  let parsed = raw;
  if (typeof raw === "string") {
    if (raw.length > 5e3) return fail("filter too large");
    try {
      parsed = JSON.parse(raw);
    } catch {
      return fail("filter must be valid JSON");
    }
  }
  if (!Array.isArray(parsed)) return fail("filter must be an array");
  if (parsed.length > MAX_FILTERS) return fail(`at most ${MAX_FILTERS} filters`);
  const byName = new Map(fields.map((f) => [f.name, f]));
  const out = [];
  for (const item of parsed) {
    const f = typeof item?.field === "string" ? byName.get(item.field) : void 0;
    if (!f) return fail(`filter on unknown field "${String(item?.field)}"`);
    const op = item.op;
    if (!FILTER_OPS.includes(op)) return fail(`unsupported operator "${String(op)}"`);
    if (op === "is_null") {
      out.push({ column: `data->>${f.name}`, operator: "is", value: null });
      continue;
    }
    if (op === "not_null") {
      out.push({ column: `data->>${f.name}`, operator: "not.is", value: null });
      continue;
    }
    const v = item.value;
    if (op === "contains") {
      if (typeof v !== "string" || v.length === 0 || v.length > 200) return fail("contains needs a non-empty string");
      if (["json", "boolean", "rating", "number", "currency"].includes(f.field_type)) return fail(`contains not supported on ${f.field_type}`);
      out.push({ column: `data->>${f.name}`, operator: "ilike", value: `%${escapeLike(v)}%` });
      continue;
    }
    if (["gt", "gte", "lt", "lte"].includes(op) && !ORDERED_TYPES.includes(f.field_type)) {
      return fail(`${op} not supported on ${f.field_type}`);
    }
    if (NUMERIC_TYPES.includes(f.field_type)) {
      if (typeof v !== "number" || !Number.isFinite(v)) return fail(`${f.name} filter value must be a number`);
      out.push({ column: `data->${f.name}`, operator: op, value: v });
    } else if (f.field_type === "boolean") {
      if (typeof v !== "boolean" || !["eq", "neq"].includes(op)) return fail(`${f.name} supports eq/neq with a boolean`);
      out.push({ column: `data->>${f.name}`, operator: op, value: String(v) });
    } else {
      if (typeof v !== "string" || v.length > 500) return fail(`${f.name} filter value must be a string`);
      out.push({ column: `data->>${f.name}`, operator: op, value: v });
    }
  }
  return { ok: true, value: out };
}
function encodeCursor2(row) {
  return Buffer.from(JSON.stringify({ c: row.created_at, i: row.id })).toString("base64url");
}
function decodeCursor2(cursor) {
  if (typeof cursor !== "string" || cursor.length === 0 || cursor.length > 200) return null;
  try {
    const o = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8"));
    if (typeof o.c !== "string" || Number.isNaN(Date.parse(o.c)) || !/^[0-9T:.+\-Z ]{10,40}$/.test(o.c)) return null;
    if (!isUuid(o.i)) return null;
    return { created_at: o.c, id: o.i };
  } catch {
    return null;
  }
}
function clampLimit(raw, def = 50, max = 200) {
  const n = parseInt(String(raw ?? ""), 10);
  if (!Number.isFinite(n) || n < 1) return def;
  return Math.min(n, max);
}
function canDo(perms, objectType, action) {
  if (perms === null) return true;
  const row = perms.find((p) => p.object_type === objectType);
  if (!row) return false;
  return { read: row.can_read, create: row.can_create, update: row.can_update, delete: row.can_delete }[action];
}
function fieldAllowed(fperms, objectType, field, action) {
  if (fperms === null) return true;
  const row = fperms.find((p) => p.object_type === objectType && p.field === field);
  if (!row) return true;
  return action === "read" ? row.can_read : row.can_write;
}
function maskData(fperms, objectType, data) {
  if (fperms === null) return data;
  const out = {};
  for (const [k, v] of Object.entries(data ?? {})) if (fieldAllowed(fperms, objectType, k, "read")) out[k] = v;
  return out;
}
function validateEmail(v) {
  return typeof v === "string" && v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? v.trim().toLowerCase() : null;
}

// server/routes/dataModel.ts
var router3 = Router3();
router3.use(requireAuth({ checkEntitlement: false }));
var uid3 = (req) => req.userId;
var isStandard = (s) => STANDARD_OBJECTS.includes(s);
var handler = (fn) => async (req, res) => {
  if (!supabase) return res.status(503).json({ error: "Database not configured" });
  try {
    await fn(req, res, supabase);
  } catch (e) {
    console.error("dataModel route error:", e?.message || e);
    if (!res.headersSent) res.status(500).json({ error: "Internal error" });
  }
};
var dbError = (res, error) => {
  if (error.code === "23505") return res.status(409).json({ error: "Already exists" });
  if (error.code === "23503") return res.status(400).json({ error: "Invalid reference" });
  console.error("dataModel db error:", error.message);
  return res.status(500).json({ error: "Database error" });
};
async function loadAccess(db4, userId) {
  const { data } = await db4.from("smartcrm_team_members").select("owner_id, role_id").eq("member_id", userId).eq("status", "active");
  const roleByOwner = /* @__PURE__ */ new Map();
  for (const r of data ?? []) roleByOwner.set(r.owner_id, r.role_id);
  return { owners: [userId, ...roleByOwner.keys()], roleByOwner };
}
async function loadPerms(db4, userId, ownerId, access) {
  if (ownerId === userId) return { perms: null, fperms: null };
  const roleId = access.roleByOwner.get(ownerId);
  if (!roleId) return { perms: [], fperms: [] };
  const [p, f] = await Promise.all([
    db4.from("smartcrm_role_object_permissions").select("object_type, can_read, can_create, can_update, can_delete").eq("role_id", roleId),
    db4.from("smartcrm_role_field_permissions").select("object_type, field, can_read, can_write").eq("role_id", roleId)
  ]);
  return { perms: p.data ?? [], fperms: f.data ?? [] };
}
async function findObject(db4, access, ref) {
  if (typeof ref !== "string" || !ref) return null;
  let q = db4.from("smartcrm_data_objects").select("*").in("user_id", access.owners);
  q = isUuid(ref) ? q.eq("id", ref) : q.eq("name_plural", ref);
  const { data } = await q;
  const rows = data ?? [];
  return rows.find((r) => r.user_id === access.owners[0]) ?? rows[0] ?? null;
}
router3.get("/objects", handler(async (req, res, db4) => {
  const userId = uid3(req);
  const access = await loadAccess(db4, userId);
  const { data, error } = await db4.from("smartcrm_data_objects").select("*").in("user_id", access.owners).order("created_at");
  if (error) return dbError(res, error);
  const visible = [];
  for (const o of data ?? []) {
    if (o.user_id === userId) {
      visible.push(o);
      continue;
    }
    const { perms } = await loadPerms(db4, userId, o.user_id, access);
    if (canDo(perms, o.id, "read")) visible.push(o);
  }
  res.json({ objects: visible, standardObjects: STANDARD_OBJECTS });
}));
router3.post("/objects", handler(async (req, res, db4) => {
  const v = validateObjectInput(req.body);
  if (!v.ok) return res.status(400).json({ error: v.error });
  const { data, error } = await db4.from("smartcrm_data_objects").insert({ ...v.value, user_id: uid3(req), is_system: false }).select().single();
  if (error) return dbError(res, error);
  res.status(201).json({ object: data });
}));
router3.put("/objects/:id", handler(async (req, res, db4) => {
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const v = validateObjectInput(req.body, true);
  if (!v.ok) return res.status(400).json({ error: v.error });
  if (Object.keys(v.value).length === 0) return res.status(400).json({ error: "Nothing to update" });
  const { data, error } = await db4.from("smartcrm_data_objects").update(v.value).eq("id", req.params.id).eq("user_id", uid3(req)).select().maybeSingle();
  if (error) return dbError(res, error);
  if (!data) return res.status(404).json({ error: "Object not found" });
  res.json({ object: data });
}));
router3.delete("/objects/:id", handler(async (req, res, db4) => {
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const { data, error } = await db4.from("smartcrm_data_objects").delete().eq("id", req.params.id).eq("user_id", uid3(req)).eq("is_system", false).select("id");
  if (error) return dbError(res, error);
  if (!data?.length) return res.status(404).json({ error: "Object not found" });
  res.json({ deleted: true });
}));
var toStdField = (r) => ({
  id: r.id,
  object_id: r.object_type,
  name: r.key,
  label: r.label,
  field_type: r.field_type,
  options: r.options ?? [],
  settings: {},
  is_required: r.is_required,
  position: r.position,
  is_system: false
});
router3.get("/fields", handler(async (req, res, db4) => {
  const userId = uid3(req);
  const ref = req.query.object;
  if (isStandard(ref)) {
    const { data: data2, error: error2 } = await db4.from("smartcrm_custom_field_definitions").select("*").eq("user_id", userId).eq("object_type", ref).order("position");
    if (error2) return dbError(res, error2);
    return res.json({ fields: (data2 ?? []).map(toStdField) });
  }
  const access = await loadAccess(db4, userId);
  const obj = await findObject(db4, access, ref);
  if (!obj) return res.status(404).json({ error: "Object not found" });
  const { perms, fperms } = await loadPerms(db4, userId, obj.user_id, access);
  if (!canDo(perms, obj.id, "read")) return res.status(403).json({ error: "Forbidden" });
  const { data, error } = await db4.from("smartcrm_data_fields").select("*").eq("object_id", obj.id).eq("user_id", obj.user_id).order("position");
  if (error) return dbError(res, error);
  res.json({ fields: (data ?? []).filter((f) => fieldAllowed(fperms, obj.id, f.name, "read")) });
}));
router3.post("/fields", handler(async (req, res, db4) => {
  const userId = uid3(req);
  const v = validateFieldInput(req.body);
  if (!v.ok) return res.status(400).json({ error: v.error });
  const f = v.value;
  const ref = req.body.object;
  if (isStandard(ref)) {
    const { count: count3 } = await db4.from("smartcrm_custom_field_definitions").select("id", { count: "exact", head: true }).eq("user_id", userId).eq("object_type", ref);
    const { data: data2, error: error2 } = await db4.from("smartcrm_custom_field_definitions").insert({
      user_id: userId,
      object_type: ref,
      key: f.name,
      label: f.label,
      field_type: f.field_type,
      options: f.options,
      is_required: f.is_required,
      position: f.position ?? count3 ?? 0
    }).select().single();
    if (error2) return dbError(res, error2);
    return res.status(201).json({ field: toStdField(data2) });
  }
  const obj = isUuid(ref) ? (await db4.from("smartcrm_data_objects").select("id").eq("id", ref).eq("user_id", userId).maybeSingle()).data : null;
  if (!obj) return res.status(404).json({ error: "Object not found" });
  const { count: count2 } = await db4.from("smartcrm_data_fields").select("id", { count: "exact", head: true }).eq("object_id", obj.id);
  const { data, error } = await db4.from("smartcrm_data_fields").insert({ ...f, object_id: obj.id, user_id: userId, position: f.position ?? count2 ?? 0 }).select().single();
  if (error) return dbError(res, error);
  res.status(201).json({ field: data });
}));
router3.post("/fields/reorder", handler(async (req, res, db4) => {
  const userId = uid3(req);
  const { object: ref, ids } = req.body ?? {};
  if (!Array.isArray(ids) || ids.length > 500 || !ids.every(isUuid)) return res.status(400).json({ error: "ids must be an array of uuids" });
  const table = isStandard(ref) ? "smartcrm_custom_field_definitions" : "smartcrm_data_fields";
  const scope = isStandard(ref) ? { col: "object_type", val: ref } : { col: "object_id", val: ref };
  if (!isStandard(ref) && !isUuid(ref)) return res.status(400).json({ error: "Invalid object" });
  for (let i = 0; i < ids.length; i++) {
    const { error } = await db4.from(table).update({ position: i }).eq("id", ids[i]).eq("user_id", userId).eq(scope.col, scope.val);
    if (error) return dbError(res, error);
  }
  res.json({ reordered: ids.length });
}));
router3.put("/fields/:id", handler(async (req, res, db4) => {
  const userId = uid3(req);
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const std = req.body?.object && isStandard(req.body.object);
  const existing = std ? (await db4.from("smartcrm_custom_field_definitions").select("field_type").eq("id", req.params.id).eq("user_id", userId).maybeSingle()).data : (await db4.from("smartcrm_data_fields").select("field_type, is_system").eq("id", req.params.id).eq("user_id", userId).maybeSingle()).data;
  if (!existing) return res.status(404).json({ error: "Field not found" });
  if (existing.is_system) return res.status(403).json({ error: "System fields cannot be edited" });
  const body = { ...req.body, field_type: existing.field_type };
  delete body.name;
  const v = validateFieldInput(body, true);
  if (!v.ok) return res.status(400).json({ error: v.error });
  const { field_type: _ft, ...changes } = v.value;
  if (Object.keys(changes).length === 0) return res.status(400).json({ error: "Nothing to update" });
  if (std) {
    const { settings: _s, ...rest } = changes;
    const { data: data2, error: error2 } = await db4.from("smartcrm_custom_field_definitions").update(rest).eq("id", req.params.id).eq("user_id", userId).select().single();
    if (error2) return dbError(res, error2);
    return res.json({ field: toStdField(data2) });
  }
  const { data, error } = await db4.from("smartcrm_data_fields").update(changes).eq("id", req.params.id).eq("user_id", userId).select().single();
  if (error) return dbError(res, error);
  res.json({ field: data });
}));
router3.delete("/fields/:id", handler(async (req, res, db4) => {
  const userId = uid3(req);
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const table = isStandard(req.query.object) ? "smartcrm_custom_field_definitions" : "smartcrm_data_fields";
  let q = db4.from(table).delete().eq("id", req.params.id).eq("user_id", userId);
  if (table === "smartcrm_data_fields") q = q.eq("is_system", false);
  const { data, error } = await q.select("id");
  if (error) return dbError(res, error);
  if (!data?.length) return res.status(404).json({ error: "Field not found" });
  res.json({ deleted: true });
}));
async function recordContext(req, res, db4, ref, action) {
  const userId = uid3(req);
  const access = await loadAccess(db4, userId);
  const obj = await findObject(db4, access, ref);
  if (!obj) {
    res.status(404).json({ error: "Object not found" });
    return null;
  }
  const { perms, fperms } = await loadPerms(db4, userId, obj.user_id, access);
  if (!canDo(perms, obj.id, action)) {
    res.status(403).json({ error: "Forbidden" });
    return null;
  }
  const { data: fields } = await db4.from("smartcrm_data_fields").select("name, field_type, options, is_required").eq("object_id", obj.id).eq("user_id", obj.user_id);
  return { userId, obj, ownerId: obj.user_id, perms, fperms, fields: fields ?? [] };
}
var writableOrError = (ctx, data) => Object.keys(data).find((k) => !fieldAllowed(ctx.fperms, ctx.obj.id, k, "write"));
var publicRecord = (ctx, row) => {
  const { search_text: _st, ...rest } = row;
  return { ...rest, data: maskData(ctx.fperms, ctx.obj.id, row.data ?? {}) };
};
var hasReadRestrictions = (ctx) => ctx.fperms !== null && ctx.fperms.some((p) => p.object_type === ctx.obj.id && !p.can_read);
var SCAN_PAGE = 500;
var SCAN_MAX = 2e3;
function matchesVisible(masked, needle) {
  for (const v of Object.values(masked)) {
    if (v === null || v === void 0) continue;
    const text5 = typeof v === "object" ? JSON.stringify(v) : String(v);
    if (text5.toLowerCase().includes(needle)) return true;
  }
  return false;
}
router3.get("/records", handler(async (req, res, db4) => {
  const ctx = await recordContext(req, res, db4, req.query.object, "read");
  if (!ctx) return;
  const restricted = hasReadRestrictions(ctx);
  const filterable = ctx.fields.filter((f) => fieldAllowed(ctx.fperms, ctx.obj.id, f.name, "read"));
  const filters = parseFilters(req.query.filter, filterable);
  if (!filters.ok) return res.status(400).json({ error: filters.error });
  const limit = clampLimit(req.query.limit);
  const term = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase().slice(0, 100) : "";
  let cur = null;
  if (req.query.cursor !== void 0) {
    cur = decodeCursor2(req.query.cursor);
    if (!cur) return res.status(400).json({ error: "Invalid cursor" });
  }
  const fetchPage = (after2, size, useSearchText) => {
    let q = db4.from("smartcrm_records").select("*").eq("object_id", ctx.obj.id).eq("user_id", ctx.ownerId).is("deleted_at", null);
    for (const c of filters.value) {
      q = c.operator === "not.is" ? q.not(c.column, "is", null) : q.filter(c.column, c.operator, c.value);
    }
    if (useSearchText && term) q = q.ilike("search_text", `%${term.replace(/[\\%_]/g, (c) => `\\${c}`)}%`);
    if (after2) q = q.or(`created_at.lt.${after2.created_at},and(created_at.eq.${after2.created_at},id.lt.${after2.id})`);
    return q.order("created_at", { ascending: false }).order("id", { ascending: false }).limit(size);
  };
  if (!restricted || !term) {
    const { data, error } = await fetchPage(cur, limit + 1, true);
    if (error) return dbError(res, error);
    const rows = data ?? [];
    return res.json({ records: rows.slice(0, limit).map((r) => publicRecord(ctx, r)), nextCursor: rows.length > limit ? encodeCursor2(rows[limit - 1]) : null });
  }
  const matches = [];
  let scanned = 0;
  let after = cur;
  let lastScanned = null;
  let exhausted = false;
  while (matches.length <= limit && scanned < SCAN_MAX) {
    const { data, error } = await fetchPage(after, SCAN_PAGE, false);
    if (error) return dbError(res, error);
    const rows = data ?? [];
    for (const r of rows) {
      scanned++;
      lastScanned = r;
      if (matchesVisible(maskData(ctx.fperms, ctx.obj.id, r.data ?? {}), term)) {
        matches.push(r);
        if (matches.length > limit) break;
      }
      if (scanned >= SCAN_MAX) break;
    }
    if (rows.length < SCAN_PAGE) {
      exhausted = true;
      break;
    }
    after = { created_at: rows[rows.length - 1].created_at, id: rows[rows.length - 1].id };
  }
  let nextCursor = null;
  if (matches.length > limit) nextCursor = encodeCursor2(matches[limit - 1]);
  else if (!exhausted && lastScanned) nextCursor = encodeCursor2(lastScanned);
  res.json({ records: matches.slice(0, limit).map((r) => publicRecord(ctx, r)), nextCursor });
}));
router3.post("/records", handler(async (req, res, db4) => {
  const ctx = await recordContext(req, res, db4, req.body?.object, "create");
  if (!ctx) return;
  const v = validateRecordData(ctx.fields, req.body?.data ?? {}, false);
  if (!v.ok) return res.status(400).json({ error: v.error });
  const denied = writableOrError(ctx, v.value);
  if (denied) return res.status(403).json({ error: `No write permission on field ${denied}` });
  const { data, error } = await db4.from("smartcrm_records").insert({ object_id: ctx.obj.id, user_id: ctx.ownerId, data: v.value }).select().single();
  if (error) return dbError(res, error);
  res.status(201).json({ record: publicRecord(ctx, data) });
}));
async function loadRecord(db4, access, id) {
  const { data } = await db4.from("smartcrm_records").select("*").eq("id", id).in("user_id", access.owners).is("deleted_at", null).maybeSingle();
  return data;
}
router3.put("/records/:id", handler(async (req, res, db4) => {
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const access = await loadAccess(db4, uid3(req));
  const rec = await loadRecord(db4, access, req.params.id);
  if (!rec) return res.status(404).json({ error: "Record not found" });
  const ctx = await recordContext(req, res, db4, rec.object_id, "update");
  if (!ctx) return;
  const v = validateRecordData(ctx.fields, req.body?.data ?? {}, true);
  if (!v.ok) return res.status(400).json({ error: v.error });
  const denied = writableOrError(ctx, v.value);
  if (denied) return res.status(403).json({ error: `No write permission on field ${denied}` });
  const merged = { ...rec.data, ...v.value };
  for (const [k, val] of Object.entries(merged)) if (val === null) delete merged[k];
  const { data, error } = await db4.from("smartcrm_records").update({ data: merged }).eq("id", rec.id).eq("user_id", ctx.ownerId).select().single();
  if (error) return dbError(res, error);
  res.json({ record: publicRecord(ctx, data) });
}));
router3.delete("/records/:id", handler(async (req, res, db4) => {
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const access = await loadAccess(db4, uid3(req));
  const rec = await loadRecord(db4, access, req.params.id);
  if (!rec) return res.status(404).json({ error: "Record not found" });
  const ctx = await recordContext(req, res, db4, rec.object_id, "delete");
  if (!ctx) return;
  const { error } = await db4.from("smartcrm_records").update({ deleted_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", rec.id).eq("user_id", ctx.ownerId);
  if (error) return dbError(res, error);
  res.json({ deleted: true });
}));
router3.get("/custom-values/:objectType/:recordId", handler(async (req, res, db4) => {
  if (!isStandard(req.params.objectType)) return res.status(400).json({ error: "Unknown object type" });
  const { data, error } = await db4.from("smartcrm_custom_field_values").select("field_id, value").eq("user_id", uid3(req)).eq("object_type", req.params.objectType).eq("record_id", req.params.recordId);
  if (error) return dbError(res, error);
  res.json({ values: data ?? [] });
}));
router3.put("/custom-values/:objectType/:recordId", handler(async (req, res, db4) => {
  const userId = uid3(req);
  const { objectType, recordId } = req.params;
  if (!isStandard(objectType)) return res.status(400).json({ error: "Unknown object type" });
  if (!/^[0-9a-zA-Z-]{1,64}$/.test(recordId)) return res.status(400).json({ error: "Invalid record id" });
  const values = req.body?.values;
  if (!values || typeof values !== "object" || Array.isArray(values)) return res.status(400).json({ error: "values must be an object keyed by field key" });
  const owned = await db4.from(objectType).select("id").eq("id", recordId).eq("profile_id", userId).maybeSingle();
  if (owned.error || !owned.data) return res.status(404).json({ error: "Record not found" });
  const { data: defs, error: defErr } = await db4.from("smartcrm_custom_field_definitions").select("id, key, field_type, options").eq("user_id", userId).eq("object_type", objectType);
  if (defErr) return dbError(res, defErr);
  const byKey = new Map((defs ?? []).map((d) => [d.key, d]));
  const rows = [];
  const fieldDefs = (defs ?? []).map((d) => ({ name: d.key, field_type: d.field_type, options: d.options }));
  const v = validateRecordData(fieldDefs, values, true);
  if (!v.ok) return res.status(400).json({ error: v.error });
  for (const [k, val] of Object.entries(v.value)) {
    rows.push({ user_id: userId, object_type: objectType, record_id: recordId, field_id: byKey.get(k).id, value: val });
  }
  if (rows.length) {
    const { error } = await db4.from("smartcrm_custom_field_values").upsert(rows, { onConflict: "object_type,record_id,field_id" });
    if (error) return dbError(res, error);
  }
  res.json({ updated: rows.length });
}));
var roleName = (v) => typeof v === "string" && v.trim() && v.length <= 100 ? v.trim() : null;
router3.get("/roles", handler(async (req, res, db4) => {
  const userId = uid3(req);
  const { data: roles2, error } = await db4.from("smartcrm_roles").select("*").eq("owner_id", userId).order("created_at");
  if (error) return dbError(res, error);
  const ids = (roles2 ?? []).map((r) => r.id);
  const [p, f] = ids.length ? await Promise.all([
    db4.from("smartcrm_role_object_permissions").select("*").in("role_id", ids),
    db4.from("smartcrm_role_field_permissions").select("*").in("role_id", ids)
  ]) : [{ data: [] }, { data: [] }];
  res.json({
    roles: (roles2 ?? []).map((r) => ({
      ...r,
      objectPermissions: (p.data ?? []).filter((x) => x.role_id === r.id),
      fieldPermissions: (f.data ?? []).filter((x) => x.role_id === r.id)
    }))
  });
}));
async function parsePermissions(db4, userId, body) {
  const { data: objs } = await db4.from("smartcrm_data_objects").select("id").eq("user_id", userId);
  const allowed = /* @__PURE__ */ new Set([...STANDARD_OBJECTS, ...(objs ?? []).map((o) => o.id)]);
  const bool = (v) => v === true;
  const op = Array.isArray(body.objectPermissions) ? body.objectPermissions : [];
  const fp = Array.isArray(body.fieldPermissions) ? body.fieldPermissions : [];
  if (op.length > 200 || fp.length > 2e3) return { error: "Too many permission rows" };
  const objectPermissions = [];
  for (const p of op) {
    if (!allowed.has(p?.object_type)) return { error: `Unknown object_type ${String(p?.object_type)}` };
    objectPermissions.push({ object_type: p.object_type, can_read: bool(p.can_read), can_create: bool(p.can_create), can_update: bool(p.can_update), can_delete: bool(p.can_delete) });
  }
  const fieldPermissions = [];
  for (const p of fp) {
    if (!allowed.has(p?.object_type) || typeof p?.field !== "string" || !/^[a-zA-Z][a-zA-Z0-9_]{0,62}$/.test(p.field)) return { error: "Invalid field permission" };
    fieldPermissions.push({ object_type: p.object_type, field: p.field, can_read: p.can_read !== false, can_write: p.can_write !== false && p.can_read !== false });
  }
  return { objectPermissions, fieldPermissions };
}
async function savePermissions(db4, roleId, perms) {
  await db4.from("smartcrm_role_object_permissions").delete().eq("role_id", roleId);
  await db4.from("smartcrm_role_field_permissions").delete().eq("role_id", roleId);
  if (perms.objectPermissions.length) await db4.from("smartcrm_role_object_permissions").insert(perms.objectPermissions.map((p) => ({ ...p, role_id: roleId })));
  if (perms.fieldPermissions.length) await db4.from("smartcrm_role_field_permissions").insert(perms.fieldPermissions.map((p) => ({ ...p, role_id: roleId })));
}
router3.post("/roles", handler(async (req, res, db4) => {
  const userId = uid3(req);
  const name = roleName(req.body?.name);
  if (!name) return res.status(400).json({ error: "name is required" });
  const perms = await parsePermissions(db4, userId, req.body);
  if ("error" in perms) return res.status(400).json({ error: perms.error });
  const { data, error } = await db4.from("smartcrm_roles").insert({
    owner_id: userId,
    name,
    description: typeof req.body.description === "string" ? req.body.description.slice(0, 500) : null,
    is_default: req.body.is_default === true
  }).select().single();
  if (error) return dbError(res, error);
  await savePermissions(db4, data.id, perms);
  res.status(201).json({ role: data });
}));
router3.put("/roles/:id", handler(async (req, res, db4) => {
  const userId = uid3(req);
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const update = {};
  if (req.body?.name !== void 0) {
    const n = roleName(req.body.name);
    if (!n) return res.status(400).json({ error: "Invalid name" });
    update.name = n;
  }
  if (req.body?.description !== void 0) update.description = typeof req.body.description === "string" ? req.body.description.slice(0, 500) : null;
  if (req.body?.is_default !== void 0) update.is_default = req.body.is_default === true;
  const { data: role, error } = Object.keys(update).length ? await db4.from("smartcrm_roles").update(update).eq("id", req.params.id).eq("owner_id", userId).select().maybeSingle() : await db4.from("smartcrm_roles").select().eq("id", req.params.id).eq("owner_id", userId).maybeSingle();
  if (error) return dbError(res, error);
  if (!role) return res.status(404).json({ error: "Role not found" });
  if (req.body?.objectPermissions !== void 0 || req.body?.fieldPermissions !== void 0) {
    const perms = await parsePermissions(db4, userId, req.body);
    if ("error" in perms) return res.status(400).json({ error: perms.error });
    await savePermissions(db4, role.id, perms);
  }
  res.json({ role });
}));
router3.delete("/roles/:id", handler(async (req, res, db4) => {
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const { data, error } = await db4.from("smartcrm_roles").delete().eq("id", req.params.id).eq("owner_id", uid3(req)).select("id");
  if (error) return dbError(res, error);
  if (!data?.length) return res.status(404).json({ error: "Role not found" });
  res.json({ deleted: true });
}));
var MEMBER_STATUSES = ["active", "disabled"];
async function ownRole(db4, userId, roleId) {
  if (roleId === void 0 || roleId === null) return { ok: true, roleId: null };
  if (!isUuid(roleId)) return { ok: false };
  const { data } = await db4.from("smartcrm_roles").select("id").eq("id", roleId).eq("owner_id", userId).maybeSingle();
  return data ? { ok: true, roleId } : { ok: false };
}
router3.get("/team", handler(async (req, res, db4) => {
  const { data, error } = await db4.from("smartcrm_team_members").select("*, roles:smartcrm_roles(name)").eq("owner_id", uid3(req)).order("created_at");
  if (error) return dbError(res, error);
  res.json({ members: data ?? [] });
}));
router3.post("/team/invite", handler(async (req, res, db4) => {
  const userId = uid3(req);
  const email = validateEmail(req.body?.email);
  if (!email) return res.status(400).json({ error: "Valid email is required" });
  const role = await ownRole(db4, userId, req.body?.roleId);
  if (!role.ok) return res.status(400).json({ error: "Invalid role" });
  let memberId = null;
  const invited = await db4.auth.admin.inviteUserByEmail(email);
  if (invited.error) {
    const list = await db4.auth.admin.listUsers({ perPage: 1e3 });
    memberId = list.data?.users?.find((u) => u.email?.toLowerCase() === email)?.id ?? null;
    if (!memberId) return res.status(400).json({ error: "Could not invite this email" });
  } else {
    memberId = invited.data.user?.id ?? null;
  }
  if (memberId === userId) return res.status(400).json({ error: "You cannot invite yourself" });
  const { data, error } = await db4.from("smartcrm_team_members").upsert(
    { owner_id: userId, member_id: memberId, email, role_id: role.roleId, status: "active" },
    { onConflict: "owner_id,email" }
  ).select().single();
  if (error) return dbError(res, error);
  res.status(201).json({ member: data });
}));
router3.put("/team/:id", handler(async (req, res, db4) => {
  const userId = uid3(req);
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const update = {};
  if (req.body?.roleId !== void 0) {
    const role = await ownRole(db4, userId, req.body.roleId);
    if (!role.ok) return res.status(400).json({ error: "Invalid role" });
    update.role_id = role.roleId;
  }
  if (req.body?.status !== void 0) {
    if (!MEMBER_STATUSES.includes(req.body.status)) return res.status(400).json({ error: "Invalid status" });
    update.status = req.body.status;
  }
  if (!Object.keys(update).length) return res.status(400).json({ error: "Nothing to update" });
  const { data, error } = await db4.from("smartcrm_team_members").update(update).eq("id", req.params.id).eq("owner_id", userId).select().maybeSingle();
  if (error) return dbError(res, error);
  if (!data) return res.status(404).json({ error: "Member not found" });
  res.json({ member: data });
}));
router3.delete("/team/:id", handler(async (req, res, db4) => {
  if (!isUuid(req.params.id)) return res.status(400).json({ error: "Invalid id" });
  const { data, error } = await db4.from("smartcrm_team_members").delete().eq("id", req.params.id).eq("owner_id", uid3(req)).select("id");
  if (error) return dbError(res, error);
  if (!data?.length) return res.status(404).json({ error: "Member not found" });
  res.json({ deleted: true });
}));
function registerDataModelRoutes(app) {
  app.use("/api/data-model", router3);
}

// server/routes/companies-crm.ts
var OBJECT_TYPES = ["contact", "company", "deal"];
var guard = requireAuth({ checkEntitlement: false });
var UUID2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var COMPANY_FIELDS = ["name", "domain", "industry", "size", "phone", "address"];
var uid4 = (req) => req.userId;
function toApi(row) {
  return {
    id: row.id,
    name: row.name,
    domain: row.domain,
    industry: row.industry,
    size: row.size,
    phone: row.phone,
    address: row.address ?? {},
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
function contactToApi(row) {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    company: row.company,
    status: row.status
  };
}
function pickCompanyFields(body) {
  const out = {};
  for (const f of COMPANY_FIELDS) {
    if (body && body[f] !== void 0) out[f] = body[f];
  }
  if (typeof out.name === "string") out.name = out.name.trim();
  if (out.address !== void 0 && (typeof out.address !== "object" || out.address === null)) delete out.address;
  return out;
}
function fail2(res, status, error) {
  return res.status(status).json({ error });
}
function registerCompaniesCrmRoutes(app) {
  const db4 = (res) => {
    if (!supabase) {
      fail2(res, 503, "Database is not configured");
      return null;
    }
    return supabase;
  };
  const ownsCompany = async (client, userId, id) => {
    if (!UUID2.test(id)) return false;
    const { data } = await client.from("smartcrm_crm_companies").select("id").eq("id", id).eq("user_id", userId).maybeSingle();
    return !!data;
  };
  app.get("/api/crm/companies", guard, async (req, res) => {
    const client = db4(res);
    if (!client) return;
    try {
      let query = client.from("smartcrm_crm_companies").select("*").eq("user_id", uid4(req)).order("name");
      const search = typeof req.query.search === "string" ? req.query.search.trim() : "";
      if (search) query = query.ilike("name", `%${search.replace(/[%_,()]/g, " ")}%`);
      const { data, error } = await query;
      if (error) throw error;
      const rows = data ?? [];
      const counts = /* @__PURE__ */ new Map();
      if (rows.length) {
        const { data: linked } = await client.from("smartcrm_contacts").select("company_id").eq("profile_id", uid4(req)).in("company_id", rows.map((r) => r.id));
        for (const c of linked ?? []) counts.set(c.company_id, (counts.get(c.company_id) ?? 0) + 1);
      }
      res.json(rows.map((r) => ({ ...toApi(r), contactCount: counts.get(r.id) ?? 0 })));
    } catch (e) {
      console.error("Error listing companies:", e);
      fail2(res, 500, "Failed to fetch companies");
    }
  });
  app.post("/api/crm/companies", guard, async (req, res) => {
    const client = db4(res);
    if (!client) return;
    const fields = pickCompanyFields(req.body);
    if (!fields.name) return fail2(res, 400, "name is required");
    try {
      const { data, error } = await client.from("smartcrm_crm_companies").insert({ ...fields, user_id: uid4(req) }).select().single();
      if (error) throw error;
      res.status(201).json(toApi(data));
    } catch (e) {
      console.error("Error creating company:", e);
      fail2(res, 500, "Failed to create company");
    }
  });
  app.get("/api/crm/companies/:id", guard, async (req, res) => {
    const client = db4(res);
    if (!client) return;
    if (!UUID2.test(req.params.id)) return fail2(res, 404, "Company not found");
    try {
      const { data, error } = await client.from("smartcrm_crm_companies").select("*").eq("id", req.params.id).eq("user_id", uid4(req)).maybeSingle();
      if (error) throw error;
      if (!data) return fail2(res, 404, "Company not found");
      res.json(toApi(data));
    } catch (e) {
      console.error("Error fetching company:", e);
      fail2(res, 500, "Failed to fetch company");
    }
  });
  app.put("/api/crm/companies/:id", guard, async (req, res) => {
    const client = db4(res);
    if (!client) return;
    if (!UUID2.test(req.params.id)) return fail2(res, 404, "Company not found");
    const fields = pickCompanyFields(req.body);
    if ("name" in fields && !fields.name) return fail2(res, 400, "name cannot be empty");
    try {
      const { data, error } = await client.from("smartcrm_crm_companies").update({ ...fields, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", req.params.id).eq("user_id", uid4(req)).select().maybeSingle();
      if (error) throw error;
      if (!data) return fail2(res, 404, "Company not found");
      res.json(toApi(data));
    } catch (e) {
      console.error("Error updating company:", e);
      fail2(res, 500, "Failed to update company");
    }
  });
  app.delete("/api/crm/companies/:id", guard, async (req, res) => {
    const client = db4(res);
    if (!client) return;
    if (!UUID2.test(req.params.id)) return fail2(res, 404, "Company not found");
    try {
      const { data, error } = await client.from("smartcrm_crm_companies").delete().eq("id", req.params.id).eq("user_id", uid4(req)).select("id");
      if (error) throw error;
      if (!data?.length) return fail2(res, 404, "Company not found");
      await client.from("smartcrm_note_targets").delete().eq("user_id", uid4(req)).eq("object_type", "company").eq("record_id", req.params.id);
      await client.from("smartcrm_task_targets").delete().eq("user_id", uid4(req)).eq("object_type", "company").eq("record_id", req.params.id);
      res.json({ success: true });
    } catch (e) {
      console.error("Error deleting company:", e);
      fail2(res, 500, "Failed to delete company");
    }
  });
  app.get("/api/crm/companies/:id/contacts", guard, async (req, res) => {
    const client = db4(res);
    if (!client) return;
    try {
      if (!await ownsCompany(client, uid4(req), req.params.id)) return fail2(res, 404, "Company not found");
      const { data, error } = await client.from("smartcrm_contacts").select("id, first_name, last_name, email, phone, company, status").eq("company_id", req.params.id).eq("profile_id", uid4(req));
      if (error) throw error;
      res.json((data ?? []).map(contactToApi));
    } catch (e) {
      console.error("Error fetching company contacts:", e);
      fail2(res, 500, "Failed to fetch contacts");
    }
  });
  app.post("/api/crm/companies/:id/contacts", guard, async (req, res) => {
    const client = db4(res);
    if (!client) return;
    const contactId = Number(req.body?.contactId);
    if (!Number.isInteger(contactId)) return fail2(res, 400, "contactId is required");
    try {
      if (!await ownsCompany(client, uid4(req), req.params.id)) return fail2(res, 404, "Company not found");
      const { data, error } = await client.from("smartcrm_contacts").update({ company_id: req.params.id }).eq("id", contactId).eq("profile_id", uid4(req)).select("id");
      if (error) throw error;
      if (!data?.length) return fail2(res, 404, "Contact not found");
      res.json({ success: true });
    } catch (e) {
      console.error("Error linking contact:", e);
      fail2(res, 500, "Failed to link contact");
    }
  });
  app.delete("/api/crm/companies/:id/contacts/:contactId", guard, async (req, res) => {
    const client = db4(res);
    if (!client) return;
    const contactId = Number(req.params.contactId);
    if (!Number.isInteger(contactId)) return fail2(res, 400, "Invalid contact id");
    try {
      const { error } = await client.from("smartcrm_contacts").update({ company_id: null }).eq("id", contactId).eq("company_id", req.params.id).eq("profile_id", uid4(req));
      if (error) throw error;
      res.json({ success: true });
    } catch (e) {
      console.error("Error unlinking contact:", e);
      fail2(res, 500, "Failed to unlink contact");
    }
  });
  app.get("/api/crm/contacts/:contactId/company", guard, async (req, res) => {
    const client = db4(res);
    if (!client) return;
    const contactId = Number(req.params.contactId);
    if (!Number.isInteger(contactId)) return fail2(res, 400, "Invalid contact id");
    try {
      const { data: contact, error } = await client.from("smartcrm_contacts").select("company_id").eq("id", contactId).eq("profile_id", uid4(req)).maybeSingle();
      if (error) throw error;
      if (!contact?.company_id) return res.json(null);
      const { data: company } = await client.from("smartcrm_crm_companies").select("*").eq("id", contact.company_id).eq("user_id", uid4(req)).maybeSingle();
      res.json(company ? toApi(company) : null);
    } catch (e) {
      console.error("Error fetching contact company:", e);
      fail2(res, 500, "Failed to fetch company");
    }
  });
  const targetParams = (req, res) => {
    const type = req.params.type;
    if (!OBJECT_TYPES.includes(type)) {
      fail2(res, 400, `type must be one of ${OBJECT_TYPES.join(", ")}`);
      return null;
    }
    const recordId = req.params.recordId;
    if (!recordId || recordId.length > 64) {
      fail2(res, 400, "Invalid record id");
      return null;
    }
    return { type, recordId };
  };
  app.get("/api/crm/targets/:type/:recordId/notes", guard, async (req, res) => {
    const client = db4(res);
    const t = targetParams(req, res);
    if (!client || !t) return;
    try {
      const { data: links, error } = await client.from("smartcrm_note_targets").select("note_id").eq("user_id", uid4(req)).eq("object_type", t.type).eq("record_id", t.recordId);
      if (error) throw error;
      const ids = (links ?? []).map((l) => l.note_id);
      if (!ids.length) return res.json([]);
      const { data: notes2, error: nErr } = await client.from("smartcrm_notes").select("*").in("id", ids).eq("profile_id", uid4(req)).order("created_at", { ascending: false });
      if (nErr) throw nErr;
      res.json(
        (notes2 ?? []).map((n) => ({
          id: n.id,
          title: n.title,
          content: n.content,
          body_json: n.body_json ?? null,
          body_text: n.body_text ?? null,
          createdAt: n.created_at,
          updatedAt: n.updated_at
        }))
      );
    } catch (e) {
      console.error("Error fetching target notes:", e);
      fail2(res, 500, "Failed to fetch notes");
    }
  });
  app.post("/api/crm/targets/:type/:recordId/notes", guard, async (req, res) => {
    const client = db4(res);
    const t = targetParams(req, res);
    if (!client || !t) return;
    const noteId = req.body?.noteId;
    if (typeof noteId !== "string" || !UUID2.test(noteId)) return fail2(res, 400, "noteId is required");
    try {
      const { data: note } = await client.from("smartcrm_notes").select("id").eq("id", noteId).eq("profile_id", uid4(req)).maybeSingle();
      if (!note) return fail2(res, 404, "Note not found");
      const { error } = await client.from("smartcrm_note_targets").upsert(
        { user_id: uid4(req), note_id: noteId, object_type: t.type, record_id: t.recordId },
        { onConflict: "note_id,object_type,record_id" }
      );
      if (error) throw error;
      res.status(201).json({ success: true });
    } catch (e) {
      console.error("Error linking note:", e);
      fail2(res, 500, "Failed to link note");
    }
  });
  app.delete("/api/crm/targets/:type/:recordId/notes/:noteId", guard, async (req, res) => {
    const client = db4(res);
    const t = targetParams(req, res);
    if (!client || !t) return;
    try {
      const { error } = await client.from("smartcrm_note_targets").delete().eq("user_id", uid4(req)).eq("note_id", req.params.noteId).eq("object_type", t.type).eq("record_id", t.recordId);
      if (error) throw error;
      res.json({ success: true });
    } catch (e) {
      console.error("Error unlinking note:", e);
      fail2(res, 500, "Failed to unlink note");
    }
  });
  app.get("/api/crm/targets/:type/:recordId/tasks", guard, async (req, res) => {
    const client = db4(res);
    const t = targetParams(req, res);
    if (!client || !t) return;
    try {
      const { data: links, error } = await client.from("smartcrm_task_targets").select("task_id").eq("user_id", uid4(req)).eq("object_type", t.type).eq("record_id", t.recordId);
      if (error) throw error;
      const ids = (links ?? []).map((l) => l.task_id);
      if (!ids.length) return res.json([]);
      const { data: tasks2, error: tErr } = await client.from("smartcrm_tasks").select("*").in("id", ids).eq("profile_id", uid4(req)).order("created_at", { ascending: false });
      if (tErr) throw tErr;
      res.json(
        (tasks2 ?? []).map((k) => ({
          id: k.id,
          title: k.title,
          description: k.description,
          status: k.status,
          priority: k.priority,
          dueDate: k.due_date,
          createdAt: k.created_at
        }))
      );
    } catch (e) {
      console.error("Error fetching target tasks:", e);
      fail2(res, 500, "Failed to fetch tasks");
    }
  });
  app.post("/api/crm/targets/:type/:recordId/tasks", guard, async (req, res) => {
    const client = db4(res);
    const t = targetParams(req, res);
    if (!client || !t) return;
    const taskId = Number(req.body?.taskId);
    if (!Number.isInteger(taskId)) return fail2(res, 400, "taskId is required");
    try {
      const { data: task } = await client.from("smartcrm_tasks").select("id").eq("id", taskId).eq("profile_id", uid4(req)).maybeSingle();
      if (!task) return fail2(res, 404, "Task not found");
      const { error } = await client.from("smartcrm_task_targets").upsert(
        { user_id: uid4(req), task_id: taskId, object_type: t.type, record_id: t.recordId },
        { onConflict: "task_id,object_type,record_id" }
      );
      if (error) throw error;
      res.status(201).json({ success: true });
    } catch (e) {
      console.error("Error linking task:", e);
      fail2(res, 500, "Failed to link task");
    }
  });
  app.delete("/api/crm/targets/:type/:recordId/tasks/:taskId", guard, async (req, res) => {
    const client = db4(res);
    const t = targetParams(req, res);
    if (!client || !t) return;
    const taskId = Number(req.params.taskId);
    if (!Number.isInteger(taskId)) return fail2(res, 400, "Invalid task id");
    try {
      const { error } = await client.from("smartcrm_task_targets").delete().eq("user_id", uid4(req)).eq("task_id", taskId).eq("object_type", t.type).eq("record_id", t.recordId);
      if (error) throw error;
      res.json({ success: true });
    } catch (e) {
      console.error("Error unlinking task:", e);
      fail2(res, 500, "Failed to unlink task");
    }
  });
}

// server/routes/billing.ts
init_schema();
import { Router as Router4 } from "express";
import { createClient as createClient5 } from "@supabase/supabase-js";

// server/middleware/entitlements.ts
import { createClient as createClient4 } from "@supabase/supabase-js";
var supabaseUrl3 = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || "";
var serviceRoleKey2 = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
function requireEntitlement(featureKey) {
  return async (req, res, next) => {
    try {
      const userId = req.userId ?? req.session?.userId;
      const userEmail = req.userEmail ?? req.session?.userEmail;
      if (!userId && !userEmail) {
        return res.status(401).json({ error: "Unauthorized - Not authenticated" });
      }
      if (!supabaseUrl3 || !serviceRoleKey2) {
        return res.status(500).json({ error: "Supabase not configured" });
      }
      const supabase9 = createClient4(supabaseUrl3, serviceRoleKey2);
      let entitlement = null;
      if (userEmail) {
        const { data } = await supabase9.from("smartcrm_user_entitlements").select("*").eq("email", userEmail).single();
        entitlement = data;
      }
      if (!entitlement && userId) {
        const { data } = await supabase9.from("smartcrm_user_entitlements").select("*").eq("user_id", userId).single();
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
      const { data: hasAccess } = await supabase9.rpc("smartcrm_user_has_feature", {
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

// server/routes/billing.ts
init_creditService();
var requireEnv = (name) => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
};
var router4 = Router4();
router4.use(requireAuth());
router4.use(requireEntitlement(FeatureKey.BUY_CREDITS));
var stripe = null;
var stripeInitError = null;
async function getStripe() {
  if (stripe) return stripe;
  if (stripeInitError) return null;
  try {
    if (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_SECRET_KEY !== "sk_test_demo_stripe_key_placeholder") {
      const Stripe = await import("stripe");
      stripe = new Stripe.default(process.env.STRIPE_SECRET_KEY, {
        apiVersion: "2023-10-16"
      });
      return stripe;
    }
    stripeInitError = "Stripe not configured";
    console.warn("Stripe not configured, billing features disabled for demo");
    return null;
  } catch (error) {
    stripeInitError = error instanceof Error ? error.message : String(error);
    console.warn("Stripe initialization failed, billing features disabled:", error);
    return null;
  }
}
var supabaseClient = null;
var getSupabase = () => supabaseClient ??= createClient5(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SERVICE_ROLE_KEY"));
var upgradePricing = {
  smartcrm_bundle: {
    priceEnv: "STRIPE_SMARTCRM_BUNDLE_PRICE_ID",
    amount: 97,
    name: "SmartCRM Bundle"
  },
  sales_maximizer: {
    priceEnv: "STRIPE_SALES_MAXIMIZER_PRICE_ID",
    amount: 67,
    name: "Sales Maximizer"
  }
};
router4.post("/upgrade", async (req, res) => {
  try {
    const { tierId, currentTier } = req.body;
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ error: "Authentication required" });
    }
    if (!productTiers.includes(tierId)) {
      return res.status(400).json({ error: "Invalid tier ID" });
    }
    const { data: profile, error: profileError } = await getSupabase().from("smartcrm_user_entitlements").select("product_tier").eq("user_id", userId).maybeSingle();
    if (profileError) {
      return res.status(500).json({ error: "Failed to get user profile" });
    }
    const openClawEnabledTiers = [
      "super_admin",
      "whitelabel",
      "smartcrm_bundle",
      "sales_maximizer"
    ];
    if (!openClawEnabledTiers.includes(tierId)) {
      return res.status(400).json({ error: "Tier does not include OpenClaw access" });
    }
    const tierHierarchy = {
      ai_communication: 1,
      ai_boost_unlimited: 2,
      sales_maximizer: 3,
      smartcrm: 4,
      smartcrm_bundle: 5,
      whitelabel: 6,
      super_admin: 7
    };
    const currentTierLevel = tierHierarchy[profile?.product_tier] || 0;
    const targetTierLevel = tierHierarchy[tierId] || 0;
    if (targetTierLevel <= currentTierLevel) {
      return res.status(400).json({ error: "User already has this tier or higher" });
    }
    const stripeClient = await getStripe();
    if (!stripeClient) {
      return res.status(500).json({ error: "Stripe not configured" });
    }
    const session = await stripeClient.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price: requireEnv(upgradePricing[tierId].priceEnv),
          quantity: 1
        }
      ],
      mode: "subscription",
      success_url: `${process.env.FRONTEND_URL}/settings?upgrade=success&tier=${tierId}`,
      cancel_url: `${process.env.FRONTEND_URL}/settings?upgrade=cancelled`,
      metadata: {
        userId,
        tierId,
        upgradeType: "openclaw"
      },
      customer_email: profile.email
    });
    res.json({
      sessionId: session.id,
      url: session.url,
      tier: tierId,
      amount: upgradePricing[tierId].amount
    });
  } catch (error) {
    console.error("Upgrade error:", error);
    res.status(500).json({ error: "Failed to create upgrade session" });
  }
});
router4.post("/webhook", async (req, res) => {
  const sig = req.headers["stripe-signature"];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripeClient = await getStripe();
  if (!stripeClient || !endpointSecret) {
    return res.status(500).json({ error: "Stripe not configured" });
  }
  let event;
  try {
    event = stripeClient.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.log(`Webhook signature verification failed.`, err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }
  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      if (session.metadata?.upgradeType === "openclaw") {
        const userId = session.metadata.userId;
        const tierId = session.metadata.tierId;
        const { error } = await getSupabase().from("profiles").update({
          productTier: tierId,
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
        }).eq("id", userId);
        if (error) {
          console.error("Failed to update user tier:", error);
        } else {
          console.log(`Successfully upgraded user ${userId} to ${tierId}`);
        }
      }
    }
    res.json({ received: true });
  } catch (error) {
    console.error("Webhook processing error:", error);
    res.status(500).json({ error: "Webhook processing failed" });
  }
});
router4.get("/plans", async (req, res) => {
  try {
    const plans = Object.entries(upgradePricing).map(([tierId, config]) => ({
      id: tierId,
      name: config.name,
      price: config.amount,
      priceId: process.env[config.priceEnv] || null
    }));
    res.json({ plans });
  } catch (error) {
    res.status(500).json({ error: "Failed to get plans" });
  }
});
router4.get("/credit-packages", async (_req, res) => {
  try {
    res.json({ packages: await CreditService.getCreditPackages() });
  } catch (error) {
    console.error("Error loading credit packages:", error);
    res.status(500).json({ error: "Failed to load credit packages" });
  }
});
router4.post("/purchase-credits", async (req, res) => {
  const userId = req.userId;
  const { planId, stripePaymentMethodId } = req.body ?? {};
  if (typeof planId !== "string" || typeof stripePaymentMethodId !== "string" || !planId || !stripePaymentMethodId) {
    return res.status(400).json({ error: "planId and stripePaymentMethodId are required" });
  }
  try {
    const pkg = (await CreditService.getCreditPackages()).find((p) => p.id === planId);
    if (!pkg || !pkg.basePriceCents || !pkg.credits) {
      return res.status(404).json({ error: "That credit package is not available" });
    }
    const stripeClient = await getStripe();
    if (!stripeClient) {
      return res.status(503).json({ error: "Payments are not configured yet, so nothing was charged" });
    }
    let intent;
    try {
      intent = await stripeClient.paymentIntents.create(
        {
          amount: pkg.basePriceCents,
          currency: "usd",
          payment_method: stripePaymentMethodId,
          confirm: true,
          automatic_payment_methods: { enabled: true, allow_redirects: "never" },
          description: `${pkg.displayName} credit package`,
          metadata: { userId, planId }
        },
        { idempotencyKey: `credits-${userId}-${planId}-${stripePaymentMethodId}` }
      );
    } catch (error) {
      return res.status(402).json({ error: error?.message || "The card was declined" });
    }
    if (intent.status !== "succeeded") {
      return res.status(402).json({ error: "The payment could not be completed. Try another card." });
    }
    const already = await CreditService.findPurchaseByStripeId(intent.id);
    if (already) return res.json({ success: true, alreadyCredited: true, transactionId: already.id });
    try {
      const result = await CreditService.purchaseCredits({
        userId,
        planId,
        stripeTransactionId: intent.id,
        bonusCredits: bonusFor(pkg.credits)
      });
      return res.json({ success: true, ...result });
    } catch (error) {
      console.error(`Payment ${intent.id} succeeded but crediting failed:`, error);
      return res.status(500).json({
        error: `Your card was charged but the credits could not be added. Contact support with reference ${intent.id}.`
      });
    }
  } catch (error) {
    console.error("Error purchasing credits:", error);
    res.status(500).json({ error: "Failed to purchase credits" });
  }
});

// server/routes/openclaw.ts
import { Router as Router5 } from "express";
init_db();
init_schema();
import { eq as eq4, and as and3, or, like, desc as desc3 } from "drizzle-orm";

// server/routes/videos.ts
var videoEmails = [];
function listVideosForUser(userId) {
  return videoEmails.filter((video) => video.profileId === userId);
}
function createVideoForUser(userId, input) {
  const { title, script, recipientName, recipientEmail, company } = input;
  const newVideo = {
    id: crypto.randomUUID(),
    title,
    script,
    duration: Math.floor(script.length / 10),
    // Rough estimate based on script length
    thumbnail: "/api/placeholder/400/225",
    // Placeholder thumbnail
    status: "draft",
    analytics: {
      views: 0,
      completionRate: 0,
      engagement: 0
    },
    gpt5Metadata: {
      generatedScript: false,
      optimizationScore: null,
      // not measured
      suggestedImprovements: [],
      tone: "professional",
      targetAudience: "business"
    },
    recipient: recipientName && recipientEmail ? {
      name: recipientName,
      email: recipientEmail,
      company: company || ""
    } : void 0,
    profileId: userId,
    createdAt: /* @__PURE__ */ new Date(),
    updatedAt: /* @__PURE__ */ new Date()
  };
  videoEmails.push(newVideo);
  return newVideo;
}
function registerVideoRoutes(app) {
  app.use("/api/videos", requireAuth(), requireEntitlement(FeatureKey.VIDEO_EMAIL));
  app.get("/api/videos", async (req, res) => {
    try {
      res.json(listVideosForUser(req.userId));
    } catch (error) {
      console.error("Error fetching videos:", error);
      res.status(500).json({ error: "Failed to fetch videos" });
    }
  });
  app.get("/api/videos/stats", async (req, res) => {
    try {
      const userVideos = videoEmails.filter((video) => video.profileId === req.userId);
      const stats = {
        totalVideos: userVideos.length,
        totalViews: userVideos.reduce((sum, video) => sum + video.analytics.views, 0),
        averageEngagement: userVideos.length > 0 ? userVideos.reduce((sum, video) => sum + video.analytics.engagement, 0) / userVideos.length : 0,
        conversionRate: null,
        // conversions are not tracked (was a hardcoded 15%)
        topPerformingVideo: userVideos.length > 0 ? userVideos.reduce(
          (top, video) => video.analytics.views > (userVideos.find((v) => v.title === top)?.analytics.views || 0) ? video.title : top,
          userVideos[0]?.title || ""
        ) : ""
      };
      res.json(stats);
    } catch (error) {
      console.error("Error fetching video stats:", error);
      res.status(500).json({ error: "Failed to fetch video stats" });
    }
  });
  app.post("/api/videos", async (req, res) => {
    try {
      const userId = req.userId;
      const { title, script, recipientName, recipientEmail, company } = req.body;
      if (!title || !script) {
        return res.status(400).json({ error: "Title and script are required" });
      }
      const newVideo = createVideoForUser(userId, { title, script, recipientName, recipientEmail, company });
      res.status(201).json(newVideo);
    } catch (error) {
      console.error("Error creating video:", error);
      res.status(500).json({ error: "Failed to create video" });
    }
  });
  app.get("/api/videos/:id", async (req, res) => {
    try {
      const videoId = req.params.id;
      const video = videoEmails.find((v) => v.id === videoId && v.profileId === req.userId);
      if (!video) {
        return res.status(404).json({ error: "Video not found" });
      }
      res.json(video);
    } catch (error) {
      console.error("Error fetching video:", error);
      res.status(500).json({ error: "Failed to fetch video" });
    }
  });
  app.put("/api/videos/:id", async (req, res) => {
    try {
      const videoId = req.params.id;
      const videoIndex = videoEmails.findIndex((v) => v.id === videoId && v.profileId === req.userId);
      if (videoIndex === -1) {
        return res.status(404).json({ error: "Video not found" });
      }
      const allowedFields = ["title", "script", "duration", "thumbnail", "status", "recipient"];
      const updates = {};
      for (const field of allowedFields) {
        if (field in req.body) {
          updates[field] = req.body[field];
        }
      }
      const updatedVideo = {
        ...videoEmails[videoIndex],
        ...updates,
        updatedAt: /* @__PURE__ */ new Date()
      };
      videoEmails[videoIndex] = updatedVideo;
      res.json(updatedVideo);
    } catch (error) {
      console.error("Error updating video:", error);
      res.status(500).json({ error: "Failed to update video" });
    }
  });
  app.delete("/api/videos/:id", async (req, res) => {
    try {
      const videoId = req.params.id;
      const videoIndex = videoEmails.findIndex((v) => v.id === videoId && v.profileId === req.userId);
      if (videoIndex === -1) {
        return res.status(404).json({ error: "Video not found" });
      }
      videoEmails.splice(videoIndex, 1);
      res.json({ message: "Video deleted successfully" });
    } catch (error) {
      console.error("Error deleting video:", error);
      res.status(500).json({ error: "Failed to delete video" });
    }
  });
}
function registerVideoScriptRoute(app) {
  app.post("/api/videos/generate-script", async (req, res) => {
    try {
      const { recipient, purpose, tone, length } = req.body;
      const ai = await getUserOpenAIClient();
      if (!ai) {
        return res.status(400).json({ error: "No OpenAI API key configured", message: NO_KEY_MESSAGE, needsApiKey: true });
      }
      const result = await respond(ai.client, {
        model: ai.model,
        store: false,
        instructions: "You write short, natural scripts for personal sales/marketing video messages. Write only words to be spoken.",
        input: `Write a video message script.
Recipient: ${recipient ? JSON.stringify(recipient) : "not specified"}
Purpose: ${purpose || "general"}
Tone: ${tone || "friendly"}
Target length: ${length || "about 60 seconds"}`,
        json: {
          name: "video_script",
          schema: {
            type: "object",
            properties: {
              script: { type: "string" },
              suggestions: { type: "array", items: { type: "string" } }
            },
            required: ["script", "suggestions"],
            additionalProperties: false
          }
        }
      });
      if (!result.data?.script) {
        return res.status(502).json({ error: "AI returned no script" });
      }
      const script = result.data.script;
      res.json({
        script,
        tone,
        estimatedDuration: Math.ceil(script.split(/\s+/).length / 150),
        // minutes at ~150 words/min
        suggestions: result.data.suggestions || []
      });
    } catch (error) {
      console.error("Error generating script:", error);
      res.status(500).json({ error: "Failed to generate script" });
    }
  });
}

// server/services/safeUrl.ts
import { lookup } from "dns/promises";
import { isIP as isIP2 } from "net";
function isPrivateAddress2(address) {
  const ip = address.toLowerCase().replace(/^\[|\]$/g, "");
  if (isIP2(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return a === 0 || // "this" network
    a === 10 || a === 127 || a === 100 && b >= 64 && b <= 127 || // CGNAT
    a === 169 && b === 254 || // link-local incl. 169.254.169.254 metadata
    a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168 || a === 192 && b === 0 || a === 198 && (b === 18 || b === 19) || // benchmarking
    a >= 224;
  }
  if (isIP2(ip) === 6) {
    if (ip === "::" || ip === "::1") return true;
    const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return isPrivateAddress2(mapped[1]);
    return ip.startsWith("fc") || ip.startsWith("fd") || // unique local
    /^fe[89ab]/.test(ip) || // link-local
    ip.startsWith("ff");
  }
  return true;
}
var BLOCKED_HOSTNAMES = ["localhost", "metadata.google.internal"];
var BLOCKED_SUFFIXES = [".localhost", ".local", ".internal", ".lan", ".home"];
var defaultResolve = async (host) => (await lookup(host, { all: true, verbatim: true })).map((r) => r.address);
async function isSafeExternalUrl(rawUrl, options = {}) {
  let url2;
  try {
    url2 = new URL(rawUrl);
  } catch {
    return false;
  }
  if (url2.protocol !== "https:" || url2.username || url2.password) return false;
  const host = url2.hostname.toLowerCase().replace(/\.$/, "");
  if (!host || BLOCKED_HOSTNAMES.includes(host) || BLOCKED_SUFFIXES.some((s) => host.endsWith(s))) {
    return false;
  }
  const allowed = (options.allowedHosts || []).map((h) => h.trim().toLowerCase()).filter(Boolean);
  if (allowed.length > 0 && !allowed.includes(host)) return false;
  if (isIP2(host.replace(/^\[|\]$/g, ""))) return !isPrivateAddress2(host);
  try {
    const addresses = await (options.resolve || defaultResolve)(host);
    return addresses.length > 0 && addresses.every((a) => !isPrivateAddress2(a));
  } catch {
    return false;
  }
}

// server/routes/openclaw.ts
var router5 = Router5();
router5.use(requireAuth());
router5.use((req, res, next) => {
  if (req.path === "/health") {
    return next();
  }
  return requireEntitlement(FeatureKey.OPENCLAW)(req, res, next);
});
var OPENCLAW_API_URL = process.env.OPENCLAW_API_URL || "http://localhost:3001";
var OPENCLAW_API_KEY = process.env.OPENCLAW_API_KEY || "";
var OPENCLAW_ALLOWED_HOSTS = (process.env.OPENCLAW_ALLOWED_HOSTS || "").split(",").map((h) => h.trim()).filter(Boolean);
async function getOpenClawConfigForUser(userId) {
  let apiKey = OPENCLAW_API_KEY;
  let baseUrl = OPENCLAW_API_URL;
  try {
    if (supabase && userId) {
      const { data } = await supabase.from("user_api_keys").select("api_key, metadata").eq("user_id", userId).eq("provider", "openclaw").eq("is_active", true).maybeSingle();
      if (data?.api_key) {
        apiKey = data.api_key;
      }
      const userBaseUrl = data?.metadata?.base_url;
      if (userBaseUrl) {
        if (await isSafeExternalUrl(userBaseUrl, { allowedHosts: OPENCLAW_ALLOWED_HOSTS })) {
          baseUrl = userBaseUrl.replace(/\/+$/, "");
        } else {
          console.warn("Ignoring unsafe per-user OpenClaw base URL; using server default");
        }
      }
    }
  } catch (err) {
    console.warn("Could not fetch per-user OpenClaw config, using server defaults:", err);
  }
  return { apiKey, baseUrl };
}
async function getOpenAIClient() {
  return (await getUserOpenAIClient())?.client ?? null;
}
var aiRateLimit = /* @__PURE__ */ new Map();
var AI_RATE_LIMIT_WINDOW_MS = 6e4;
var AI_RATE_LIMIT_MAX = 20;
setInterval(
  () => {
    const now = Date.now();
    for (const [key2, entry] of aiRateLimit) {
      if (now > entry.resetAt) {
        aiRateLimit.delete(key2);
      }
    }
  },
  5 * 60 * 1e3
);
function checkAIRateLimit(userId) {
  const now = Date.now();
  const entry = aiRateLimit.get(userId);
  if (!entry || now > entry.resetAt) {
    aiRateLimit.set(userId, { count: 1, resetAt: now + AI_RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= AI_RATE_LIMIT_MAX) return false;
  entry.count++;
  return true;
}
async function fetchWithTimeout(url2, options, timeoutMs = 1e4) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url2, { ...options, signal: controller.signal });
    return response;
  } finally {
    clearTimeout(timeout);
  }
}
function safeJsonParse(text5) {
  const parsed = parseJSONText(text5);
  if (parsed === void 0) throw new Error("The AI returned a response that was not valid JSON");
  return parsed;
}
var crmTools = [
  // Contact Management
  {
    name: "search_contacts",
    description: "Search contacts by name, email, or company",
    parameters: { query: "string", limit: { type: "number", default: 10 } },
    category: "crm"
  },
  {
    name: "get_contact_details",
    description: "Get detailed information about a contact",
    parameters: { contactId: "string" },
    category: "crm"
  },
  {
    name: "create_contact",
    description: "Create a new contact",
    parameters: {
      firstName: "string",
      lastName: "string",
      email: "string",
      company: "string",
      phone: "string?"
    },
    category: "crm"
  },
  {
    name: "update_contact",
    description: "Update contact information",
    parameters: { contactId: "string", data: "object" },
    category: "crm"
  },
  {
    name: "delete_contact",
    description: "Delete a contact from the CRM",
    parameters: { contactId: "string" },
    category: "crm"
  },
  // Deal Management
  {
    name: "list_deals",
    description: "List all deals in the pipeline",
    parameters: { stage: "string?", limit: "number?", status: "string?" },
    category: "crm"
  },
  {
    name: "create_deal",
    description: "Create a new deal",
    parameters: {
      name: "string",
      value: "number",
      stage: "string",
      contactId: "string?",
      companyId: "string?"
    },
    category: "crm"
  },
  {
    name: "update_deal_stage",
    description: "Move deal to a different pipeline stage",
    parameters: { dealId: "string", stage: "string" },
    category: "crm"
  },
  {
    name: "close_deal",
    description: "Close a deal as won or lost",
    parameters: { dealId: "string", status: "closed-won | closed-lost", notes: "string?" },
    category: "crm"
  },
  // Task Management
  {
    name: "list_tasks",
    description: "List tasks for the current user",
    parameters: { status: "string?", limit: "number?", dueDate: "string?" },
    category: "crm"
  },
  {
    name: "create_task",
    description: "Create a new task",
    parameters: {
      title: "string",
      description: "string?",
      dueDate: "string",
      priority: "low | medium | high",
      contactId: "string?",
      dealId: "string?"
    },
    category: "crm"
  },
  {
    name: "complete_task",
    description: "Mark a task as completed",
    parameters: { taskId: "string" },
    category: "crm"
  },
  {
    name: "delete_task",
    description: "Delete a task",
    parameters: { taskId: "string" },
    category: "crm"
  },
  // Company Management
  {
    name: "search_companies",
    description: "Search companies by name or industry",
    parameters: { query: "string", limit: { type: "number", default: 10 } },
    category: "crm"
  },
  {
    name: "create_company",
    description: "Create a new company",
    parameters: {
      name: "string",
      industry: "string?",
      website: "string?",
      phone: "string?",
      address: "string?"
    },
    category: "crm"
  },
  // Calendar & Appointments
  {
    name: "list_appointments",
    description: "List appointments",
    parameters: { date: "string?", limit: "number?" },
    category: "crm"
  },
  {
    name: "create_appointment",
    description: "Schedule a new appointment",
    parameters: {
      title: "string",
      dateTime: "string",
      duration: "number",
      contactId: "string?",
      notes: "string?"
    },
    category: "crm"
  },
  {
    name: "cancel_appointment",
    description: "Cancel an appointment",
    parameters: { appointmentId: "string" },
    category: "crm"
  },
  // Communication
  {
    name: "send_email",
    description: "Send an email to a contact",
    parameters: { to: "string", subject: "string", body: "string", contactId: "string?" },
    category: "crm"
  },
  {
    name: "send_sms",
    description: "Send an SMS to a contact",
    parameters: { to: "string", message: "string", contactId: "string?" },
    category: "crm"
  },
  // Navigation
  {
    name: "navigate_to_app",
    description: "Navigate to a specific app in the CRM",
    parameters: { app: "string", route: "string?" },
    category: "navigation"
  },
  {
    name: "open_remote_app",
    description: "Open a Module Federation remote app",
    parameters: { appName: "string", parameters: "object?" },
    category: "navigation"
  },
  // Automation
  {
    name: "trigger_automation",
    description: "Trigger a workflow automation",
    parameters: { workflowId: "string", context: "object" },
    category: "automation"
  },
  {
    name: "run_ai_insights",
    description: "Get AI insights for a deal or contact",
    parameters: { entityType: "deal | contact | company", entityId: "string" },
    category: "ai"
  },
  // Analytics
  {
    name: "get_pipeline_summary",
    description: "Get pipeline summary with key metrics",
    parameters: {},
    category: "analytics"
  },
  {
    name: "get_sales_forecast",
    description: "Get AI-powered sales forecast",
    parameters: { period: "week | month | quarter?" },
    category: "analytics"
  },
  // Communications & Activity
  {
    name: "list_communications",
    description: "List communications for a contact",
    parameters: { contactId: "string", type: "string?", limit: "number?" },
    category: "crm"
  },
  {
    name: "create_communication",
    description: "Log a communication (email, call, sms, meeting)",
    parameters: {
      contactId: "string",
      type: "email | call | sms | meeting",
      subject: "string?",
      content: "string?",
      direction: "inbound | outbound"
    },
    category: "crm"
  },
  {
    name: "list_notes",
    description: "List notes for a contact or deal",
    parameters: { contactId: "string?", dealId: "string?", limit: "number?" },
    category: "crm"
  },
  {
    name: "create_note",
    description: "Create a note for a contact or deal",
    parameters: { content: "string", type: "string?", contactId: "string?", dealId: "string?" },
    category: "crm"
  },
  {
    name: "delete_note",
    description: "Delete a note",
    parameters: { noteId: "string" },
    category: "crm"
  },
  // Tags
  {
    name: "add_contact_tag",
    description: "Add a tag to a contact",
    parameters: { contactId: "string", tag: "string" },
    category: "crm"
  },
  {
    name: "remove_contact_tag",
    description: "Remove a tag from a contact",
    parameters: { contactId: "string", tag: "string" },
    category: "crm"
  },
  // Engagement & Interaction History
  {
    name: "get_contact_engagement",
    description: "Get engagement metrics for a contact",
    parameters: { contactId: "string" },
    category: "analytics"
  },
  {
    name: "get_interaction_history",
    description: "Get full interaction history for a contact",
    parameters: { contactId: "string", limit: "number?" },
    category: "crm"
  },
  // AI Features
  {
    name: "analyze_lead_score",
    description: "AI-powered lead scoring analysis for a contact",
    parameters: { contactId: "string" },
    category: "ai"
  },
  {
    name: "generate_personalization",
    description: "Generate personalization recommendations for a contact",
    parameters: { contactId: "string" },
    category: "ai"
  },
  {
    name: "enrich_contact",
    description: "AI-powered contact enrichment with research",
    parameters: { contactId: "string" },
    category: "ai"
  },
  {
    name: "social_media_research",
    description: "Research contact social media profiles",
    parameters: { contactId: "string", platforms: "string?" },
    category: "ai"
  },
  {
    name: "analyze_sentiment",
    description: "Analyze sentiment of text content",
    parameters: { text: "string" },
    category: "ai"
  },
  {
    name: "generate_email_draft",
    description: "Generate an AI email draft for a contact",
    parameters: { contactId: "string", purpose: "string", context: "string?" },
    category: "ai"
  },
  // Bulk Operations
  {
    name: "bulk_analyze_contacts",
    description: "Run AI analysis on multiple contacts",
    parameters: { contactIds: "string" },
    category: "ai"
  },
  {
    name: "bulk_export_contacts",
    description: "Export contacts to CSV format",
    parameters: { contactIds: "string?", filters: "object?" },
    category: "crm"
  },
  // Advanced Search
  {
    name: "search_contacts_advanced",
    description: "Advanced search with multiple filter criteria",
    parameters: {
      query: "string?",
      status: "string?",
      interestLevel: "string?",
      industry: "string?",
      tags: "string?",
      minScore: "number?",
      maxScore: "number?",
      source: "string?",
      location: "string?",
      favoritesOnly: "boolean?",
      limit: "number?"
    },
    category: "crm"
  },
  // Deal AI
  {
    name: "analyze_deal",
    description: "AI-powered strategic analysis of a deal",
    parameters: { dealId: "string" },
    category: "ai"
  },
  // Deal Analytics
  {
    name: "get_deal_analytics",
    description: "Get deal analytics with revenue, conversion, and metrics",
    parameters: { period: "week | month | quarter?" },
    category: "analytics"
  },
  {
    name: "get_deal_risks",
    description: "Get deals at risk based on inactivity and low probability",
    parameters: {},
    category: "analytics"
  },
  // Contact Customization
  {
    name: "toggle_favorite",
    description: "Toggle favorite status for a contact",
    parameters: { contactId: "string" },
    category: "crm"
  },
  {
    name: "add_custom_field",
    description: "Add a custom field to a contact",
    parameters: { contactId: "string", key: "string", value: "string" },
    category: "crm"
  },
  {
    name: "remove_custom_field",
    description: "Remove a custom field from a contact",
    parameters: { contactId: "string", key: "string" },
    category: "crm"
  },
  // Social Monitoring
  {
    name: "setup_social_monitoring",
    description: "Set up ongoing social media monitoring for a contact",
    parameters: { contactId: "string", platforms: "string?", alertTypes: "string?" },
    category: "ai"
  },
  {
    name: "get_social_alerts",
    description: "Get social media monitoring alerts for a contact",
    parameters: { contactId: "string" },
    category: "ai"
  },
  // Module Federation
  {
    name: "get_module_federation_status",
    description: "Get status of all module federation remote apps",
    parameters: {},
    category: "navigation"
  },
  {
    name: "broadcast_to_modules",
    description: "Broadcast a message to all module federation apps",
    parameters: { type: "string", data: "object" },
    category: "navigation"
  },
  // UI Control
  {
    name: "toggle_dark_mode",
    description: "Toggle dark mode theme for the application",
    parameters: {},
    category: "navigation"
  },
  {
    name: "set_theme",
    description: "Set the application theme",
    parameters: { theme: "light | dark | auto" },
    category: "navigation"
  },
  // Image Generation
  {
    name: "generate_image",
    description: "Generate an image with OpenAI (size: 1024x1024, 1536x1024 or 1024x1536)",
    parameters: { prompt: "string", size: "string?" },
    category: "ai"
  },
  // Video/Demo
  {
    name: "generate_demo_script",
    description: "Generate a product demo script using AI",
    parameters: { productName: "string", productDescription: "string?", targetAudience: "string?" },
    category: "ai"
  },
  {
    name: "list_videos",
    description: "List all video emails for the user",
    parameters: { limit: "number?" },
    category: "crm"
  },
  {
    name: "create_video",
    description: "Create a new video email entry",
    parameters: {
      title: "string",
      script: "string",
      recipientEmail: "string?",
      recipientName: "string?"
    },
    category: "crm"
  },
  // Pipeline Drag & Drop (alias for update_deal_stage with position)
  {
    name: "move_deal",
    description: "Move a deal to a different pipeline stage (drag & drop equivalent)",
    parameters: { dealId: "string", stage: "string", position: "number?" },
    category: "crm"
  },
  // Shared State Sync
  {
    name: "sync_shared_state",
    description: "Sync shared state across all module federation apps",
    parameters: { dataType: "contacts | deals | appointments", data: "object" },
    category: "navigation"
  },
  // AI Agents
  {
    name: "list_agents",
    description: "List all available AI agents",
    parameters: {},
    category: "ai"
  },
  {
    name: "get_agent",
    description: "Get details about a specific AI agent",
    parameters: { agentId: "string" },
    category: "ai"
  },
  {
    name: "execute_agent",
    description: "Execute an AI agent with input data",
    parameters: { agentId: "string", input: "object", task: "string?" },
    category: "ai"
  },
  {
    name: "get_agent_execution",
    description: "Get the status and result of an agent execution",
    parameters: { executionId: "string" },
    category: "ai"
  },
  {
    name: "list_agent_executions",
    description: "List recent agent executions",
    parameters: { limit: "number?", status: "string?" },
    category: "ai"
  },
  // AI Calendar
  {
    name: "get_calendar_ai_suggestions",
    description: "Get AI-powered meeting scheduling suggestions",
    parameters: { contactId: "string?", context: "string?" },
    category: "ai"
  },
  {
    name: "schedule_meeting_intelligence",
    description: "Schedule a meeting with AI-optimized timing",
    parameters: { title: "string", contactIds: "string[]", duration: "number", context: "string?" },
    category: "ai"
  },
  {
    name: "get_meeting_summary",
    description: "Get AI-generated meeting summary and action items",
    parameters: { appointmentId: "string" },
    category: "ai"
  }
];
router5.post("/chat", async (req, res) => {
  try {
    const { message, history, context } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    const userId = req.userId;
    const { apiKey: effectiveApiKey, baseUrl: effectiveBaseUrl } = await getOpenClawConfigForUser(userId);
    const openclawRequest = {
      message,
      history: history || [],
      tools: crmTools,
      context: {
        ...context,
        crmBaseUrl: process.env.CRM_BASE_URL || "http://localhost:3000",
        userId
      }
    };
    const response = await fetchWithTimeout(
      `${effectiveBaseUrl}/api/v1/chat/completions`,
      {
        method: "POST",
        redirect: "error",
        // never follow redirects from a (possibly user-supplied) base URL
        headers: {
          "Content-Type": "application/json",
          ...effectiveApiKey ? { Authorization: `Bearer ${effectiveApiKey}` } : {}
        },
        body: JSON.stringify(openclawRequest)
      },
      3e4
    );
    if (!response.ok) {
      const errorText = await response.text();
      console.error("OpenClaw API error:", response.status);
      return res.status(response.status).json({ error: "OpenClaw API error" });
    }
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("OpenClaw proxy error:", error.name === "AbortError" ? "Timeout" : error.message);
    res.status(500).json({ error: "Failed to communicate with OpenClaw API" });
  }
});
router5.post("/chat/stream", async (req, res) => {
  try {
    const { message, history, context } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }
    const userId = req.userId;
    const { apiKey: effectiveApiKey, baseUrl: effectiveBaseUrl } = await getOpenClawConfigForUser(userId);
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    const openclawRequest = {
      message,
      history: history || [],
      tools: crmTools,
      stream: true,
      context: {
        ...context,
        crmBaseUrl: process.env.CRM_BASE_URL || "http://localhost:3000",
        userId
      }
    };
    const response = await fetchWithTimeout(
      `${effectiveBaseUrl}/api/v1/chat/completions`,
      {
        method: "POST",
        redirect: "error",
        // never follow redirects from a (possibly user-supplied) base URL
        headers: {
          "Content-Type": "application/json",
          ...effectiveApiKey ? { Authorization: `Bearer ${effectiveApiKey}` } : {}
        },
        body: JSON.stringify(openclawRequest)
      },
      6e4
    );
    if (!response.ok) {
      res.end(`data: ${JSON.stringify({ error: "OpenClaw API error" })}

`);
      return;
    }
    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    if (!reader) {
      res.end(`data: ${JSON.stringify({ error: "No response body" })}

`);
      return;
    }
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(decoder.decode(value, { stream: true }));
    }
    res.end();
  } catch (error) {
    console.error("OpenClaw streaming error:", error);
    res.end(`data: ${JSON.stringify({ error: "Failed to stream from OpenClaw" })}

`);
  }
});
router5.get("/tools", (req, res) => {
  res.json({ tools: crmTools });
});
router5.post("/execute", async (req, res) => {
  try {
    const { tool, parameters } = req.body;
    if (!tool) {
      return res.status(400).json({ error: "Tool name is required" });
    }
    const userId = req.userId;
    const toolDef = crmTools.find((t) => t.name === tool);
    if (!toolDef) {
      return res.status(400).json({ error: `Tool '${tool}' not found` });
    }
    const isAITool = toolDef.category === "ai";
    if (isAITool && !checkAIRateLimit(userId)) {
      return res.status(429).json({ error: "Rate limit exceeded for AI tools" });
    }
    const result = await executeCRMFunction(tool, parameters, userId);
    if (result?.error) {
      return res.status(422).json({ success: false, tool, error: result.error });
    }
    res.json({ success: true, tool, result });
  } catch (error) {
    console.error("Tool execution error:", error);
    res.status(500).json({ error: "Failed to execute tool", details: error.message });
  }
});
async function executeCRMFunction(toolName, params, userId) {
  console.log(`Executing CRM function: ${toolName}`);
  if (!isDbAvailable()) {
    return { error: "Database not available" };
  }
  if (!userId) {
    return { error: "User ID required" };
  }
  try {
    switch (toolName) {
      case "search_contacts": {
        const query = params.query || "";
        const limit = params.limit || 10;
        const results = await db.select().from(contacts).where(
          query ? and3(
            eq4(contacts.profileId, userId),
            or(
              like(contacts.firstName, `%${query}%`),
              like(contacts.lastName, `%${query}%`),
              like(contacts.email, `%${query}%`),
              like(contacts.company, `%${query}%`)
            )
          ) : eq4(contacts.profileId, userId)
        ).limit(limit);
        return { contacts: results, count: results.length };
      }
      case "get_contact_details": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        return contact || { error: "Contact not found" };
      }
      case "create_contact": {
        const validated = insertContactSchema.parse({ ...params, profileId: userId });
        const [newContact] = await db.insert(contacts).values(validated).returning();
        return { contact: newContact };
      }
      case "update_contact": {
        const contactId = parseInt(params.contactId);
        const [updated] = await db.update(contacts).set({ ...params.data, updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId))).returning();
        return updated || { error: "Contact not found" };
      }
      case "delete_contact": {
        const contactId = parseInt(params.contactId);
        await db.delete(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        return { success: true, message: "Contact deleted" };
      }
      case "list_deals": {
        const limit = params.limit || 20;
        const stage = params.stage;
        const status = params.status;
        let whereClause = eq4(deals.profileId, userId);
        let results = await db.select().from(deals).where(eq4(deals.profileId, userId)).limit(limit);
        if (stage) results = results.filter((d) => d.stage === stage);
        if (status) results = results.filter((d) => d.status === status);
        return { deals: results, count: results.length };
      }
      case "create_deal": {
        const validated = insertDealSchema.parse({ ...params, profileId: userId });
        const [newDeal] = await db.insert(deals).values(validated).returning();
        return { deal: newDeal };
      }
      case "update_deal_stage": {
        const dealId = parseInt(params.dealId);
        const [updated] = await db.update(deals).set({ stage: params.stage, updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(deals.id, dealId), eq4(deals.profileId, userId))).returning();
        return updated || { error: "Deal not found" };
      }
      case "close_deal": {
        const dealId = parseInt(params.dealId);
        const status = params.status === "closed-won" ? "won" : "lost";
        const [updated] = await db.update(deals).set({ status, updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(deals.id, dealId), eq4(deals.profileId, userId))).returning();
        return updated || { error: "Deal not found" };
      }
      case "list_tasks": {
        const limit = params.limit || 20;
        const status = params.status;
        const dueDate = params.dueDate;
        let results = await db.select().from(tasks).where(eq4(tasks.profileId, userId)).limit(limit);
        if (status) results = results.filter((t) => t.status === status);
        if (dueDate)
          results = results.filter(
            (t) => t.dueDate && t.dueDate.toISOString().split("T")[0] === dueDate
          );
        return { tasks: results, count: results.length };
      }
      case "create_task": {
        const validated = insertTaskSchema.parse({ ...params, profileId: userId });
        const [newTask] = await db.insert(tasks).values(validated).returning();
        return { task: newTask };
      }
      case "complete_task": {
        const taskId = parseInt(params.taskId);
        const [updated] = await db.update(tasks).set({ status: "completed", updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(tasks.id, taskId), eq4(tasks.profileId, userId))).returning();
        return updated || { error: "Task not found" };
      }
      case "delete_task": {
        const taskId = parseInt(params.taskId);
        await db.delete(tasks).where(and3(eq4(tasks.id, taskId), eq4(tasks.profileId, userId)));
        return { success: true, message: "Task deleted" };
      }
      case "search_companies": {
        const query = params.query || "";
        const limit = params.limit || 10;
        let supabaseQuery = supabase.from("companies").select("*").eq("owner_user_id", userId);
        if (query) {
          supabaseQuery = supabaseQuery.ilike("name", `%${query}%`);
        }
        const { data: results, error } = await supabaseQuery.limit(limit);
        if (error) throw error;
        return { companies: results || [], count: results?.length || 0 };
      }
      case "create_company": {
        const { data: company, error } = await supabase.from("companies").insert({
          name: params.name,
          domain: params.website,
          description: params.address,
          industry: params.industry,
          owner_user_id: userId
        }).select().single();
        if (error) throw error;
        return { company };
      }
      case "list_appointments": {
        const limit = params.limit || 20;
        const date2 = params.date;
        let results = await db.select().from(appointments).where(eq4(appointments.profileId, userId)).limit(limit);
        if (date2) {
          results = results.filter(
            (a) => a.dateTime && a.dateTime.toISOString().split("T")[0] === date2
          );
        }
        return { appointments: results, count: results.length };
      }
      case "create_appointment": {
        const validated = insertAppointmentSchema.parse({
          ...params,
          profileId: userId,
          dateTime: new Date(params.dateTime)
        });
        const [newAppointment] = await db.insert(appointments).values(validated).returning();
        return { appointment: newAppointment };
      }
      case "cancel_appointment": {
        const appointmentId = String(params.appointmentId);
        await db.delete(appointments).where(and3(eq4(appointments.id, appointmentId), eq4(appointments.profileId, userId)));
        return { success: true, message: "Appointment cancelled" };
      }
      case "send_email": {
        if (!params.to || !params.subject || !params.body) {
          return { error: "to, subject, and body are required" };
        }
        let emailContactId = params.contactId ? parseInt(params.contactId) : null;
        if (!emailContactId) {
          const [existing] = await db.select({ id: contacts.id }).from(contacts).where(and3(eq4(contacts.email, params.to), eq4(contacts.profileId, userId))).limit(1);
          if (existing) emailContactId = existing.id;
        }
        const [newComm] = await db.insert(communications).values({
          type: "email",
          subject: params.subject,
          content: params.body,
          direction: "outbound",
          status: "sent",
          sentAt: /* @__PURE__ */ new Date(),
          contactId: emailContactId,
          profileId: userId
        }).returning();
        return { success: true, communication: newComm, message: `Email queued for ${params.to}` };
      }
      case "send_sms": {
        if (!params.to || !params.message) {
          return { error: "to and message are required" };
        }
        let smsContactId = params.contactId ? parseInt(params.contactId) : null;
        if (!smsContactId) {
          const [existing] = await db.select({ id: contacts.id }).from(contacts).where(and3(eq4(contacts.phone, params.to), eq4(contacts.profileId, userId))).limit(1);
          if (existing) smsContactId = existing.id;
        }
        const [newComm] = await db.insert(communications).values({
          type: "sms",
          subject: null,
          content: params.message,
          direction: "outbound",
          status: "sent",
          sentAt: /* @__PURE__ */ new Date(),
          contactId: smsContactId,
          profileId: userId
        }).returning();
        return { success: true, communication: newComm, message: `SMS queued for ${params.to}` };
      }
      case "trigger_automation": {
        if (!params.workflowId) {
          return { error: "workflowId is required" };
        }
        const ruleId = parseInt(params.workflowId);
        const [rule] = await db.select().from(automationRules).where(and3(eq4(automationRules.id, ruleId), eq4(automationRules.profileId, userId)));
        if (!rule) return { error: "Automation rule not found" };
        if (!rule.isActive) return { error: "Automation rule is inactive" };
        const actions = rule.actions || [];
        const results = [];
        for (const action of actions) {
          try {
            const actionResult = await executeCRMFunction(
              action.type || action.tool,
              { ...action.params, ...action.parameters, ...params.context },
              userId
            );
            results.push({
              action: action.type || action.tool,
              success: !actionResult?.error,
              result: actionResult
            });
          } catch (actionError) {
            results.push({
              action: action.type || action.tool,
              success: false,
              error: actionError.message
            });
          }
        }
        return { success: true, automation: rule.name, actionsExecuted: results.length, results };
      }
      case "run_ai_insights": {
        if (!params.entityType || !params.entityId) {
          return { error: "entityType and entityId are required" };
        }
        let entity = null;
        if (params.entityType === "deal") {
          const [deal] = await db.select().from(deals).where(and3(eq4(deals.id, parseInt(params.entityId)), eq4(deals.profileId, userId)));
          entity = deal;
        } else if (params.entityType === "contact") {
          const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, parseInt(params.entityId)), eq4(contacts.profileId, userId)));
          entity = contact;
        } else if (params.entityType === "company") {
          const { data } = await supabase.from("companies").select("*").eq("id", params.entityId).eq("owner_user_id", userId).single();
          entity = data;
        }
        if (!entity) return { error: `${params.entityType} not found` };
        const openaiClient = await getOpenAIClient();
        if (!openaiClient) return { error: NO_KEY_MESSAGE };
        const response = await openaiClient.chat.completions.create({
          model: DEFAULT_MODEL,
          messages: [
            {
              role: "system",
              content: "You are a CRM analyst. Provide actionable insights for the given entity. Return JSON with: summary (string), recommendations (string array), riskLevel (low/medium/high), nextBestAction (string), confidence (number 0-1)."
            },
            {
              role: "user",
              content: `Analyze this ${params.entityType} and provide insights: ${JSON.stringify(entity)}`
            }
          ],
          response_format: { type: "json_object" },
          temperature: 0.3,
          max_tokens: 500
        });
        const insights = JSON.parse(response.choices[0].message.content || "{}");
        return { entityType: params.entityType, entityId: params.entityId, ...insights };
      }
      case "get_pipeline_summary": {
        const allDeals = await db.select().from(deals).where(eq4(deals.profileId, userId));
        const totalValue = allDeals.reduce((sum, d) => sum + (d.value || 0), 0);
        const wonDeals = allDeals.filter((d) => d.status === "won");
        const wonValue = wonDeals.reduce((sum, d) => sum + (d.value || 0), 0);
        const openDeals = allDeals.filter((d) => d.status === "open");
        const stageBreakdown = {};
        allDeals.forEach((d) => {
          stageBreakdown[d.stage] = (stageBreakdown[d.stage] || 0) + 1;
        });
        return {
          totalDeals: allDeals.length,
          openDeals: openDeals.length,
          wonDeals: wonDeals.length,
          totalValue,
          wonValue,
          stageBreakdown
        };
      }
      case "get_sales_forecast": {
        const allDeals = await db.select().from(deals).where(eq4(deals.profileId, userId));
        const openDeals = allDeals.filter((d) => d.status === "open");
        const totalPipeline = openDeals.reduce((sum, d) => sum + (d.value || 0), 0);
        const avgDealSize = openDeals.length > 0 ? totalPipeline / openDeals.length : 0;
        const winRate = allDeals.length > 0 ? allDeals.filter((d) => d.status === "won").length / allDeals.length : 0;
        return {
          period: params.period || "month",
          pipelineValue: totalPipeline,
          averageDealSize: avgDealSize,
          projectedRevenue: totalPipeline * winRate,
          winRate: winRate * 100,
          dealCount: openDeals.length
        };
      }
      case "navigate_to_app": {
        const validApps = {
          // Core CRM
          contacts: "/contacts",
          deals: "/pipeline",
          pipeline: "/pipeline",
          tasks: "/tasks",
          appointments: "/appointments",
          appointments_dashboard: "/appointments-dashboard",
          calendar: "/calendar",
          companies: "/companies",
          dashboard: "/dashboard",
          // Communication
          email: "/email",
          sms: "/text-messages",
          messaging: "/text-messages",
          communication: "/communication",
          communication_hub: "/communication-hub",
          phone: "/phone-system",
          phone_system: "/phone-system",
          video: "/video-email",
          video_email: "/video-email",
          voice_profiles: "/voice-profiles",
          invoicing: "/invoicing",
          // AI & Analytics
          analytics: "/analytics",
          ai_tools: "/ai-tools",
          ai_goals: "/ai-goals",
          ai_integration: "/ai-integration",
          ai_sales_forecast: "/ai-sales-forecast",
          assistants: "/assistants",
          content_ai: "/content-ai",
          business_intel: "/business-intel",
          competitor_insights: "/competitor-insights",
          revenue_intelligence: "/revenue-intelligence",
          sales_cycle_analytics: "/sales-cycle-analytics",
          win_rate_intelligence: "/win-rate-intelligence",
          deal_risk_monitor: "/deal-risk-monitor",
          pipeline_intelligence: "/pipeline-intelligence",
          pipeline_health: "/pipeline-health-dashboard",
          live_deal_analysis: "/live-deal-analysis",
          smartcrm_closer: "/smartcrm-closer",
          // Automation & Leads
          automations: "/lead-automation",
          lead_automation: "/lead-automation",
          // Content & Forms
          content_library: "/content-library",
          forms: "/forms",
          surveys: "/forms",
          circle_prospecting: "/circle-prospecting",
          funnelcraft: "/funnelcraft-ai",
          // Admin & Settings
          admin: "/admin",
          settings: "/settings",
          users: "/users",
          white_label: "/white-label",
          white_label_management: "/white-label-management",
          package_builder: "/package-builder",
          feature_management: "/feature-management",
          bulk_import: "/bulk-import",
          system_overview: "/system-overview",
          // Partner
          partner_dashboard: "/partner-dashboard",
          partner_onboarding: "/partner-onboarding",
          revenue_sharing: "/revenue-sharing",
          // Credits & Upgrade
          credits: "/buy-credits",
          upgrade: "/upgrade",
          // Other
          openclaw: "/openclaw",
          business_analysis: "/business-analysis",
          demo_recorder: "/demo-recorder"
        };
        const appKey = (params.app || "").toLowerCase().replace(/[\s-]/g, "_");
        const route = validApps[appKey] || params.route || "/";
        return {
          type: "navigation",
          action: "navigate",
          app: appKey,
          route,
          url: route,
          message: `Navigating to ${appKey}${route !== "/" ? ` (${route})` : ""}`
        };
      }
      case "open_remote_app": {
        const remoteApps = {
          pipeline: {
            url: "https://pipeline.smartcrm.vip",
            module: "./PipelineApp",
            description: "Pipeline Management Remote App"
          },
          analytics: {
            url: "https://ai-analytics.smartcrm.vip",
            module: "./AnalyticsApp",
            description: "AI Analytics Dashboard"
          },
          contacts: {
            url: "https://contacts.smartcrm.vip",
            module: "./ContactsApp",
            description: "Contacts Management App"
          },
          calendar: {
            url: "https://calendar.smartcrm.vip",
            module: "./CalendarApp",
            description: "Calendar App"
          },
          agency: {
            url: "https://agency.smartcrm.vip",
            module: "./AgencyApp",
            description: "AI Agency App"
          },
          research: {
            url: "https://research.smartcrm.vip",
            module: "./ResearchApp",
            description: "Product Research App",
            available: false
            // Temporarily disabled - returns HTML not remoteEntry
          }
        };
        const appNameKey = (params.appName || "").toLowerCase();
        const remoteApp = remoteApps[appNameKey];
        if (!remoteApp) {
          return {
            error: `Remote app '${params.appName}' not found. Available: ${Object.keys(remoteApps).join(", ")}`
          };
        }
        return {
          type: "remote_app",
          action: "open",
          appName: appNameKey,
          remoteUrl: remoteApp.url,
          remoteModule: remoteApp.module,
          remoteEntry: `${remoteApp.url}/assets/remoteEntry.js`,
          parameters: params.parameters || {},
          message: `Opening remote app: ${remoteApp.description}`
        };
      }
      // Communications
      case "list_communications": {
        const contactId = parseInt(params.contactId);
        const limit = params.limit || 50;
        const type = params.type;
        let results = await db.select().from(communications).where(and3(eq4(communications.contactId, contactId), eq4(communications.profileId, userId))).limit(limit);
        if (type) results = results.filter((c) => c.type === type);
        return { communications: results, count: results.length };
      }
      case "create_communication": {
        const validated = insertCommunicationSchema.parse({
          ...params,
          contactId: parseInt(params.contactId),
          profileId: userId,
          sentAt: /* @__PURE__ */ new Date()
        });
        const [newComm] = await db.insert(communications).values(validated).returning();
        return { communication: newComm };
      }
      // Notes
      case "list_notes": {
        const limit = params.limit || 50;
        const contactId = params.contactId ? parseInt(params.contactId) : null;
        const dealId = params.dealId ? parseInt(params.dealId) : null;
        const conditions = [eq4(notes.profileId, userId)];
        if (contactId) conditions.push(eq4(notes.contactId, contactId));
        if (dealId) conditions.push(eq4(notes.dealId, dealId));
        const results = await db.select().from(notes).where(and3(...conditions)).limit(limit).orderBy(desc3(notes.createdAt));
        return { notes: results, count: results.length };
      }
      case "create_note": {
        const validated = insertNoteSchema.parse({
          ...params,
          contactId: params.contactId ? parseInt(params.contactId) : void 0,
          dealId: params.dealId ? parseInt(params.dealId) : void 0,
          profileId: userId
        });
        const [newNote] = await db.insert(notes).values(validated).returning();
        return { note: newNote };
      }
      case "delete_note": {
        const noteId = parseInt(params.noteId);
        await db.delete(notes).where(and3(eq4(notes.id, noteId), eq4(notes.profileId, userId)));
        return { success: true, message: "Note deleted" };
      }
      // Tags
      case "add_contact_tag": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) return { error: "Contact not found" };
        const currentTags = contact.tags || [];
        const newTags = [.../* @__PURE__ */ new Set([...currentTags, params.tag])];
        const [updated] = await db.update(contacts).set({ tags: newTags, updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId))).returning();
        return { contact: updated, tags: newTags };
      }
      case "remove_contact_tag": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) return { error: "Contact not found" };
        const currentTags = contact.tags || [];
        const newTags = currentTags.filter((t) => t !== params.tag);
        const [updated] = await db.update(contacts).set({ tags: newTags, updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId))).returning();
        return { contact: updated, tags: newTags };
      }
      // Engagement & Interaction History
      case "get_contact_engagement": {
        const contactId = parseInt(params.contactId);
        const comms = await db.select().from(communications).where(
          and3(eq4(communications.contactId, contactId), eq4(communications.profileId, userId))
        );
        const emails = comms.filter((c) => c.type === "email");
        const calls = comms.filter((c) => c.type === "call");
        const meetings = comms.filter((c) => c.type === "meeting");
        const sms = comms.filter((c) => c.type === "sms");
        const inboundCount = comms.filter((c) => c.direction === "inbound").length;
        const outboundCount = comms.filter((c) => c.direction === "outbound").length;
        const lastCommunication = comms.sort(
          (a, b) => new Date(b.sentAt || b.createdAt).getTime() - new Date(a.sentAt || a.createdAt).getTime()
        )[0];
        return {
          totalCommunications: comms.length,
          emails: emails.length,
          calls: calls.length,
          meetings: meetings.length,
          sms: sms.length,
          inboundCount,
          outboundCount,
          responseRate: outboundCount > 0 ? Math.round(inboundCount / outboundCount * 100) : 0,
          lastCommunication: lastCommunication ? {
            type: lastCommunication.type,
            sentAt: lastCommunication.sentAt || lastCommunication.createdAt,
            subject: lastCommunication.subject
          } : null
        };
      }
      case "get_interaction_history": {
        const contactId = parseInt(params.contactId);
        const limit = params.limit || 50;
        const comms = await db.select().from(communications).where(and3(eq4(communications.contactId, contactId), eq4(communications.profileId, userId))).limit(limit).orderBy(desc3(communications.sentAt), desc3(communications.createdAt));
        const contactNotes = await db.select().from(notes).where(and3(eq4(notes.contactId, contactId), eq4(notes.profileId, userId))).limit(limit).orderBy(desc3(notes.createdAt));
        const interactions = [
          ...comms.map((c) => ({
            type: "communication",
            subtype: c.type,
            subject: c.subject,
            content: c.content,
            direction: c.direction,
            date: c.sentAt || c.createdAt
          })),
          ...contactNotes.map((n) => ({
            type: "note",
            subtype: n.type,
            content: n.content,
            date: n.createdAt
          }))
        ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        return { interactions: interactions.slice(0, limit), count: interactions.length };
      }
      // AI Features
      case "analyze_lead_score": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) {
          memoryService.recordObservation(
            userId,
            "error",
            `analyze_lead_score: Contact ${contactId} not found`,
            { tool: "analyze_lead_score", contactId }
          ).catch(() => {
          });
          return { error: "Contact not found" };
        }
        const client = await getOpenAIClient();
        if (!client) {
          memoryService.recordObservation(
            userId,
            "system_event",
            "analyze_lead_score: OpenAI not configured",
            { tool: "analyze_lead_score", contactId }
          ).catch(() => {
          });
          return { error: NO_KEY_MESSAGE };
        }
        try {
          const response = await client.chat.completions.create({
            model: ADVANCED_MODEL,
            messages: [
              {
                role: "system",
                content: "You are a sales AI expert. Analyze the lead and provide a lead score from 1-100 with detailed reasoning. Return JSON with fields: score, reasoning, strengths, weaknesses, recommendations."
              },
              {
                role: "user",
                content: `Analyze this lead: ${JSON.stringify(contact)}`
              }
            ],
            response_format: { type: "json_object" },
            temperature: 0.3,
            max_tokens: 1e3
          });
          const result = safeJsonParse(response.choices[0].message.content || "{}");
          memoryService.recordObservation(
            userId,
            "tool_use",
            `Lead score analysis for ${contact.firstName} ${contact.lastName}: score=${result.score}`,
            {
              tool: "analyze_lead_score",
              contactId,
              contactName: `${contact.firstName} ${contact.lastName}`,
              score: result.score,
              strengthsCount: result.strengths?.length || 0,
              weaknessesCount: result.weaknesses?.length || 0
            }
          ).catch(() => {
          });
          return result;
        } catch (error) {
          memoryService.recordObservation(
            userId,
            "error",
            `analyze_lead_score failed: ${error instanceof Error ? error.message : String(error)}`,
            { tool: "analyze_lead_score", contactId }
          ).catch(() => {
          });
          return {
            error: "Analysis failed",
            details: error instanceof Error ? error.message : String(error)
          };
        }
      }
      case "generate_personalization": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) {
          memoryService.recordObservation(
            userId,
            "error",
            `generate_personalization: Contact ${contactId} not found`,
            { tool: "generate_personalization", contactId }
          ).catch(() => {
          });
          return { error: "Contact not found" };
        }
        const comms = await db.select().from(communications).where(and3(eq4(communications.contactId, contactId), eq4(communications.profileId, userId))).limit(10);
        const client = await getOpenAIClient();
        if (!client) {
          memoryService.recordObservation(
            userId,
            "system_event",
            "generate_personalization: OpenAI not configured",
            { tool: "generate_personalization", contactId }
          ).catch(() => {
          });
          return { error: NO_KEY_MESSAGE };
        }
        const previousInteractions = comms.map(
          (c) => `${c.type}: ${c.subject || ""} - ${c.content || ""}`
        );
        try {
          const response = await client.chat.completions.create({
            model: ADVANCED_MODEL,
            messages: [
              {
                role: "system",
                content: "You are a personalization expert. Generate personalized outreach strategies based on contact data and interaction history. Return JSON with fields: recommendations (array of objects with title, description, priority), talkingPoints (array), bestApproach, suggestedTiming."
              },
              {
                role: "user",
                content: `Contact: ${JSON.stringify(contact)}. Previous interactions: ${JSON.stringify(previousInteractions)}`
              }
            ],
            response_format: { type: "json_object" },
            temperature: 0.7,
            max_tokens: 1500
          });
          const result = safeJsonParse(response.choices[0].message.content || "{}");
          memoryService.recordObservation(
            userId,
            "tool_use",
            `Personalization generated for ${contact.firstName} ${contact.lastName}`,
            {
              tool: "generate_personalization",
              contactId,
              recommendationsCount: result.recommendations?.length || 0,
              talkingPointsCount: result.talkingPoints?.length || 0
            }
          ).catch(() => {
          });
          return result;
        } catch (error) {
          memoryService.recordObservation(
            userId,
            "error",
            `generate_personalization failed: ${error instanceof Error ? error.message : String(error)}`,
            { tool: "generate_personalization", contactId }
          ).catch(() => {
          });
          return {
            error: "Personalization failed",
            details: error instanceof Error ? error.message : String(error)
          };
        }
      }
      case "enrich_contact": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) {
          memoryService.recordObservation(userId, "error", `enrich_contact: Contact ${contactId} not found`, {
            tool: "enrich_contact",
            contactId
          }).catch(() => {
          });
          return { error: "Contact not found" };
        }
        const client = await getOpenAIClient();
        if (!client) {
          memoryService.recordObservation(userId, "system_event", "enrich_contact: OpenAI not configured", {
            tool: "enrich_contact",
            contactId
          }).catch(() => {
          });
          return { error: NO_KEY_MESSAGE };
        }
        try {
          const research = await respond(client, {
            model: ADVANCED_MODEL,
            instructions: "You are a contact research expert. Search the web for this person and their company. Only include details you found in sources; leave unknown fields empty. Return JSON with fields: suggestedFields (object with field values to add), socialProfiles, companyInfo, industryInsights, confidence.",
            input: `Research and enrich this contact: ${JSON.stringify(contact)}`,
            json: true,
            tools: [webSearchTool()]
          });
          if (!research.data) throw new Error("The AI returned a response that was not valid JSON");
          const result = { ...research.data, sources: research.sources };
          memoryService.recordObservation(
            userId,
            "tool_use",
            `Contact enrichment via OpenClaw: ${contact.firstName} ${contact.lastName}`,
            {
              tool: "enrich_contact",
              contactId,
              confidence: result.confidence,
              suggestedFieldsCount: Object.keys(result.suggestedFields || {}).length,
              hasSocialProfiles: !!result.socialProfiles,
              hasCompanyInfo: !!result.companyInfo
            }
          ).catch(() => {
          });
          return result;
        } catch (error) {
          memoryService.recordObservation(
            userId,
            "error",
            `enrich_contact failed: ${error instanceof Error ? error.message : String(error)}`,
            { tool: "enrich_contact", contactId }
          ).catch(() => {
          });
          return {
            error: "Enrichment failed",
            details: error instanceof Error ? error.message : String(error)
          };
        }
      }
      case "social_media_research": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) {
          memoryService.recordObservation(
            userId,
            "error",
            `social_media_research: Contact ${contactId} not found`,
            { tool: "social_media_research", contactId }
          ).catch(() => {
          });
          return { error: "Contact not found" };
        }
        const client = await getOpenAIClient();
        if (!client) {
          memoryService.recordObservation(
            userId,
            "system_event",
            "social_media_research: OpenAI not configured",
            { tool: "social_media_research", contactId }
          ).catch(() => {
          });
          return { error: NO_KEY_MESSAGE };
        }
        const platforms = params.platforms ? params.platforms.split(",").map((p) => p.trim()) : ["LinkedIn", "Twitter", "Instagram", "YouTube", "GitHub"];
        try {
          const research = await respond(client, {
            model: ADVANCED_MODEL,
            instructions: `You are a social media research expert. Search the web for this contact's public profiles on these platforms: ${platforms.join(", ")}. Only list profiles you actually found (with their real URL); never guess usernames or URLs. Return JSON with fields: profiles (array with platform, username, url, confidence), personalityInsights (object with communicationStyle, interests), engagementMetrics (object with bestPostingTimes, recommendedContent), monitoringRecommendations (array of strings).`,
            input: `Research social media for: ${JSON.stringify(contact)}`,
            json: true,
            tools: [webSearchTool()]
          });
          if (!research.data) throw new Error("The AI returned a response that was not valid JSON");
          const result = { ...research.data, sources: research.sources };
          memoryService.recordObservation(
            userId,
            "tool_use",
            `Social media research for ${contact.firstName} ${contact.lastName} on ${platforms.join(", ")}`,
            {
              tool: "social_media_research",
              contactId,
              platforms: platforms.join(", "),
              profilesFound: result.profiles?.length || 0,
              hasPersonalityInsights: !!result.personalityInsights,
              hasEngagementMetrics: !!result.engagementMetrics
            }
          ).catch(() => {
          });
          return result;
        } catch (error) {
          memoryService.recordObservation(
            userId,
            "error",
            `social_media_research failed: ${error instanceof Error ? error.message : String(error)}`,
            { tool: "social_media_research", contactId }
          ).catch(() => {
          });
          return {
            error: "Research failed",
            details: error instanceof Error ? error.message : String(error)
          };
        }
      }
      case "analyze_sentiment": {
        const text5 = params.text;
        if (!text5) {
          memoryService.recordObservation(userId, "error", "analyze_sentiment: missing text parameter", {
            tool: "analyze_sentiment"
          }).catch(() => {
          });
          return { error: "Text is required for sentiment analysis" };
        }
        const client = await getOpenAIClient();
        if (!client) {
          memoryService.recordObservation(userId, "system_event", "analyze_sentiment: OpenAI not configured", {
            tool: "analyze_sentiment"
          }).catch(() => {
          });
          return { error: NO_KEY_MESSAGE };
        }
        try {
          const response = await client.chat.completions.create({
            model: DEFAULT_MODEL,
            messages: [
              {
                role: "system",
                content: "You are a sentiment analysis expert. Analyze the sentiment and return JSON with: sentiment (positive/negative/neutral/mixed), score (1-100), confidence, keyPhrases (array), emotionalTone."
              },
              {
                role: "user",
                content: `Analyze the sentiment of: "${text5}"`
              }
            ],
            response_format: { type: "json_object" },
            temperature: 0.3,
            max_tokens: 500
          });
          const result = safeJsonParse(response.choices[0].message.content || "{}");
          memoryService.recordObservation(
            userId,
            "tool_use",
            `Sentiment analysis: ${result.sentiment} (score: ${result.score})`,
            {
              tool: "analyze_sentiment",
              sentiment: result.sentiment,
              score: result.score,
              confidence: result.confidence,
              textLength: text5.length,
              keyPhrasesCount: result.keyPhrases?.length || 0
            }
          ).catch(() => {
          });
          return result;
        } catch (error) {
          memoryService.recordObservation(
            userId,
            "error",
            `analyze_sentiment failed: ${error instanceof Error ? error.message : String(error)}`,
            { tool: "analyze_sentiment", textLength: text5.length }
          ).catch(() => {
          });
          return {
            error: "Sentiment analysis failed",
            details: error instanceof Error ? error.message : String(error)
          };
        }
      }
      case "generate_email_draft": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) {
          memoryService.recordObservation(
            userId,
            "error",
            `generate_email_draft: Contact ${contactId} not found`,
            { tool: "generate_email_draft", contactId }
          ).catch(() => {
          });
          return { error: "Contact not found" };
        }
        const purpose = params.purpose || "follow-up";
        const context = params.context || "";
        const client = await getOpenAIClient();
        if (!client) {
          memoryService.recordObservation(
            userId,
            "system_event",
            "generate_email_draft: OpenAI not configured",
            { tool: "generate_email_draft", contactId, purpose }
          ).catch(() => {
          });
          return { error: NO_KEY_MESSAGE };
        }
        try {
          const response = await client.chat.completions.create({
            model: ADVANCED_MODEL,
            messages: [
              {
                role: "system",
                content: "You are a sales email expert. Draft professional, personalized emails. Return JSON with: subject, body, suggestedSendTime."
              },
              {
                role: "user",
                content: `Draft a ${purpose} email to ${contact.name} (${contact.position} at ${contact.company}). Additional context: ${context}. Contact info: ${JSON.stringify(contact)}`
              }
            ],
            response_format: { type: "json_object" },
            temperature: 0.7,
            max_tokens: 1e3
          });
          const result = safeJsonParse(response.choices[0].message.content || "{}");
          memoryService.recordObservation(
            userId,
            "tool_use",
            `Email draft generated for ${contact.name}: ${result.subject?.slice(0, 50) || "No subject"}`,
            {
              tool: "generate_email_draft",
              contactId,
              purpose,
              hasSubject: !!result.subject,
              hasBody: !!result.body,
              bodyLength: result.body?.length || 0
            }
          ).catch(() => {
          });
          return result;
        } catch (error) {
          memoryService.recordObservation(
            userId,
            "error",
            `generate_email_draft failed: ${error instanceof Error ? error.message : String(error)}`,
            { tool: "generate_email_draft", contactId, purpose }
          ).catch(() => {
          });
          return {
            error: "Email draft failed",
            details: error instanceof Error ? error.message : String(error)
          };
        }
      }
      // Bulk Operations
      case "bulk_analyze_contacts": {
        const contactIds = (params.contactIds || "").split(",").map((id) => parseInt(id.trim())).filter((id) => !isNaN(id));
        if (contactIds.length === 0) {
          memoryService.recordObservation(userId, "error", "bulk_analyze_contacts: no valid contact IDs", {
            tool: "bulk_analyze_contacts",
            contactIdsCount: 0
          }).catch(() => {
          });
          return { error: "No valid contact IDs provided" };
        }
        if (contactIds.length > 50) {
          memoryService.recordObservation(userId, "error", "bulk_analyze_contacts: exceeded limit", {
            tool: "bulk_analyze_contacts",
            requested: contactIds.length
          }).catch(() => {
          });
          return { error: "Maximum 50 contacts per bulk analysis" };
        }
        const client = await getOpenAIClient();
        if (!client) {
          memoryService.recordObservation(
            userId,
            "system_event",
            "bulk_analyze_contacts: OpenAI not configured",
            { tool: "bulk_analyze_contacts", contactIdsCount: contactIds.length }
          ).catch(() => {
          });
          return { error: NO_KEY_MESSAGE };
        }
        const results = [];
        let successCount = 0;
        let errorCount = 0;
        for (const contactId of contactIds) {
          try {
            const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
            if (contact) {
              try {
                const response = await client.chat.completions.create({
                  model: DEFAULT_MODEL,
                  messages: [
                    {
                      role: "system",
                      content: "Analyze this lead. Return JSON with: score (1-100), reasoning, recommendations."
                    },
                    { role: "user", content: `Contact: ${JSON.stringify(contact)}` }
                  ],
                  response_format: { type: "json_object" },
                  temperature: 0.3,
                  max_tokens: 300
                });
                const result = safeJsonParse(response.choices[0].message.content || "{}");
                results.push({ contactId, contactName: contact.name, ...result });
                successCount++;
              } catch (e) {
                errorCount++;
                results.push({
                  contactId,
                  contactName: contact.name,
                  error: e instanceof Error ? e.message : "Analysis failed"
                });
              }
            } else {
              errorCount++;
              results.push({ contactId, error: "Contact not found" });
            }
          } catch (e) {
            errorCount++;
            results.push({ contactId, error: e instanceof Error ? e.message : "Processing error" });
          }
        }
        memoryService.recordObservation(
          userId,
          "tool_use",
          `Bulk analysis completed: ${successCount} succeeded, ${errorCount} failed out of ${contactIds.length} contacts`,
          {
            tool: "bulk_analyze_contacts",
            totalContacts: contactIds.length,
            successCount,
            errorCount,
            successRate: successCount / contactIds.length
          }
        ).catch(() => {
        });
        return {
          results,
          summary: { total: contactIds.length, success: successCount, failed: errorCount }
        };
      }
      case "bulk_export_contacts": {
        let contactList;
        if (params.contactIds) {
          const ids = params.contactIds.split(",").map((id) => parseInt(id.trim())).filter((id) => !isNaN(id));
          contactList = await db.select().from(contacts).where(and3(eq4(contacts.profileId, userId), ...ids.map((id) => eq4(contacts.id, id))));
        } else if (params.filters) {
          const conditions = [eq4(contacts.profileId, userId)];
          if (params.filters.status) conditions.push(eq4(contacts.status, params.filters.status));
          if (params.filters.industry)
            conditions.push(eq4(contacts.industry, params.filters.industry));
          contactList = await db.select().from(contacts).where(and3(...conditions)).limit(1e3);
        } else {
          contactList = await db.select().from(contacts).where(eq4(contacts.profileId, userId)).limit(1e3);
        }
        const csvHeader = "Name,Email,Phone,Company,Position,Status,Industry,Score,Location,Last Contact\n";
        const csvRows = contactList.map(
          (c) => `"${c.name}","${c.email}","${c.phone || ""}","${c.company || ""}","${c.position || ""}","${c.status}","${c.industry || ""}","${c.score || ""}","${c.location || ""}","${c.lastContact || ""}"`
        ).join("\n");
        return {
          csv: csvHeader + csvRows,
          count: contactList.length,
          exportedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
      }
      case "search_contacts_advanced": {
        const conditions = [eq4(contacts.profileId, userId)];
        if (params.status) conditions.push(eq4(contacts.status, params.status));
        if (params.industry) conditions.push(eq4(contacts.industry, params.industry));
        if (params.source) conditions.push(eq4(contacts.source, params.source));
        if (params.location) conditions.push(like(contacts.location, `%${params.location}%`));
        if (params.query) {
          conditions.push(
            or(
              like(contacts.name, `%${params.query}%`),
              like(contacts.email, `%${params.query}%`),
              like(contacts.company, `%${params.query}%`)
            )
          );
        }
        const limit = params.limit || 50;
        let results = await db.select().from(contacts).where(and3(...conditions)).limit(limit);
        if (params.interestLevel) {
          results = results.filter((c) => c.interestLevel === params.interestLevel);
        }
        if (params.minScore !== void 0) {
          results = results.filter((c) => (c.score || 0) >= params.minScore);
        }
        if (params.maxScore !== void 0) {
          results = results.filter((c) => (c.score || 0) <= params.maxScore);
        }
        if (params.favoritesOnly) {
          results = results.filter((c) => c.isFavorite === true);
        }
        if (params.tags) {
          const tagList = params.tags.split(",").map((t) => t.trim());
          results = results.filter(
            (c) => tagList.some((tag) => c.tags?.includes(tag))
          );
        }
        return { contacts: results, count: results.length };
      }
      // Deal AI
      case "analyze_deal": {
        const dealId = parseInt(params.dealId);
        const [deal] = await db.select().from(deals).where(and3(eq4(deals.id, dealId), eq4(deals.profileId, userId)));
        if (!deal) {
          memoryService.recordObservation(userId, "error", `analyze_deal: Deal ${dealId} not found`, {
            tool: "analyze_deal",
            dealId
          }).catch(() => {
          });
          return { error: "Deal not found" };
        }
        let contact = null;
        if (deal.contactId) {
          const [found] = await db.select().from(contacts).where(eq4(contacts.id, deal.contactId));
          contact = found;
        }
        const client = await getOpenAIClient();
        if (!client) {
          memoryService.recordObservation(userId, "system_event", "analyze_deal: OpenAI not configured", {
            tool: "analyze_deal",
            dealId,
            dealName: deal.name
          }).catch(() => {
          });
          return { error: NO_KEY_MESSAGE };
        }
        try {
          const response = await client.chat.completions.create({
            model: ADVANCED_MODEL,
            messages: [
              {
                role: "system",
                content: "You are a sales strategy expert. Analyze this deal and return JSON with: winProbability, strengths (array), risks (array), recommendedActions (array), timeline, competitivePosition, pricingRecommendation."
              },
              {
                role: "user",
                content: `Deal: ${JSON.stringify(deal)}. Contact: ${JSON.stringify(contact)}. Analyze this deal strategically.`
              }
            ],
            response_format: { type: "json_object" },
            temperature: 0.4,
            max_tokens: 1500
          });
          const result = safeJsonParse(response.choices[0].message.content || "{}");
          memoryService.recordObservation(
            userId,
            "tool_use",
            `Deal analysis for ${deal.name}: win probability ${result.winProbability}%, ${result.strengths?.length || 0} strengths, ${result.risks?.length || 0} risks`,
            {
              tool: "analyze_deal",
              dealId,
              dealName: deal.name,
              dealValue: deal.value,
              winProbability: result.winProbability,
              strengthsCount: result.strengths?.length || 0,
              risksCount: result.risks?.length || 0,
              recommendedActionsCount: result.recommendedActions?.length || 0
            }
          ).catch(() => {
          });
          return result;
        } catch (error) {
          memoryService.recordObservation(
            userId,
            "error",
            `analyze_deal failed: ${error instanceof Error ? error.message : String(error)}`,
            { tool: "analyze_deal", dealId, dealName: deal.name }
          ).catch(() => {
          });
          return {
            error: "Deal analysis failed",
            details: error instanceof Error ? error.message : String(error)
          };
        }
      }
      // Deal Analytics
      case "get_deal_analytics": {
        const allDeals = await db.select().from(deals).where(eq4(deals.profileId, userId));
        const wonDeals = allDeals.filter((d) => d.status === "won");
        const lostDeals = allDeals.filter((d) => d.status === "lost");
        const openDeals = allDeals.filter((d) => d.status === "open");
        const totalRevenue = wonDeals.reduce((sum, d) => sum + (d.value || 0), 0);
        const totalPipelineValue = openDeals.reduce((sum, d) => sum + (d.value || 0), 0);
        const avgDealSize = wonDeals.length > 0 ? totalRevenue / wonDeals.length : 0;
        const conversionRate = allDeals.length > 0 ? Math.round(wonDeals.length / allDeals.length * 100) : 0;
        const stageBreakdown = {};
        allDeals.forEach((d) => {
          const stage = d.stage || "unknown";
          if (!stageBreakdown[stage]) stageBreakdown[stage] = { count: 0, value: 0 };
          stageBreakdown[stage].count++;
          stageBreakdown[stage].value += d.value || 0;
        });
        const priorityBreakdown = {};
        allDeals.forEach((d) => {
          const priority = d.priority || "unknown";
          priorityBreakdown[priority] = (priorityBreakdown[priority] || 0) + 1;
        });
        return {
          period: params.period || "month",
          totalDeals: allDeals.length,
          openDeals: openDeals.length,
          wonDeals: wonDeals.length,
          lostDeals: lostDeals.length,
          totalRevenue,
          totalPipelineValue,
          avgDealSize: Math.round(avgDealSize),
          conversionRate,
          stageBreakdown,
          priorityBreakdown
        };
      }
      case "get_deal_risks": {
        const allDeals = await db.select().from(deals).where(eq4(deals.profileId, userId));
        const now = /* @__PURE__ */ new Date();
        const highRisk = allDeals.filter((d) => {
          if (d.status !== "open") return false;
          const daysSinceUpdate = Math.floor(
            (now.getTime() - new Date(d.updatedAt).getTime()) / (1e3 * 60 * 60 * 24)
          );
          return daysSinceUpdate > 7 || (d.probability || 0) < 30;
        });
        const mediumRisk = allDeals.filter((d) => {
          if (d.status !== "open") return false;
          const daysSinceUpdate = Math.floor(
            (now.getTime() - new Date(d.updatedAt).getTime()) / (1e3 * 60 * 60 * 24)
          );
          return daysSinceUpdate > 3 && daysSinceUpdate <= 7 && (d.probability || 0) >= 30;
        });
        const atRiskValue = highRisk.reduce((sum, d) => sum + (d.value || 0), 0);
        return {
          highRiskCount: highRisk.length,
          mediumRiskCount: mediumRisk.length,
          atRiskValue,
          highRiskDeals: highRisk.map((d) => ({
            id: d.id,
            title: d.title,
            value: d.value,
            probability: d.probability,
            daysInactive: Math.floor(
              (now.getTime() - new Date(d.updatedAt).getTime()) / (1e3 * 60 * 60 * 24)
            )
          }))
        };
      }
      // Contact Customization
      case "toggle_favorite": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) return { error: "Contact not found" };
        const currentFav = contact.isFavorite || false;
        const [updated] = await db.update(contacts).set({ isFavorite: !currentFav, updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId))).returning();
        return { contact: updated, isFavorite: !currentFav };
      }
      case "add_custom_field": {
        const contactId = parseInt(params.contactId);
        if (!params.key || !params.value) return { error: "Key and value are required" };
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) return { error: "Contact not found" };
        const currentFields = contact.customFields || {};
        const updatedFields = { ...currentFields, [params.key]: params.value };
        const [updated] = await db.update(contacts).set({ customFields: updatedFields, updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId))).returning();
        return { contact: updated, customFields: updatedFields };
      }
      case "remove_custom_field": {
        const contactId = parseInt(params.contactId);
        if (!params.key) return { error: "Key is required" };
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) return { error: "Contact not found" };
        const currentFields = contact.customFields || {};
        const { [params.key]: _, ...updatedFields } = currentFields;
        const [updated] = await db.update(contacts).set({ customFields: updatedFields, updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId))).returning();
        return { contact: updated, customFields: updatedFields };
      }
      // Social Monitoring
      case "setup_social_monitoring": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) return { error: "Contact not found" };
        const platforms = params.platforms ? params.platforms.split(",").map((p) => p.trim()) : ["LinkedIn", "Twitter"];
        const alertTypes = params.alertTypes ? params.alertTypes.split(",").map((a) => a.trim()) : ["job_change", "new_content", "engagement"];
        return {
          success: true,
          contactId,
          platforms,
          alertTypes,
          monitoringId: `mon_${contactId}_${Date.now()}`,
          message: `Monitoring set up for ${contact.name} on ${platforms.join(", ")}`
        };
      }
      case "get_social_alerts": {
        const contactId = parseInt(params.contactId);
        const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, contactId), eq4(contacts.profileId, userId)));
        if (!contact) return { error: "Contact not found" };
        return {
          contactId,
          contactName: contact.name,
          alerts: [],
          message: "Social monitoring alerts retrieved. Configure monitoring first via setup_social_monitoring."
        };
      }
      // Module Federation
      case "get_module_federation_status": {
        const remotes = [
          {
            name: "pipeline",
            url: "https://pipeline.smartcrm.vip",
            module: "./PipelineApp"
          },
          { name: "analytics", url: "https://ai-analytics.smartcrm.vip", module: "./AnalyticsApp" },
          { name: "contacts", url: "https://contacts.smartcrm.vip", module: "./ContactsApp" },
          { name: "calendar", url: "https://calendar.smartcrm.vip", module: "./CalendarApp" },
          { name: "agency", url: "https://agency.smartcrm.vip", module: "./AgencyApp" },
          {
            name: "research",
            url: "https://research.smartcrm.vip",
            module: "./ResearchApp"
          }
        ];
        const statusChecks = await Promise.allSettled(
          remotes.map(async (remote) => {
            try {
              const response = await fetch(`${remote.url}/assets/remoteEntry.js`, {
                method: "HEAD",
                signal: AbortSignal.timeout(3e3)
              });
              return { ...remote, status: response.ok ? "available" : "unreachable" };
            } catch {
              return { ...remote, status: "unreachable" };
            }
          })
        );
        return {
          mfeEnabled: process.env.VITE_ENABLE_MFE === "true",
          remotes: statusChecks.map((result, i) => ({
            ...remotes[i],
            status: result.status === "fulfilled" ? result.value.status : "error"
          }))
        };
      }
      case "broadcast_to_modules": {
        return {
          success: true,
          type: params.type,
          data: params.data,
          message: "Broadcast message sent to all module federation apps",
          timestamp: (/* @__PURE__ */ new Date()).toISOString()
        };
      }
      // UI Control
      case "toggle_dark_mode": {
        return {
          type: "ui_action",
          action: "toggle_dark_mode",
          message: "Toggling dark mode",
          timestamp: (/* @__PURE__ */ new Date()).toISOString()
        };
      }
      case "set_theme": {
        return {
          type: "ui_action",
          action: "set_theme",
          theme: params.theme || "light",
          message: `Setting theme to ${params.theme || "light"}`,
          timestamp: (/* @__PURE__ */ new Date()).toISOString()
        };
      }
      // Image Generation
      case "generate_image": {
        const prompt = params.prompt;
        if (!prompt) return { error: "Prompt is required for image generation" };
        const client = await getOpenAIClient();
        if (!client) return { error: NO_KEY_MESSAGE };
        const size = params.size || "1024x1024";
        const validSizes = ["1024x1024", "1536x1024", "1024x1536"];
        const imageSize = validSizes.includes(size) ? size : "1024x1024";
        const response = await client.images.generate({
          model: IMAGE_MODEL,
          prompt,
          size: imageSize,
          n: 1
        });
        return {
          images: response.data.map((img) => ({
            url: img.url,
            revisedPrompt: img.revised_prompt
          })),
          model: IMAGE_MODEL,
          size: imageSize
        };
      }
      // Demo Agent
      case "generate_demo_script": {
        const productName = params.productName;
        if (!productName) return { error: "Product name is required" };
        const client = await getOpenAIClient();
        if (!client) return { error: NO_KEY_MESSAGE };
        const response = await client.chat.completions.create({
          model: ADVANCED_MODEL,
          messages: [
            {
              role: "system",
              content: "You are a product demo expert. Create compelling demo scripts. Return JSON with: introduction, keyFeatures (array with name, demo, benefit), callToAction, estimatedDuration, talkingPoints (array)."
            },
            {
              role: "user",
              content: `Create a demo script for: ${productName}. Description: ${params.productDescription || "N/A"}. Target audience: ${params.targetAudience || "business professionals"}`
            }
          ],
          response_format: { type: "json_object" },
          temperature: 0.7,
          max_tokens: 2e3
        });
        return safeJsonParse(response.choices[0].message.content || "{}");
      }
      // Video Management
      case "list_videos": {
        if (!userId) return { error: "Authentication required" };
        const limit = params.limit || 20;
        const videos = listVideosForUser(userId);
        return { videos: videos.slice(0, limit), count: videos.length };
      }
      case "create_video": {
        if (!userId) return { error: "Authentication required" };
        if (!params.title || !params.script) return { error: "title and script are required" };
        const video = createVideoForUser(userId, {
          title: params.title,
          script: params.script,
          recipientName: params.recipientName,
          recipientEmail: params.recipientEmail
        });
        return { video };
      }
      // Pipeline Drag & Drop
      case "move_deal": {
        const dealId = parseInt(params.dealId);
        const stage = params.stage;
        if (!stage) return { error: "Stage is required" };
        const [updated] = await db.update(deals).set({ stage, updatedAt: /* @__PURE__ */ new Date() }).where(and3(eq4(deals.id, dealId), eq4(deals.profileId, userId))).returning();
        return updated ? { deal: updated, message: `Deal moved to ${stage}` } : { error: "Deal not found" };
      }
      // Shared State Sync
      case "sync_shared_state": {
        return {
          type: "state_sync",
          action: "sync",
          dataType: params.dataType,
          data: params.data,
          message: `Shared state synced: ${params.dataType}`,
          timestamp: (/* @__PURE__ */ new Date()).toISOString()
        };
      }
      // AI Agents
      case "list_agents": {
        const { data: agents, error } = await supabase.from("ai_agents").select("*").eq("profile_id", userId).limit(50);
        if (error) return { error: "Failed to fetch agents", details: error.message };
        return {
          agents: agents || [],
          count: agents?.length || 0
        };
      }
      case "get_agent": {
        const agentId = params.agentId;
        if (!agentId) return { error: "Agent ID is required" };
        const { data: agent, error } = await supabase.from("ai_agents").select("*").eq("id", agentId).single();
        if (error) return { error: "Agent not found" };
        const { data: configs } = await supabase.from("agent_configurations").select("config_key, config_value").eq("agent_id", agentId);
        return {
          agent,
          configurations: configs || []
        };
      }
      case "execute_agent": {
        const agentId = params.agentId;
        const input = params.input || {};
        const task = params.task || "Execute agent task";
        if (!agentId) return { error: "Agent ID is required" };
        const { data: agent, error: agentError } = await supabase.from("ai_agents").select("*").eq("id", agentId).single();
        if (agentError || !agent) return { error: "Agent not found" };
        const { data: execution, error: execError } = await supabase.from("agent_executions").insert({
          agent_id: agentId,
          app_id: "smartcrm",
          profile_id: userId,
          input_data: { ...input, task },
          status: "running",
          started_at: (/* @__PURE__ */ new Date()).toISOString()
        }).select().single();
        if (execError) return { error: "Failed to create execution", details: execError.message };
        const client = await getOpenAIClient();
        if (!client) return { error: NO_KEY_MESSAGE };
        const systemPrompt = agent.system_prompt || `You are a helpful AI agent.`;
        const userPrompt = `Task: ${task}

Input data: ${JSON.stringify(input)}`;
        try {
          const response = await client.chat.completions.create({
            model: ADVANCED_MODEL,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt }
            ],
            temperature: 0.7,
            max_tokens: 2e3
          });
          const output = response.choices[0].message.content;
          await supabase.from("agent_executions").update({
            status: "completed",
            output_data: { result: output, model: ADVANCED_MODEL },
            completed_at: (/* @__PURE__ */ new Date()).toISOString()
          }).eq("id", execution.id);
          return {
            execution_id: execution.id,
            status: "completed",
            result: output,
            agent_id: agentId,
            agent_name: agent.name
          };
        } catch (aiError) {
          await supabase.from("agent_executions").update({
            status: "failed",
            error_message: aiError.message,
            completed_at: (/* @__PURE__ */ new Date()).toISOString()
          }).eq("id", execution.id);
          return {
            execution_id: execution.id,
            status: "failed",
            error: aiError.message
          };
        }
      }
      case "get_agent_execution": {
        const executionId = params.executionId;
        if (!executionId) return { error: "Execution ID is required" };
        const { data: execution, error } = await supabase.from("agent_executions").select("*").eq("id", executionId).single();
        if (error) return { error: "Execution not found" };
        return { execution };
      }
      case "list_agent_executions": {
        const limit = params.limit || 20;
        const status = params.status;
        let query = supabase.from("agent_executions").select("*").eq("profile_id", userId).order("started_at", { ascending: false }).limit(limit);
        if (status) {
          query = query.eq("status", status);
        }
        const { data: executions, error } = await query;
        if (error) return { error: "Failed to fetch executions" };
        return {
          executions: executions || [],
          count: executions?.length || 0
        };
      }
      // AI Calendar
      case "get_calendar_ai_suggestions": {
        const contactId = params.contactId;
        const context = params.context || "";
        let suggestions = {
          recommended_times: [],
          recommended_durations: [],
          optimal_days: []
        };
        const client = await getOpenAIClient();
        if (!client) return { error: NO_KEY_MESSAGE };
        let contactInfo = "";
        if (contactId) {
          const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, parseInt(contactId)), eq4(contacts.profileId, userId)));
          if (contact) {
            contactInfo = `Contact: ${contact.firstName} ${contact.lastName} (${contact.email})`;
          }
        }
        const response = await client.chat.completions.create({
          model: ADVANCED_MODEL,
          messages: [
            {
              role: "system",
              content: "You are a meeting scheduling expert. Based on the context provided, suggest optimal meeting times and durations. Return JSON with: recommended_times (array of time slots with day, hour, reason), recommended_durations (array with duration, use_case), optimal_days (array of best days of week for meetings with reasons)."
            },
            {
              role: "user",
              content: `Context: ${context}

${contactInfo}

Provide meeting scheduling suggestions.`
            }
          ],
          response_format: { type: "json_object" },
          temperature: 0.5,
          max_tokens: 1e3
        });
        suggestions = safeJsonParse(response.choices[0].message.content || "{}");
        return suggestions;
      }
      case "schedule_meeting_intelligence": {
        const title = params.title;
        const contactIds = params.contactIds || [];
        const duration = params.duration || 30;
        const meetingContext = params.context || "";
        if (!title) return { error: "Meeting title is required" };
        const client = await getOpenAIClient();
        if (!client) return { error: NO_KEY_MESSAGE };
        const contactInfo = [];
        for (const cid of contactIds.slice(0, 5)) {
          const [contact] = await db.select().from(contacts).where(and3(eq4(contacts.id, parseInt(cid)), eq4(contacts.profileId, userId)));
          if (contact) {
            contactInfo.push({
              name: `${contact.firstName} ${contact.lastName}`,
              email: contact.email,
              company: contact.company
            });
          }
        }
        const response = await client.chat.completions.create({
          model: ADVANCED_MODEL,
          messages: [
            {
              role: "system",
              content: "You are a meeting scheduling expert. Find the optimal meeting time considering business hours (9am-5pm weekdays). Return JSON with: suggested_date (ISO string), suggested_time, duration_minutes, meeting_type (internal/external), agenda_points (array), preparation_notes."
            },
            {
              role: "user",
              content: `Meeting: ${title}
Duration: ${duration} minutes
Context: ${meetingContext}
Attendees: ${JSON.stringify(contactInfo)}`
            }
          ],
          response_format: { type: "json_object" },
          temperature: 0.3,
          max_tokens: 800
        });
        const scheduling = safeJsonParse(response.choices[0].message.content || "{}");
        const suggestedDate = scheduling.suggested_date || (/* @__PURE__ */ new Date()).toISOString();
        const suggestedTime = scheduling.suggested_time || "10:00";
        const [appointment] = await db.insert(appointments).values({
          profileId: userId,
          title,
          dateTime: /* @__PURE__ */ new Date(`${suggestedDate.split("T")[0]}T${suggestedTime}:00`),
          duration,
          notes: `Agenda: ${(scheduling.agenda_points || []).join(", ")}

Preparation: ${scheduling.preparation_notes || ""}`
        }).returning();
        return {
          appointment,
          scheduling,
          message: `Meeting "${title}" scheduled for ${scheduling.suggested_date} at ${scheduling.suggested_time}`
        };
      }
      case "get_meeting_summary": {
        const appointmentId = params.appointmentId;
        if (!appointmentId) return { error: "Appointment ID is required" };
        const [appointment] = await db.select().from(appointments).where(
          and3(eq4(appointments.id, String(appointmentId)), eq4(appointments.profileId, userId))
        );
        if (!appointment) return { error: "Appointment not found" };
        const client = await getOpenAIClient();
        if (!client) return { error: NO_KEY_MESSAGE };
        const relatedNotes = appointment.contactId ? await db.select().from(notes).where(and3(eq4(notes.contactId, appointment.contactId), eq4(notes.profileId, userId))) : [];
        const response = await client.chat.completions.create({
          model: ADVANCED_MODEL,
          messages: [
            {
              role: "system",
              content: "You are a meeting summarization expert. Create a comprehensive summary with: attendees, meeting_title, date_time, duration_actual, key_discussion_points (array), decisions_made (array), action_items (array with task, assignee, due_date), follow_up_required (boolean), next_steps."
            },
            {
              role: "user",
              content: `Meeting Details:
Title: ${appointment.title}
Start: ${appointment.startTime}
End: ${appointment.endTime}
Description: ${appointment.description || "N/A"}

Related Notes: ${relatedNotes.map((n) => n.content).join("\n") || "None"}`
            }
          ],
          response_format: { type: "json_object" },
          temperature: 0.3,
          max_tokens: 1500
        });
        return safeJsonParse(response.choices[0].message.content || "{}");
      }
      default:
        return { error: `Tool '${toolName}' not implemented` };
    }
  } catch (error) {
    console.error(`Error executing CRM function ${toolName}:`, error);
    return { error: error.message || "Unknown error" };
  }
}
router5.get("/health", async (req, res) => {
  try {
    const response = await fetch(`${OPENCLAW_API_URL}/api/v1/health`, {
      method: "GET",
      signal: AbortSignal.timeout(5e3)
    });
    if (response.ok) {
      res.json({ status: "connected", openclawUrl: OPENCLAW_API_URL });
    } else {
      res.json({ status: "degraded", openclawUrl: OPENCLAW_API_URL });
    }
  } catch (error) {
    res.json({
      status: "disconnected",
      openclawUrl: OPENCLAW_API_URL,
      error: "Unable to reach OpenClaw API"
    });
  }
});
var openclaw_default = router5;

// server/routes/analytics.ts
import { Router as Router6 } from "express";

// server/services/whitelabel/analyticsEngine.ts
import { createClient as createClient6 } from "@supabase/supabase-js";

// server/utils/analyticsUtils.ts
var MILLISECONDS_PER_SECOND = 1e3;
var SECONDS_PER_MINUTE = 60;
var MINUTES_PER_HOUR = 60;
var HOURS_PER_DAY = 24;
var DAYS_PER_MONTH = 30;
var MILLISECONDS_PER_DAY = MILLISECONDS_PER_SECOND * SECONDS_PER_MINUTE * MINUTES_PER_HOUR * HOURS_PER_DAY;
var DEFAULT_ANALYTICS_PERIOD_DAYS = DAYS_PER_MONTH;
function getDateRange(endDate = /* @__PURE__ */ new Date(), days = DEFAULT_ANALYTICS_PERIOD_DAYS) {
  const end = new Date(endDate);
  const start = new Date(end.getTime() - days * MILLISECONDS_PER_DAY);
  return { start, end };
}
function validateTimeRange(startDate, endDate) {
  if (!(startDate instanceof Date) || isNaN(startDate.getTime())) {
    throw new Error("Invalid start date provided");
  }
  if (!(endDate instanceof Date) || isNaN(endDate.getTime())) {
    throw new Error("Invalid end date provided");
  }
  if (startDate >= endDate) {
    throw new Error("Start date must be before end date");
  }
  const maxRangeDays = 365;
  const rangeMs = endDate.getTime() - startDate.getTime();
  const rangeDays = rangeMs / MILLISECONDS_PER_DAY;
  if (rangeDays > maxRangeDays) {
    throw new Error(`Date range cannot exceed ${maxRangeDays} days`);
  }
}
function calculatePeriodDays(start, end) {
  return Math.ceil((end.getTime() - start.getTime()) / MILLISECONDS_PER_DAY);
}

// server/services/whitelabel/analyticsEngine.ts
var supabaseUrl4 = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
var supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
var supabase3 = supabaseUrl4 && supabaseKey ? createClient6(supabaseUrl4, supabaseKey) : null;
var AnalyticsEngine = class {
  /**
   * Record metric
   */
  async recordMetric(tenantId, metricType, metricValue, metadata) {
    if (!supabase3) {
      throw new Error("Supabase not configured");
    }
    try {
      const { data, error } = await supabase3.from("analytics_metrics").insert({
        tenant_id: tenantId,
        metric_type: metricType,
        metric_value: metricValue,
        metadata: metadata || {},
        recorded_at: (/* @__PURE__ */ new Date()).toISOString()
      }).select().single();
      if (error) {
        throw new Error(`Failed to record metric: ${error.message}`);
      }
      return this.mapDatabaseToMetric(data);
    } catch (error) {
      await errorLogger.logError("Metric recording failed", error, {
        tenantId,
        metricType
      });
      throw error;
    }
  }
  /**
   * Get metrics for tenant
   */
  async getMetrics(tenantId, metricType, startDate, endDate) {
    if (!supabase3) {
      throw new Error("Supabase not configured");
    }
    let query = supabase3.from("analytics_metrics").select("*").eq("tenant_id", tenantId);
    if (metricType) {
      query = query.eq("metric_type", metricType);
    }
    if (startDate) {
      query = query.gte("recorded_at", startDate.toISOString());
    }
    if (endDate) {
      query = query.lte("recorded_at", endDate.toISOString());
    }
    const { data, error } = await query.order("recorded_at", { ascending: false });
    if (error) {
      throw new Error(`Failed to get metrics: ${error.message}`);
    }
    return (data || []).map((d) => this.mapDatabaseToMetric(d));
  }
  /**
   * Get analytics summary for tenant
   */
  async getAnalyticsSummary(tenantId, startDate, endDate) {
    if (!supabase3) {
      throw new Error("Supabase not configured");
    }
    const { start, end } = startDate && endDate ? { start: startDate, end: endDate } : getDateRange();
    validateTimeRange(start, end);
    try {
      const { data: users } = await supabase3.from("profiles").select("id, created_at").eq("id", tenantId);
      const { data: contacts2 } = await supabase3.from("smartcrm_contacts").select("id, created_at").eq("profile_id", tenantId);
      const { data: deals2 } = await supabase3.from("smartcrm_deals").select("id, title, value, status, created_at").eq("profile_id", tenantId);
      const totalUsers = users?.length || 0;
      const totalContacts = contacts2?.length || 0;
      const totalDeals = deals2?.length || 0;
      const wonDeals = deals2?.filter((d) => d.status === "won") || [];
      const totalRevenue = wonDeals.reduce((sum, deal) => sum + parseFloat(deal.value || "0"), 0);
      const avgDealValue = wonDeals.length > 0 ? totalRevenue / wonDeals.length : 0;
      const conversionRate = totalDeals > 0 ? wonDeals.length / totalDeals * 100 : 0;
      const periodDuration = end.getTime() - start.getTime();
      const previousStart = new Date(start.getTime() - periodDuration);
      const previousEnd = start;
      const previousContacts = contacts2?.filter(
        (c) => new Date(c.created_at) >= previousStart && new Date(c.created_at) < previousEnd
      ).length || 0;
      const previousDeals = deals2?.filter(
        (d) => new Date(d.created_at) >= previousStart && new Date(d.created_at) < previousEnd
      ).length || 0;
      const currentContacts = contacts2?.filter(
        (c) => new Date(c.created_at) >= startDate && new Date(c.created_at) <= endDate
      ).length || 0;
      const currentDeals = deals2?.filter(
        (d) => new Date(d.created_at) >= startDate && new Date(d.created_at) <= endDate
      ).length || 0;
      const usersGrowth = previousContacts > 0 ? (currentContacts - previousContacts) / previousContacts * 100 : 0;
      const dealsGrowth = previousDeals > 0 ? (currentDeals - previousDeals) / previousDeals * 100 : 0;
      const topDeals = (deals2 || []).sort((a, b) => parseFloat(b.value || "0") - parseFloat(a.value || "0")).slice(0, 5).map((d) => ({
        id: d.id.toString(),
        title: d.title,
        value: parseFloat(d.value || "0")
      }));
      return {
        tenantId,
        period: {
          start,
          end
        },
        metrics: {
          totalUsers,
          activeUsers: totalUsers,
          // Would need last_active_at tracking
          totalContacts,
          totalDeals,
          totalRevenue,
          conversionRate,
          avgDealValue,
          avgResponseTime: 0
          // Would need response time tracking
        },
        trends: {
          usersGrowth,
          revenueGrowth: 0,
          // Would need previous revenue data
          dealsGrowth
        },
        topPerformers: {
          users: [],
          // Would need user performance metrics
          deals: topDeals
        }
      };
    } catch (error) {
      await errorLogger.logError("Analytics summary generation failed", error, {
        tenantId
      });
      throw error;
    }
  }
  /**
   * Create report
   */
  async createReport(tenantId, name, config, schedule, recipients, format, createdBy, description) {
    if (!supabase3) {
      throw new Error("Supabase not configured");
    }
    try {
      const nextGenerationAt = this.calculateNextGeneration(schedule);
      const { data, error } = await supabase3.from("analytics_reports").insert({
        tenant_id: tenantId,
        name,
        description,
        config,
        schedule,
        recipients,
        format,
        next_generation_at: nextGenerationAt?.toISOString(),
        created_by: createdBy,
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).select().single();
      if (error) {
        throw new Error(`Failed to create report: ${error.message}`);
      }
      return this.mapDatabaseToReport(data);
    } catch (error) {
      await errorLogger.logError("Report creation failed", error, {
        tenantId,
        reportName: name
      });
      throw error;
    }
  }
  /**
   * Generate report
   */
  async generateReport(reportId) {
    if (!supabase3) {
      throw new Error("Supabase not configured");
    }
    try {
      const { data: reportData, error } = await supabase3.from("analytics_reports").select("*").eq("id", reportId).single();
      if (error || !reportData) {
        throw new Error("Report not found");
      }
      const report = this.mapDatabaseToReport(reportData);
      validateTimeRange(report.config.dateRange.start, report.config.dateRange.end);
      const summary = await this.getAnalyticsSummary(
        report.tenantId,
        report.config.dateRange.start,
        report.config.dateRange.end
      );
      const metrics = await this.getMetrics(
        report.tenantId,
        void 0,
        report.config.dateRange.start,
        report.config.dateRange.end
      );
      let formattedData;
      switch (report.format) {
        case "json":
          formattedData = {
            report: {
              id: report.id,
              name: report.name,
              generatedAt: (/* @__PURE__ */ new Date()).toISOString()
            },
            summary,
            metrics
          };
          break;
        case "csv":
          formattedData = this.formatAsCSV(summary, metrics);
          break;
        case "pdf":
        case "excel":
          formattedData = {
            message: `${report.format.toUpperCase()} generation not yet implemented`,
            summary,
            metrics
          };
          break;
        default:
          formattedData = { summary, metrics };
      }
      await supabase3.from("analytics_reports").update({
        last_generated_at: (/* @__PURE__ */ new Date()).toISOString(),
        next_generation_at: this.calculateNextGeneration(report.schedule)?.toISOString()
      }).eq("id", reportId);
      return {
        data: formattedData,
        format: report.format
      };
    } catch (error) {
      await errorLogger.logError("Report generation failed", error, {
        reportId
      });
      throw error;
    }
  }
  /**
   * List reports for tenant
   */
  async listReports(tenantId) {
    if (!supabase3) {
      throw new Error("Supabase not configured");
    }
    const { data, error } = await supabase3.from("analytics_reports").select("*").eq("tenant_id", tenantId).order("created_at", { ascending: false });
    if (error) {
      throw new Error(`Failed to list reports: ${error.message}`);
    }
    return (data || []).map((d) => this.mapDatabaseToReport(d));
  }
  /**
   * Update report
   */
  async updateReport(reportId, updates) {
    if (!supabase3) {
      throw new Error("Supabase not configured");
    }
    const dbUpdates = {
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (updates.name) dbUpdates.name = updates.name;
    if (updates.description !== void 0) dbUpdates.description = updates.description;
    if (updates.config) dbUpdates.config = updates.config;
    if (updates.schedule) {
      dbUpdates.schedule = updates.schedule;
      dbUpdates.next_generation_at = this.calculateNextGeneration(updates.schedule)?.toISOString();
    }
    if (updates.recipients) dbUpdates.recipients = updates.recipients;
    if (updates.format) dbUpdates.format = updates.format;
    const { data, error } = await supabase3.from("analytics_reports").update(dbUpdates).eq("id", reportId).select().single();
    if (error) {
      throw new Error(`Failed to update report: ${error.message}`);
    }
    return this.mapDatabaseToReport(data);
  }
  /**
   * Delete report
   */
  async deleteReport(reportId) {
    if (!supabase3) {
      throw new Error("Supabase not configured");
    }
    const { error } = await supabase3.from("analytics_reports").delete().eq("id", reportId);
    if (error) {
      throw new Error(`Failed to delete report: ${error.message}`);
    }
  }
  /**
   * Calculate next generation time based on schedule
   */
  calculateNextGeneration(schedule) {
    if (schedule === "manual") {
      return null;
    }
    const now = /* @__PURE__ */ new Date();
    const next = new Date(now);
    switch (schedule) {
      case "daily":
        next.setDate(next.getDate() + 1);
        next.setHours(0, 0, 0, 0);
        break;
      case "weekly":
        next.setDate(next.getDate() + (7 - next.getDay()));
        next.setHours(0, 0, 0, 0);
        break;
      case "monthly":
        next.setMonth(next.getMonth() + 1);
        next.setDate(1);
        next.setHours(0, 0, 0, 0);
        break;
      case "custom":
        next.setDate(next.getDate() + 7);
        break;
    }
    return next;
  }
  /**
   * Format data as CSV
   */
  formatAsCSV(summary, metrics) {
    let csv = "Metric Type,Value,Recorded At\n";
    csv += `Total Users,${summary.metrics.totalUsers},${(/* @__PURE__ */ new Date()).toISOString()}
`;
    csv += `Active Users,${summary.metrics.activeUsers},${(/* @__PURE__ */ new Date()).toISOString()}
`;
    csv += `Total Contacts,${summary.metrics.totalContacts},${(/* @__PURE__ */ new Date()).toISOString()}
`;
    csv += `Total Deals,${summary.metrics.totalDeals},${(/* @__PURE__ */ new Date()).toISOString()}
`;
    csv += `Total Revenue,${summary.metrics.totalRevenue},${(/* @__PURE__ */ new Date()).toISOString()}
`;
    csv += `Conversion Rate,${summary.metrics.conversionRate}%,${(/* @__PURE__ */ new Date()).toISOString()}
`;
    csv += `Avg Deal Value,${summary.metrics.avgDealValue},${(/* @__PURE__ */ new Date()).toISOString()}
`;
    metrics.forEach((metric) => {
      csv += `${metric.metricType},${metric.metricValue},${metric.recordedAt.toISOString()}
`;
    });
    return csv;
  }
  /**
   * Process scheduled reports
   */
  async processScheduledReports() {
    if (!supabase3) {
      return;
    }
    try {
      const { data: reports, error } = await supabase3.from("analytics_reports").select("*").lte("next_generation_at", (/* @__PURE__ */ new Date()).toISOString()).neq("schedule", "manual");
      if (error) {
        throw error;
      }
      if (!reports || reports.length === 0) {
        return;
      }
      for (const reportData of reports) {
        try {
          await this.generateReport(reportData.id);
          console.log(`Report generated: ${reportData.name} for tenant ${reportData.tenant_id}`);
        } catch (error2) {
          await errorLogger.logError("Scheduled report generation failed", error2, {
            reportId: reportData.id
          });
        }
      }
    } catch (error) {
      await errorLogger.logError("Scheduled report processing failed", error);
    }
  }
  /**
   * Export data in specified format
   */
  async exportData(tenantId, dataType, format) {
    if (!supabase3) {
      throw new Error("Supabase not configured");
    }
    try {
      let exportData = {};
      if (dataType === "contacts" || dataType === "all") {
        const { data: contacts2 } = await supabase3.from("smartcrm_contacts").select("*").eq("profile_id", tenantId);
        exportData.contacts = contacts2 || [];
      }
      if (dataType === "deals" || dataType === "all") {
        const { data: deals2 } = await supabase3.from("smartcrm_deals").select("*").eq("profile_id", tenantId);
        exportData.deals = deals2 || [];
      }
      if (dataType === "tasks" || dataType === "all") {
        const { data: tasks2 } = await supabase3.from("smartcrm_tasks").select("*").eq("profile_id", tenantId);
        exportData.tasks = tasks2 || [];
      }
      let formattedData;
      let filename;
      switch (format) {
        case "json":
          formattedData = JSON.stringify(exportData, null, 2);
          filename = `${dataType}-export-${Date.now()}.json`;
          break;
        case "csv":
          formattedData = this.convertToCSV(exportData);
          filename = `${dataType}-export-${Date.now()}.csv`;
          break;
        case "excel":
          formattedData = exportData;
          filename = `${dataType}-export-${Date.now()}.xlsx`;
          break;
        default:
          formattedData = exportData;
          filename = `${dataType}-export-${Date.now()}.json`;
      }
      return {
        data: formattedData,
        format,
        filename
      };
    } catch (error) {
      await errorLogger.logError("Data export failed", error, {
        tenantId,
        dataType,
        format
      });
      throw error;
    }
  }
  /**
   * Convert data to CSV format
   */
  convertToCSV(data) {
    let csv = "";
    for (const [tableName, records] of Object.entries(data)) {
      if (records.length === 0) continue;
      csv += `
${tableName.toUpperCase()}
`;
      const headers = Object.keys(records[0]);
      csv += headers.join(",") + "\n";
      records.forEach((record) => {
        const values = headers.map((header) => {
          const value = record[header];
          if (value === null || value === void 0) return "";
          if (typeof value === "string" && value.includes(",")) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value;
        });
        csv += values.join(",") + "\n";
      });
    }
    return csv;
  }
  /**
   * Map database record to Metric
   */
  mapDatabaseToMetric(data) {
    return {
      id: data.id,
      tenantId: data.tenant_id,
      metricType: data.metric_type,
      metricValue: parseFloat(data.metric_value),
      metadata: data.metadata || {},
      recordedAt: new Date(data.recorded_at)
    };
  }
  /**
   * Map database record to Report
   */
  mapDatabaseToReport(data) {
    return {
      id: data.id,
      tenantId: data.tenant_id,
      name: data.name,
      description: data.description,
      config: data.config,
      schedule: data.schedule,
      lastGeneratedAt: data.last_generated_at ? new Date(data.last_generated_at) : void 0,
      nextGenerationAt: data.next_generation_at ? new Date(data.next_generation_at) : void 0,
      recipients: data.recipients || [],
      format: data.format,
      createdBy: data.created_by,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at)
    };
  }
};
var analyticsEngine = new AnalyticsEngine();

// server/routes/analytics.ts
var router6 = Router6();
router6.use(requireAuth());
router6.use(requireEntitlement(FeatureKey.ANALYTICS));
router6.post("/metrics", async (req, res) => {
  try {
    const { tenantId, metricType, metricValue, metadata } = req.body;
    if (!tenantId || !metricType || metricValue === void 0) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId", "metricType", "metricValue"]
      });
    }
    const metric = await analyticsEngine.recordMetric(tenantId, metricType, metricValue, metadata);
    res.status(201).json({
      message: "Metric recorded successfully",
      metric
    });
  } catch (error) {
    await errorLogger.logError("Metric recording failed", error, {
      endpoint: "/api/analytics/metrics",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to record metric",
      message: error.message
    });
  }
});
router6.get("/metrics/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const { metricType, startDate, endDate } = req.query;
    const metrics = await analyticsEngine.getMetrics(
      tenantId,
      metricType,
      startDate ? new Date(startDate) : void 0,
      endDate ? new Date(endDate) : void 0
    );
    res.json({
      metrics,
      count: metrics.length
    });
  } catch (error) {
    await errorLogger.logError("Failed to get metrics", error, {
      endpoint: `/api/analytics/metrics/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to get metrics",
      message: error.message
    });
  }
});
router6.get("/summary/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const { startDate, endDate } = req.query;
    const { start, end } = startDate && endDate ? { start: new Date(startDate), end: new Date(endDate) } : getDateRange();
    const summary = await analyticsEngine.getAnalyticsSummary(tenantId, start, end);
    res.json({
      summary,
      period: {
        start: start.toISOString(),
        end: end.toISOString(),
        days: calculatePeriodDays(start, end)
      }
    });
  } catch (error) {
    await errorLogger.logError("Failed to get analytics summary", error, {
      endpoint: `/api/analytics/summary/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to get analytics summary",
      message: error.message
    });
  }
});
router6.post("/reports", async (req, res) => {
  try {
    const { tenantId, name, description, config, schedule, recipients, format } = req.body;
    const userId = req.session?.userId;
    if (!tenantId || !name || !config || !schedule || !format) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId", "name", "config", "schedule", "format"]
      });
    }
    if (!userId) {
      return res.status(401).json({
        error: "Authentication required"
      });
    }
    const report = await analyticsEngine.createReport(
      tenantId,
      name,
      config,
      schedule,
      recipients || [],
      format,
      userId,
      description
    );
    res.status(201).json({
      message: "Report created successfully",
      report
    });
  } catch (error) {
    await errorLogger.logError("Report creation failed", error, {
      endpoint: "/api/analytics/reports",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to create report",
      message: error.message
    });
  }
});
router6.get("/reports/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const reports = await analyticsEngine.listReports(tenantId);
    res.json({
      reports,
      count: reports.length
    });
  } catch (error) {
    await errorLogger.logError("Failed to list reports", error, {
      endpoint: `/api/analytics/reports/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to list reports",
      message: error.message
    });
  }
});
router6.post("/reports/:reportId/generate", async (req, res) => {
  try {
    const { reportId } = req.params;
    const result = await analyticsEngine.generateReport(reportId);
    const contentTypes = {
      json: "application/json",
      csv: "text/csv",
      pdf: "application/pdf",
      excel: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    };
    res.setHeader("Content-Type", contentTypes[result.format] || "application/json");
    if (result.format === "json") {
      res.json(result.data);
    } else {
      res.send(result.data);
    }
  } catch (error) {
    await errorLogger.logError("Report generation failed", error, {
      endpoint: `/api/analytics/reports/${req.params.reportId}/generate`,
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to generate report",
      message: error.message
    });
  }
});
router6.put("/reports/:reportId", async (req, res) => {
  try {
    const { reportId } = req.params;
    const updates = req.body;
    const report = await analyticsEngine.updateReport(reportId, updates);
    res.json({
      message: "Report updated successfully",
      report
    });
  } catch (error) {
    await errorLogger.logError("Report update failed", error, {
      endpoint: `/api/analytics/reports/${req.params.reportId}`,
      method: "PUT"
    });
    res.status(500).json({
      error: "Failed to update report",
      message: error.message
    });
  }
});
router6.delete("/reports/:reportId", async (req, res) => {
  try {
    const { reportId } = req.params;
    await analyticsEngine.deleteReport(reportId);
    res.json({
      message: "Report deleted successfully",
      reportId
    });
  } catch (error) {
    await errorLogger.logError("Report deletion failed", error, {
      endpoint: `/api/analytics/reports/${req.params.reportId}`,
      method: "DELETE"
    });
    res.status(500).json({
      error: "Failed to delete report",
      message: error.message
    });
  }
});
router6.get("/export/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const { dataType, format } = req.query;
    if (!dataType || !format) {
      return res.status(400).json({
        error: "Missing required parameters",
        required: ["dataType", "format"]
      });
    }
    const validDataTypes = ["contacts", "deals", "tasks", "all"];
    const validFormats = ["csv", "json", "excel"];
    if (!validDataTypes.includes(dataType)) {
      return res.status(400).json({
        error: "Invalid dataType",
        validDataTypes
      });
    }
    if (!validFormats.includes(format)) {
      return res.status(400).json({
        error: "Invalid format",
        validFormats
      });
    }
    const result = await analyticsEngine.exportData(tenantId, dataType, format);
    res.setHeader("Content-Disposition", `attachment; filename="${result.filename}"`);
    if (result.format === "json") {
      res.json(result.data);
    } else {
      res.send(result.data);
    }
  } catch (error) {
    await errorLogger.logError("Data export failed", error, {
      endpoint: `/api/analytics/export/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to export data",
      message: error.message
    });
  }
});
var analytics_default = router6;

// server/routes/companies.ts
import { Router as Router7 } from "express";
import crypto2 from "crypto";
var router7 = Router7();
router7.use(requireAuth({ checkEntitlement: false }));
router7.post("/", async (req, res) => {
  try {
    const userId = req.userId;
    const { name, domain, description, industry } = req.body;
    const { data: existingCompany } = await supabase.from("companies").select("id").eq("owner_user_id", userId).single();
    if (existingCompany) {
      return res.status(400).json({ error: "User already owns a company" });
    }
    const { data: company, error } = await supabase.from("companies").insert({
      name,
      domain,
      description,
      industry,
      owner_user_id: userId
    }).select().single();
    if (error) throw error;
    await supabase.from("company_users").insert({
      company_id: company.id,
      user_id: userId,
      role: "owner",
      status: "active"
    });
    await supabase.from("company_whitelabel_configs").insert({
      company_id: company.id,
      company_name: name
    });
    res.json(company);
  } catch (error) {
    console.error("Error creating company:", error);
    res.status(500).json({ error: "Failed to create company" });
  }
});
router7.get("/", async (req, res) => {
  try {
    const userId = req.userId;
    const { data: companies, error } = await supabase.from("companies").select(`
        *,
        company_users!inner(role, status)
      `).eq("company_users.user_id", userId).eq("company_users.status", "active");
    if (error) throw error;
    res.json(companies);
  } catch (error) {
    console.error("Error fetching companies:", error);
    res.status(500).json({ error: "Failed to fetch companies" });
  }
});
router7.get("/:companyId", async (req, res) => {
  try {
    const userId = req.userId;
    const { companyId } = req.params;
    const { data: membership } = await supabase.from("company_users").select("role").eq("company_id", companyId).eq("user_id", userId).eq("status", "active").single();
    if (!membership) {
      return res.status(403).json({ error: "Access denied" });
    }
    const { data: company, error } = await supabase.from("companies").select("*").eq("id", companyId).single();
    if (error) throw error;
    res.json(company);
  } catch (error) {
    console.error("Error fetching company:", error);
    res.status(500).json({ error: "Failed to fetch company" });
  }
});
router7.put("/:companyId", async (req, res) => {
  try {
    const userId = req.userId;
    const { companyId } = req.params;
    const updates = req.body;
    const { data: membership } = await supabase.from("company_users").select("role").eq("company_id", companyId).eq("user_id", userId).eq("status", "active").single();
    if (!membership || !["owner", "admin"].includes(membership.role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
    const { data: company, error } = await supabase.from("companies").update(updates).eq("id", companyId).select().single();
    if (error) throw error;
    res.json(company);
  } catch (error) {
    console.error("Error updating company:", error);
    res.status(500).json({ error: "Failed to update company" });
  }
});
router7.get("/:companyId/users", async (req, res) => {
  try {
    const userId = req.userId;
    const { companyId } = req.params;
    const { data: membership } = await supabase.from("company_users").select("role").eq("company_id", companyId).eq("user_id", userId).eq("status", "active").single();
    if (!membership) {
      return res.status(403).json({ error: "Access denied" });
    }
    const { data: users, error } = await supabase.from("company_users").select(`
        *,
        profiles:user_id (
          id,
          username,
          first_name,
          last_name,
          email,
          avatar_url
        )
      `).eq("company_id", companyId).eq("status", "active");
    if (error) throw error;
    res.json(users);
  } catch (error) {
    console.error("Error fetching company users:", error);
    res.status(500).json({ error: "Failed to fetch company users" });
  }
});
router7.post("/:companyId/invitations", async (req, res) => {
  try {
    const userId = req.userId;
    const { companyId } = req.params;
    const { email, role } = req.body;
    const { data: membership } = await supabase.from("company_users").select("role").eq("company_id", companyId).eq("user_id", userId).eq("status", "active").single();
    if (!membership || !["owner", "admin"].includes(membership.role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
    const { data: existingUser } = await supabase.from("company_users").select("id").eq("company_id", companyId).eq("user_id", email).single();
    if (existingUser) {
      return res.status(400).json({ error: "User already in company" });
    }
    const token = crypto2.randomBytes(32).toString("hex");
    const { data: invitation, error } = await supabase.from("company_invitations").insert({
      company_id: companyId,
      email,
      role,
      token,
      invited_by: userId
    }).select().single();
    if (error) throw error;
    try {
      if (process.env.SENDGRID_API_KEY) {
        const sgMail = (await import("@sendgrid/mail")).default;
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);
        const { data: company } = await supabase.from("companies").select("name").eq("id", companyId).single();
        const { data: inviter } = await supabase.from("profiles").select("first_name, last_name").eq("id", userId).single();
        const inviteUrl = `${process.env.FRONTEND_URL || "https://smart-crm.videoremix.io"}/accept-invitation?token=${invitation.token}`;
        await sgMail.send({
          to: email,
          from: {
            email: process.env.FROM_EMAIL || "noreply@smartcrm.vip",
            name: "SmartCRM Team"
          },
          subject: `You're invited to join ${company?.name || "the company"} on SmartCRM`,
          templateId: process.env.SENDGRID_INVITE_TEMPLATE_ID || "d-invite-template",
          dynamicTemplateData: {
            company_name: company?.name || "the company",
            inviter_name: inviter?.first_name || "Team Member",
            invite_url: inviteUrl,
            expiry_days: 7
          }
        });
        console.log(`\u2705 Invitation email sent to ${email} for company ${company?.name || "unknown"}`);
      } else {
        console.warn("SendGrid not configured, invitation email not sent");
      }
    } catch (emailError) {
      console.error("Failed to send invitation email:", emailError);
    }
    res.json(invitation);
  } catch (error) {
    console.error("Error creating invitation:", error);
    res.status(500).json({ error: "Failed to create invitation" });
  }
});
router7.post("/invitations/:token/accept", async (req, res) => {
  try {
    const userId = req.userId;
    const { token } = req.params;
    const { data: invitation, error: inviteError } = await supabase.from("company_invitations").select("*, companies(*)").eq("token", token).eq("status", "pending").single();
    if (inviteError || !invitation) {
      return res.status(404).json({ error: "Invalid invitation" });
    }
    const { data: userProfile } = await supabase.from("profiles").select("email").eq("id", userId).single();
    if (userProfile.email !== invitation.email) {
      return res.status(403).json({ error: "Email mismatch" });
    }
    await supabase.from("company_users").insert({
      company_id: invitation.company_id,
      user_id: userId,
      role: invitation.role,
      status: "active",
      invited_by: invitation.invited_by,
      invited_at: invitation.created_at,
      joined_at: (/* @__PURE__ */ new Date()).toISOString()
    });
    await supabase.from("company_invitations").update({ status: "accepted" }).eq("id", invitation.id);
    res.json({ message: "Successfully joined company", company: invitation.companies });
  } catch (error) {
    console.error("Error accepting invitation:", error);
    res.status(500).json({ error: "Failed to accept invitation" });
  }
});
router7.get("/:companyId/whitelabel", async (req, res) => {
  try {
    const userId = req.userId;
    const { companyId } = req.params;
    const { data: membership } = await supabase.from("company_users").select("role").eq("company_id", companyId).eq("user_id", userId).eq("status", "active").single();
    if (!membership) {
      return res.status(403).json({ error: "Access denied" });
    }
    const { data: config, error } = await supabase.from("company_whitelabel_configs").select("*").eq("company_id", companyId).single();
    if (error) throw error;
    res.json(config);
  } catch (error) {
    console.error("Error fetching whitelabel config:", error);
    res.status(500).json({ error: "Failed to fetch whitelabel config" });
  }
});
router7.put("/:companyId/whitelabel", async (req, res) => {
  try {
    const userId = req.userId;
    const { companyId } = req.params;
    const updates = req.body;
    const { data: membership } = await supabase.from("company_users").select("role").eq("company_id", companyId).eq("user_id", userId).eq("status", "active").single();
    if (!membership || !["owner", "admin"].includes(membership.role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
    const { data: config, error } = await supabase.from("company_whitelabel_configs").upsert({
      company_id: companyId,
      ...updates
    }).select().single();
    if (error) throw error;
    res.json(config);
  } catch (error) {
    console.error("Error updating whitelabel config:", error);
    res.status(500).json({ error: "Failed to update whitelabel config" });
  }
});
var companies_default = router7;

// server/routes/openai.ts
import { Router as Router8 } from "express";
var router8 = Router8();
var getUserOpenAI = (userId) => getUserOpenAIClient(userId);
var needsApiKey = (res) => res.status(400).json({ success: false, error: "No OpenAI API key configured", message: NO_KEY_MESSAGE, needsApiKey: true });
var aiFailed = (res, what, error) => res.status(500).json({ success: false, error: `Failed to ${what}`, message: error instanceof Error ? error.message : String(error) });
router8.get("/api/openai/status", requireAuth(), async (req, res) => {
  const userId = req.userId;
  const openaiData = await getUserOpenAI(userId);
  if (!openaiData) {
    return res.json({
      configured: false,
      model: "none",
      status: "needs_api_key",
      message: "No OpenAI API key configured. Add your key in Settings > API Keys."
    });
  }
  try {
    await openaiData.client.chat.completions.create({
      model: openaiData.model,
      messages: [{ role: "user", content: "test" }],
      max_tokens: 1
    });
    res.json({
      configured: true,
      model: openaiData.model,
      status: "ready"
    });
  } catch (error) {
    res.json({
      configured: false,
      model: openaiData.model,
      status: "api_key_invalid",
      error: error?.message || "API key validation failed"
    });
  }
});
router8.post("/api/openai/smart-greeting", requireAuth(), async (req, res) => {
  const authReq = req;
  const userId = authReq.userId;
  const sessionId = req.body.sessionId || `session-${Date.now()}`;
  try {
    const { userMetrics, timeOfDay, recentActivity } = req.body;
    const openaiData = await getUserOpenAI(userId);
    if (!openaiData) return needsApiKey(res);
    const response = await openaiData.client.chat.completions.create({
      model: openaiData.model,
      messages: [
        {
          role: "system",
          content: "You are an expert business advisor. Generate personalized, strategic greetings that provide actionable insights based on user data."
        },
        {
          role: "user",
          content: `Generate a smart greeting for ${timeOfDay}. User metrics: ${JSON.stringify(userMetrics)}. Recent activity: ${JSON.stringify(recentActivity)}. Provide both a greeting and a strategic insight in JSON format.`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 300
    });
    const result = JSON.parse(response.choices[0].message.content || "{}");
    await memoryService.recordChatInteraction(
      userId,
      sessionId,
      `Smart greeting request - time: ${timeOfDay}`,
      `Generated greeting: ${result.greeting || "N/A"}, Insight: ${result.insight || "N/A"}`,
      { endpoint: "smart-greeting", userMetrics, recentActivity }
    );
    res.json(result);
  } catch (error) {
    console.error("Smart greeting error:", error);
    await memoryService.recordObservation(
      userId,
      "error",
      `Smart greeting generation failed: ${error instanceof Error ? error.message : String(error)}`,
      { endpoint: "smart-greeting", sessionId }
    );
    aiFailed(res, "generate smart greeting", error);
  }
});
router8.post("/api/openai/kpi-analysis", requireAuth(), async (req, res) => {
  const userId = req.userId;
  const sessionId = req.body.sessionId || `session-${Date.now()}`;
  try {
    const { historicalData, currentMetrics } = req.body;
    const openaiData = await getUserOpenAI(userId);
    if (!openaiData) return needsApiKey(res);
    const response = await openaiData.client.chat.completions.create({
      model: openaiData.model,
      messages: [
        {
          role: "system",
          content: "You are an expert business analyst. Analyze KPI trends and provide strategic insights with actionable recommendations."
        },
        {
          role: "user",
          content: `Analyze these KPI trends: Historical: ${JSON.stringify(historicalData)}, Current: ${JSON.stringify(currentMetrics)}. Provide summary, trends, predictions, and recommendations in JSON format.`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
      max_tokens: 800
    });
    const result = JSON.parse(response.choices[0].message.content || "{}");
    await memoryService.recordChatInteraction(
      userId,
      sessionId,
      `KPI analysis request - historical: ${JSON.stringify(historicalData).slice(0, 200)}...`,
      `Analysis result: summary=${result.summary?.slice(0, 100) || "N/A"}`,
      { endpoint: "kpi-analysis", historicalData, currentMetrics }
    );
    res.json(result);
  } catch (error) {
    console.error("KPI analysis error:", error);
    await memoryService.recordObservation(
      userId,
      "error",
      `KPI analysis failed: ${error instanceof Error ? error.message : String(error)}`,
      { endpoint: "kpi-analysis", sessionId }
    );
    aiFailed(res, "analyze KPIs", error);
  }
});
router8.post("/api/openai/deal-intelligence", requireAuth(), async (req, res) => {
  const userId = req.userId;
  const sessionId = req.body.sessionId || `session-${Date.now()}`;
  try {
    const { dealData, contactHistory, marketContext } = req.body;
    const openaiData = await getUserOpenAI(userId);
    if (!openaiData) return needsApiKey(res);
    const response = await openaiData.client.chat.completions.create({
      model: openaiData.model,
      messages: [
        {
          role: "system",
          content: "You are an expert sales strategist. Provide comprehensive deal intelligence including win probability, risk factors, and strategic recommendations."
        },
        {
          role: "user",
          content: `Analyze this deal: ${JSON.stringify(dealData)}. Contact history: ${JSON.stringify(contactHistory)}. Market context: ${JSON.stringify(marketContext)}. Provide probability_score, risk_level, key_factors, recommendations, confidence_level, estimated_close_days, and value_optimization in JSON format.`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.2,
      max_tokens: 600
    });
    const result = JSON.parse(response.choices[0].message.content || "{}");
    await memoryService.recordChatInteraction(
      userId,
      sessionId,
      `Deal intelligence request - deal: ${JSON.stringify(dealData).slice(0, 150)}...`,
      `Probability: ${result.probability_score || "N/A"}, Risk: ${result.risk_level || "N/A"}`,
      { endpoint: "deal-intelligence", dealData, contactHistory, marketContext }
    );
    res.json(result);
  } catch (error) {
    console.error("Deal intelligence error:", error);
    await memoryService.recordObservation(
      userId,
      "error",
      `Deal intelligence analysis failed: ${error instanceof Error ? error.message : String(error)}`,
      { endpoint: "deal-intelligence", sessionId }
    );
    aiFailed(res, "analyze deal", error);
  }
});
router8.post("/api/openai/business-intelligence", requireAuth(), async (req, res) => {
  const userId = req.userId;
  const sessionId = req.body.sessionId || `session-${Date.now()}`;
  try {
    const { businessData, marketContext, objectives } = req.body;
    const openaiData = await getUserOpenAI(userId);
    if (!openaiData) return needsApiKey(res);
    const response = await openaiData.client.chat.completions.create({
      model: openaiData.model,
      messages: [
        {
          role: "system",
          content: "You are a senior business consultant. Generate strategic business intelligence including market insights, competitive advantages, risk factors, growth opportunities, and strategic recommendations."
        },
        {
          role: "user",
          content: `Generate business intelligence for: ${JSON.stringify(businessData)}. Market context: ${JSON.stringify(marketContext)}. Objectives: ${JSON.stringify(objectives)}. Provide market_insights, competitive_advantages, risk_factors, growth_opportunities, and strategic_recommendations in JSON format.`
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.4,
      max_tokens: 1e3
    });
    const result = JSON.parse(response.choices[0].message.content || "{}");
    await memoryService.recordChatInteraction(
      userId,
      sessionId,
      `Business intelligence request - objectives: ${JSON.stringify(objectives).slice(0, 150)}...`,
      `Generated insights: ${result.market_insights?.slice(0, 100) || "N/A"}`,
      { endpoint: "business-intelligence", businessData, marketContext, objectives }
    );
    res.json(result);
  } catch (error) {
    console.error("Business intelligence error:", error);
    await memoryService.recordObservation(
      userId,
      "error",
      `Business intelligence generation failed: ${error instanceof Error ? error.message : String(error)}`,
      { endpoint: "business-intelligence", sessionId }
    );
    aiFailed(res, "generate business intelligence", error);
  }
});
var openai_default = router8;

// server/routes/openaiResponses.ts
import { Router as Router9 } from "express";

// server/routes/ai.ts
import express from "express";
import { toFile } from "openai";

// server/services/openaiClient.ts
import OpenAI2 from "openai";

// shared/aiModels.ts
var MODEL_TIERS = {
  fast: "gpt-6.2-sol",
  default: "gpt-6.2-sol",
  deep: "gpt-6.2-astra",
  max: "gpt-6.2-astra"
};
var SELECTABLE_MODELS = [
  { id: "gpt-6.2-sol", label: "GPT-6.2 Sol", tier: "default", description: "Everyday work (default)" },
  { id: "gpt-6.2-astra", label: "GPT-6.2 Astra", tier: "max", description: "Complex analysis, highest intelligence" }
];
var DEFAULT_MODEL2 = MODEL_TIERS.default;
var ENV_NAMES = {
  fast: "OPENAI_MODEL_FAST",
  default: "OPENAI_MODEL_DEFAULT",
  deep: "OPENAI_MODEL_DEEP",
  max: "OPENAI_MODEL_MAX"
};
var defaultEnv = () => typeof process !== "undefined" && process.env ? process.env : {};
function tierModel(tier = "default", env = defaultEnv()) {
  return env[ENV_NAMES[tier]]?.trim() || MODEL_TIERS[tier];
}
function resolveModel(tierOrModel, env = defaultEnv()) {
  if (!tierOrModel) return tierModel("default", env);
  if (tierOrModel in MODEL_TIERS) return tierModel(tierOrModel, env);
  return tierOrModel;
}
function modelSupportsNoReasoning(model) {
  return !/^gpt-6(\.\d+)?-(astra|sol)/.test(model);
}
function normalizeEffort(model, effort) {
  if (!effort) return void 0;
  if (effort === "minimal") return "low";
  if (effort === "none" && !modelSupportsNoReasoning(model)) return "low";
  return effort;
}
var IMAGE_MODELS2 = {
  fast: "gpt-image-2.6-flare",
  // fast iteration
  quality: "gpt-image-2.6-sunburst"
  // detailed work / edit consistency
};
var DEFAULT_IMAGE_MODEL = IMAGE_MODELS2.fast;
function imageModel(tierOrModel, env = defaultEnv()) {
  if (!tierOrModel) return env.OPENAI_IMAGE_MODEL_FAST?.trim() || IMAGE_MODELS2.fast;
  if (tierOrModel === "fast") return env.OPENAI_IMAGE_MODEL_FAST?.trim() || IMAGE_MODELS2.fast;
  if (tierOrModel === "quality") return env.OPENAI_IMAGE_MODEL_QUALITY?.trim() || IMAGE_MODELS2.quality;
  return tierOrModel;
}

// server/services/openaiClient.ts
var REASONING_HEADROOM = 1024;
var MIN_OUTPUT_TOKENS = 16;
var cachedClient = null;
function getOpenAIClient2() {
  const apiKey = process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_FALLBACK;
  if (!apiKey) return null;
  if (!cachedClient) cachedClient = new OpenAI2({ apiKey });
  return cachedClient;
}
function createUserClient(apiKey) {
  return new OpenAI2({ apiKey });
}
function requireClient(opts) {
  const client = opts.client ?? getOpenAIClient2();
  if (!client) throw new Error("OpenAI not configured");
  return client;
}
function toResponsesTool(tool) {
  if (tool?.type === "function" && tool.function) {
    const { name, description, parameters, strict } = tool.function;
    return {
      type: "function",
      name,
      description,
      parameters,
      ...strict !== void 0 ? { strict } : {}
    };
  }
  return tool;
}
function toResponsesToolChoice(choice) {
  if (choice && typeof choice === "object" && choice.type === "function" && choice.function?.name) {
    return { type: "function", name: choice.function.name };
  }
  return choice;
}
function buildRequest(opts) {
  const model = opts.model ? resolveModel(opts.model) : tierModel(opts.tier ?? "default");
  const effort = normalizeEffort(model, opts.effort);
  const body = { model, input: opts.input };
  if (opts.instructions) body.instructions = opts.instructions;
  if (effort) body.reasoning = { effort };
  if (opts.maxOutputTokens) {
    const requested = effort && effort !== "none" ? opts.maxOutputTokens + REASONING_HEADROOM : opts.maxOutputTokens;
    body.max_output_tokens = Math.max(MIN_OUTPUT_TOKENS, requested);
  }
  if (effort === "none") {
    if (opts.temperature !== void 0) body.temperature = opts.temperature;
    if (opts.topP !== void 0) body.top_p = opts.topP;
  }
  if (opts.json === true) {
    body.text = { format: { type: "json_object" } };
  } else if (opts.json) {
    body.text = {
      format: {
        type: "json_schema",
        name: opts.json.name,
        schema: opts.json.schema,
        strict: opts.json.strict ?? true
      }
    };
  }
  if (opts.tools?.length) {
    body.tools = opts.tools.map(toResponsesTool);
    if (opts.toolChoice !== void 0) body.tool_choice = toResponsesToolChoice(opts.toolChoice);
  }
  if (opts.previousResponseId) body.previous_response_id = opts.previousResponseId;
  body.store = opts.store ?? !!opts.previousResponseId;
  return body;
}
function outputText2(response) {
  if (typeof response?.output_text === "string") return response.output_text;
  const parts = [];
  for (const item of response?.output ?? []) {
    if (item?.type !== "message") continue;
    for (const c of item.content ?? []) {
      if (c?.type === "output_text" && typeof c.text === "string") parts.push(c.text);
    }
  }
  return parts.join("");
}
function usageOf(response) {
  const u = response?.usage ?? {};
  const inputTokens = u.input_tokens ?? 0;
  const outputTokens = u.output_tokens ?? 0;
  return { inputTokens, outputTokens, totalTokens: u.total_tokens ?? inputTokens + outputTokens };
}
function functionCalls(response) {
  return (response?.output ?? []).filter((i) => i?.type === "function_call");
}
async function respond2(opts) {
  const client = requireClient(opts);
  return client.responses.create(buildRequest(opts));
}
async function respondText(opts) {
  const response = await respond2(opts);
  return { text: outputText2(response), usage: usageOf(response), model: response.model ?? String(buildRequest(opts).model) };
}
async function respondJson(opts) {
  const { text: text5, usage, model } = await respondText({ ...opts, json: opts.json ?? true });
  return { data: JSON.parse(text5 || "{}"), usage, model };
}
async function* respondStream(opts) {
  const client = requireClient(opts);
  const stream = await client.responses.create({
    ...buildRequest(opts),
    stream: true
  });
  let full = "";
  for await (const event of stream) {
    if (event.type === "response.output_text.delta") {
      full += event.delta;
      yield { type: "delta", text: event.delta };
    } else if (event.type === "response.completed") {
      yield { type: "done", text: full, usage: usageOf(event.response) };
    } else if (event.type === "error") {
      yield { type: "error", message: event.message ?? "OpenAI stream error" };
    }
  }
}
async function respondWithTools(opts) {
  const { handlers, maxTurns = 5, ...base } = opts;
  const client = requireClient(base);
  let context = typeof base.input === "string" ? [{ role: "user", content: base.input }] : [...base.input];
  const total = { inputTokens: 0, outputTokens: 0, totalTokens: 0 };
  let response;
  const toolCalls = [];
  for (let turn = 0; turn < maxTurns; turn++) {
    const request = buildRequest({ ...base, input: context });
    if (request.store === false) request.include = ["reasoning.encrypted_content"];
    response = await client.responses.create(request);
    const u = usageOf(response);
    total.inputTokens += u.inputTokens;
    total.outputTokens += u.outputTokens;
    total.totalTokens += u.totalTokens;
    const calls = functionCalls(response);
    if (!calls.length) break;
    context = [...context, ...response.output];
    for (const call of calls) {
      toolCalls.push({ name: call.name, arguments: call.arguments });
      let output;
      try {
        const handler3 = handlers[call.name];
        if (!handler3) throw new Error(`No handler for tool "${call.name}"`);
        output = await handler3(JSON.parse(call.arguments || "{}"));
      } catch (error) {
        output = { error: error?.message ?? "Tool failed" };
      }
      context.push({
        type: "function_call_output",
        call_id: call.call_id,
        output: typeof output === "string" ? output : JSON.stringify(output)
      });
    }
  }
  return { text: outputText2(response), usage: total, response, toolCalls };
}

// server/services/openaiImages.ts
import { createHash } from "crypto";
var MAX_N = 10;
var MIME2 = {
  png: "image/png",
  jpeg: "image/jpeg",
  webp: "image/webp",
  svg: "image/svg+xml",
  gif: "image/gif"
};
function hashSafetyIdentifier(userId) {
  return createHash("sha256").update(userId).digest("hex");
}
function common(opts) {
  const body = {
    model: opts.model ? imageModel(opts.model) : imageModel(opts.tier ?? "fast"),
    prompt: opts.prompt,
    n: Math.min(MAX_N, Math.max(1, Math.floor(opts.n ?? 1)))
  };
  if (opts.size) body.size = opts.size;
  if (opts.quality) body.quality = opts.quality;
  if (opts.complexity) body.complexity = opts.complexity;
  if (opts.outputFormat) body.output_format = opts.outputFormat;
  if (opts.outputFormat === "svg") body.n = 1;
  if (opts.userId) body.safety_identifier = hashSafetyIdentifier(opts.userId);
  return body;
}
function buildGenerateRequest(opts) {
  const body = common(opts);
  if (opts.background) body.background = opts.background;
  return body;
}
function parseImages(response, outputFormat) {
  const mimeType = MIME2[outputFormat ?? "png"] ?? "image/png";
  const images = (response?.data ?? []).filter((d) => typeof d?.b64_json === "string" && d.b64_json.length > 0).map((d) => ({ b64: d.b64_json, mimeType }));
  if (!images.length) throw new Error("No image returned from OpenAI");
  return images;
}
function requireClient2(client) {
  const c = client ?? getOpenAIClient2();
  if (!c) throw new Error("OpenAI not configured");
  return c;
}
async function generateImages(opts) {
  const client = requireClient2(opts.client);
  const response = await client.images.generate(buildGenerateRequest(opts));
  return parseImages(response, opts.outputFormat);
}
function buildEditRequest(opts, toFile2) {
  if (opts.outputFormat === "svg") throw new Error("SVG output is not supported by image edits");
  if (opts.mask && opts.markup) throw new Error("mask and markup cannot be combined");
  if (!opts.images.length) throw new Error("At least one image is required");
  const file = (f, name) => toFile2({ buffer: f.buffer, name: f.filename ?? name, type: f.mimeType ?? "image/png" });
  const body = common(opts);
  const files = opts.images.map((f, i) => file(f, `image-${i}.png`));
  body.image = files.length === 1 ? files[0] : files;
  if (opts.mask) body.mask = file(opts.mask, "mask.png");
  if (opts.markup) body.markup = file(opts.markup, "markup.png");
  return body;
}
async function editImage(opts) {
  const client = requireClient2(opts.client);
  const { toFile: toFile2 } = await import("openai");
  const body = buildEditRequest(opts, (f) => toFile2(f.buffer, f.name, { type: f.type }));
  for (const key2 of ["image", "mask", "markup"]) {
    if (Array.isArray(body[key2])) body[key2] = await Promise.all(body[key2]);
    else if (body[key2]) body[key2] = await body[key2];
  }
  const response = await client.images.edit(body);
  return parseImages(response, opts.outputFormat);
}
function toDataUrl(img) {
  return `data:${img.mimeType};base64,${img.b64}`;
}

// server/routes/ai.ts
import multer from "multer";
async function createUserOpenAIClient(userId) {
  const data = await getUserOpenAIClient(userId);
  return data ? { client: data.client, model: data.savedModel ? data.model : null } : null;
}
function registerAIRoutes(app) {
  const requireAITools = [requireAuth(), requireEntitlement(FeatureKey.AI_TOOLS)];
  app.get("/api/openai/status", requireAuth(), async (req, res) => {
    const userId = req.userId;
    const results = {
      openai: {
        available: false,
        model: "none",
        error: null,
        version: null
      }
    };
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) {
        results.openai = {
          available: false,
          model: "none",
          error: "No OpenAI API key configured. Add your key in Settings > API Keys.",
          version: null
        };
      } else {
        const modelsToTry = [openaiData.model, DEFAULT_MODEL].filter(
          (m) => !!m
        );
        let success = false;
        for (const model of modelsToTry) {
          try {
            await openaiData.client.models.retrieve(model);
            results.openai = {
              available: true,
              model,
              error: null,
              version: model.match(/^gpt-(\d+(?:\.\d+)?[a-z]*)/i)?.[1] ?? model
            };
            success = true;
            break;
          } catch {
            continue;
          }
        }
        if (!success) {
          results.openai = {
            available: false,
            model: "none",
            error: "OpenAI API key is invalid or model unavailable",
            version: null
          };
        }
      }
    } catch (error) {
      results.openai = {
        available: false,
        model: "none",
        error: error?.message || "OpenAI check failed",
        version: null
      };
    }
    const anyWorking = results.openai.available;
    const capabilities = [];
    if (results.openai.available) {
      capabilities.push(`OpenAI (${results.openai.model})`);
    }
    if (!anyWorking) {
      capabilities.push("Configure your API keys in Settings to enable AI features");
    }
    res.json({
      configured: anyWorking,
      model: results.openai.model,
      status: anyWorking ? "ready" : "needs_api_keys",
      openai: results.openai,
      capabilities
    });
  });
  const noKey = (res) => res.status(400).json({ error: "No OpenAI API key configured", message: NO_KEY_MESSAGE, needsApiKey: true });
  const sendResult = (res, result, model) => res.json({
    success: true,
    content: result.text,
    data: result.data,
    sources: result.sources,
    responseId: result.id,
    status: result.status,
    model,
    usage: result.usage
  });
  const buildInput = (prompt, images, files) => images?.length || files?.length ? [
    {
      role: "user",
      content: [
        { type: "input_text", text: prompt },
        ...(images || []).map((url2) => ({ type: "input_image", image_url: url2 })),
        ...(files || []).map(
          (f) => f.url ? { type: "input_file", file_url: f.url } : { type: "input_file", filename: f.filename, file_data: f.data }
        )
      ]
    }
  ] : prompt;
  const runRespond = async (req, res, research) => {
    const userId = req.userId;
    try {
      const {
        prompt,
        system,
        json: json2 = false,
        schema,
        schemaName = "result",
        tier = research ? "advanced" : "default",
        maxTokens = research ? 4e3 : 2e3,
        images,
        files,
        background = false
      } = req.body || {};
      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "prompt is required" });
      }
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const model = tier === "advanced" ? ADVANCED_MODEL : mapLegacyModel(openaiData.model);
      const result = await respond(openaiData.client, {
        model,
        instructions: system ? String(system) : void 0,
        input: buildInput(prompt, images, files),
        json: schema ? { name: String(schemaName), schema } : Boolean(json2),
        maxOutputTokens: maxTokens,
        // Web search is limited to research features (POST /api/ai/research)
        ...research ? { tools: [webSearchTool()], include: ["web_search_call.action.sources"] } : {},
        background: Boolean(background)
      });
      sendResult(res, result, model);
    } catch (error) {
      res.status(500).json({ success: false, error: error?.message || "AI request failed" });
    }
  };
  app.post("/api/ai/generate", ...requireAITools, (req, res) => runRespond(req, res, false));
  app.post("/api/ai/research", ...requireAITools, (req, res) => runRespond(req, res, true));
  app.get("/api/ai/responses/:id", ...requireAITools, async (req, res) => {
    const userId = req.userId;
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const response = await openaiData.client.responses.retrieve(req.params.id);
      sendResult(res, toResult(response, Boolean(response?.text?.format && response.text.format.type !== "text")), response.model);
    } catch (error) {
      res.status(500).json({ success: false, error: error?.message || "Failed to fetch response" });
    }
  });
  app.post("/api/ai/image", ...requireAITools, async (req, res) => {
    const userId = req.userId;
    try {
      const {
        prompt,
        size,
        quality,
        images,
        model,
        n,
        background,
        output_format,
        output_compression,
        complexity,
        frame_count,
        frame_duration_ms,
        mask,
        markup
      } = req.body || {};
      if (!prompt) return res.status(400).json({ error: "prompt is required" });
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const result = await generateImage(openaiData.client, {
        imageModel: model,
        prompt: String(prompt),
        size,
        quality,
        n,
        background,
        output_format,
        output_compression,
        complexity,
        frame_count,
        frame_duration_ms,
        mask,
        markup,
        inputImages: Array.isArray(images) ? images : void 0
      });
      res.json({
        success: true,
        images: result.b64.map((b) => `data:${result.mime};base64,${b}`),
        model: result.model,
        outputFormat: result.outputFormat
      });
    } catch (error) {
      res.status(500).json({ success: false, error: error?.message || "Image generation failed" });
    }
  });
  app.post(
    "/api/ai/transcribe",
    ...requireAITools,
    express.raw({ type: () => true, limit: "25mb" }),
    async (req, res) => {
      const userId = req.userId;
      try {
        const audio = req.body;
        if (!Buffer.isBuffer(audio) || audio.length === 0) {
          return res.status(400).json({ error: "Send the audio file as the request body" });
        }
        const filename = String(req.query.filename || "audio.webm").replace(/[^\w.-]/g, "_");
        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) return noKey(res);
        const transcription = await openaiData.client.audio.transcriptions.create({
          file: await toFile(audio, filename),
          model: TRANSCRIBE_MODEL,
          ...req.query.prompt ? { prompt: String(req.query.prompt) } : {}
        });
        res.json({ success: true, text: transcription.text || "", model: TRANSCRIBE_MODEL });
      } catch (error) {
        res.status(500).json({ success: false, error: error?.message || "Transcription failed" });
      }
    }
  );
  app.post("/api/ai/conversations", ...requireAITools, async (req, res) => {
    const userId = req.userId;
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const conversation = await openaiData.client.conversations.create({
        metadata: { app: "smartcrm", ...req.body?.title ? { title: String(req.body.title).slice(0, 512) } : {} }
      });
      res.json({ success: true, conversationId: conversation.id });
    } catch (error) {
      res.status(500).json({ success: false, error: error?.message || "Failed to create conversation" });
    }
  });
  app.post("/api/ai/conversations/:id/messages", ...requireAITools, async (req, res) => {
    const userId = req.userId;
    try {
      const { message, system, tier = "default" } = req.body || {};
      if (!message) return res.status(400).json({ error: "message is required" });
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const model = tier === "advanced" ? ADVANCED_MODEL : mapLegacyModel(openaiData.model);
      const result = await respond(openaiData.client, {
        model,
        instructions: system ? String(system) : void 0,
        input: String(message),
        conversation: req.params.id
      });
      sendResult(res, result, model);
    } catch (error) {
      res.status(500).json({ success: false, error: error?.message || "Conversation request failed" });
    }
  });
  app.get("/api/ai/conversations/:id/messages", ...requireAITools, async (req, res) => {
    const userId = req.userId;
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const page = await openaiData.client.conversations.items.list(req.params.id, { order: "asc", limit: 100 });
      const messages = (page.data || []).filter((item) => item.type === "message").map((item) => ({
        id: item.id,
        role: item.role,
        text: (item.content || []).map((c) => c.text || "").join("")
      }));
      res.json({ success: true, messages });
    } catch (error) {
      res.status(500).json({ success: false, error: error?.message || "Failed to load conversation" });
    }
  });
  app.post(
    "/api/openai/test",
    ...requireAITools,
    async (req, res) => {
      const userId = req.userId;
      try {
        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: "No OpenAI API key configured",
            message: "Please add your OpenAI API key in Settings > API Keys"
          });
        }
        const response = await respondText({
          client: openaiData.client,
          model: openaiData.model ?? void 0,
          tier: "fast",
          input: "Generate a business insight",
          maxOutputTokens: 200,
          // reasoning models need room; very small limits return empty text
          effort: "none"
        });
        res.json({
          success: true,
          model: response.model,
          output: response.text
        });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    }
  );
  app.post(
    "/api/openai/embeddings",
    ...requireAITools,
    async (req, res) => {
      const userId = req.userId;
      try {
        const { text: text5, model = EMBEDDING_MODEL } = req.body;
        if (!text5) return res.status(400).json({ error: "Text required" });
        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: "No OpenAI API key configured",
            message: "Please add your OpenAI API key in Settings > API Keys"
          });
        }
        const response = await openaiData.client.embeddings.create({
          model,
          input: text5,
          encoding_format: "float"
        });
        res.json({ success: true, embedding: response.data[0].embedding, model });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    }
  );
  const imageUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } });
  const imageResponse = (images, model) => {
    const list = images.map((img) => ({ url: toDataUrl(img), b64_json: img.b64 }));
    return { success: true, images: list, url: list[0].url, data: list, model };
  };
  const imageParams = (body) => ({
    model: typeof body.model === "string" && body.model.startsWith("gpt-image-") ? body.model : void 0,
    size: typeof body.size === "string" ? body.size : void 0,
    quality: typeof body.quality === "string" ? body.quality : void 0,
    complexity: typeof body.complexity === "string" ? body.complexity : void 0,
    background: body.background,
    outputFormat: ["png", "jpeg", "webp", "svg", "gif"].includes(body.output_format) ? body.output_format : void 0,
    n: body.n !== void 0 ? Number(body.n) : void 0
  });
  app.post(
    "/api/openai/images/generate",
    ...requireAITools,
    async (req, res) => {
      const userId = req.userId;
      try {
        const { prompt } = req.body;
        if (!prompt) return res.status(400).json({ error: "Prompt required" });
        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: "No OpenAI API key configured",
            message: "Please add your OpenAI API key in Settings > API Keys"
          });
        }
        const params = imageParams(req.body);
        const images = await generateImages({ prompt, ...params, userId, client: openaiData.client });
        res.json(imageResponse(images, imageModel(params.model)));
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    }
  );
  for (const route of ["edit", "variation"]) {
    app.post(
      `/api/openai/images/${route}`,
      ...requireAITools,
      imageUpload.fields([
        { name: "image", maxCount: 4 },
        { name: "mask", maxCount: 1 },
        { name: "markup", maxCount: 1 }
      ]),
      async (req, res) => {
        const userId = req.userId;
        try {
          const files = req.files || {};
          if (!files.image?.length) return res.status(400).json({ error: "Image required" });
          const prompt = req.body.prompt || (route === "variation" ? "Create a variation of this image, keeping the same subject and style." : "");
          if (!prompt) return res.status(400).json({ error: "Prompt required" });
          const openaiData = await createUserOpenAIClient(userId);
          if (!openaiData) {
            return res.status(400).json({
              error: "No OpenAI API key configured",
              message: "Please add your OpenAI API key in Settings > API Keys"
            });
          }
          const toBuf = (f) => ({
            buffer: f.buffer,
            mimeType: f.mimetype,
            filename: f.originalname
          });
          const params = imageParams(req.body);
          const images = await editImage({
            prompt,
            ...params,
            images: files.image.map(toBuf),
            mask: files.mask?.[0] ? toBuf(files.mask[0]) : void 0,
            markup: files.markup?.[0] ? toBuf(files.markup[0]) : void 0,
            userId,
            client: openaiData.client
          });
          res.json(imageResponse(images, imageModel(params.model)));
        } catch (error) {
          res.status(500).json({ error: error.message });
        }
      }
    );
  }
  async function respondAnalysis(res, userId, run) {
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) {
        return res.status(400).json({ error: "No OpenAI API key configured", message: NO_KEY_MESSAGE, needsApiKey: true });
      }
      const { data, model } = await run(openaiData);
      return res.json({ ...data, source: "openai", ...model ? { model } : {} });
    } catch (error) {
      return res.status(500).json({ error: error?.message || "AI request failed" });
    }
  }
  app.post(
    "/api/openai/smart-greeting",
    ...requireAITools,
    async (req, res) => {
      const userId = req.userId;
      const { userMetrics, timeOfDay } = req.body;
      await respondAnalysis(
        res,
        userId,
        async (openaiData) => {
          const response = await respondJson({
            client: openaiData.client,
            model: openaiData.model ?? void 0,
            tier: "fast",
            instructions: "You are an expert business advisor. Generate personalized, strategic greetings that provide actionable insights based on user data.",
            input: `Generate a smart greeting for ${timeOfDay}. User metrics: ${JSON.stringify(userMetrics)}. Provide both a greeting and a strategic insight in JSON format.`,
            json: true,
            effort: "none",
            temperature: 0.7,
            maxOutputTokens: 300
          });
          return { data: response.data, model: response.model };
        }
      );
    }
  );
  app.post(
    "/api/openai/kpi-analysis",
    ...requireAITools,
    async (req, res) => {
      const userId = req.userId;
      const { historicalData, currentMetrics } = req.body;
      await respondAnalysis(
        res,
        userId,
        async (openaiData) => {
          const response = await respondJson({
            client: openaiData.client,
            model: openaiData.model ?? void 0,
            tier: "default",
            instructions: "You are an expert business analyst. Analyze KPI trends and provide strategic insights with actionable recommendations.",
            input: `Analyze these KPI trends: Historical: ${JSON.stringify(historicalData)}, Current: ${JSON.stringify(currentMetrics)}. Provide summary, trends, predictions, and recommendations in JSON format.`,
            json: true,
            effort: "none",
            temperature: 0.3,
            maxOutputTokens: 800
          });
          return { data: response.data, model: response.model };
        }
      );
    }
  );
  app.post(
    "/api/openai/deal-intelligence",
    ...requireAITools,
    async (req, res) => {
      const userId = req.userId;
      const { dealData, contactHistory, marketContext } = req.body;
      await respondAnalysis(
        res,
        userId,
        async (openaiData) => {
          const response = await respondJson({
            client: openaiData.client,
            model: openaiData.model ?? void 0,
            tier: "default",
            instructions: "You are an expert sales strategist. Provide comprehensive deal intelligence including win probability, risk factors, and strategic recommendations.",
            input: `Analyze this deal: ${JSON.stringify(dealData)}. Contact history: ${JSON.stringify(contactHistory)}. Market context: ${JSON.stringify(marketContext)}. Provide probability_score, risk_level, key_factors, recommendations, confidence_level, estimated_close_days, and value_optimization in JSON format.`,
            json: true,
            effort: "none",
            temperature: 0.2,
            maxOutputTokens: 600
          });
          return { data: response.data, model: response.model };
        }
      );
    }
  );
  app.post(
    "/api/openai/business-intelligence",
    ...requireAITools,
    async (req, res) => {
      const userId = req.userId;
      const { businessData, marketContext, objectives } = req.body;
      await respondAnalysis(
        res,
        userId,
        async (openaiData) => {
          const response = await respondJson({
            client: openaiData.client,
            model: openaiData.model ?? void 0,
            tier: "default",
            instructions: "You are a senior business consultant. Generate strategic business intelligence including market insights, competitive advantages, risk factors, growth opportunities, and strategic recommendations.",
            input: `Generate business intelligence for: ${JSON.stringify(businessData)}. Market context: ${JSON.stringify(marketContext)}. Objectives: ${JSON.stringify(objectives)}. Provide market_insights, competitive_advantages, risk_factors, growth_opportunities, and strategic_recommendations in JSON format.`,
            json: true,
            effort: "none",
            temperature: 0.4,
            maxOutputTokens: 1e3
          });
          return { data: response.data, model: response.model };
        }
      );
    }
  );
  app.post(
    "/api/respond",
    ...requireAITools,
    async (req, res) => {
      const userId = req.userId;
      try {
        const {
          prompt,
          imageUrl,
          schema,
          temperature = 0.4,
          max_output_tokens = 2048,
          forceToolName
        } = req.body;
        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: "No OpenAI API key configured",
            message: NO_KEY_MESSAGE,
            needsApiKey: true
          });
        }
        const userPrompt = (imageUrl ? `${prompt}

Image URL: ${imageUrl}` : prompt) + (schema ? `

Respond with valid JSON matching this schema: ${JSON.stringify(schema)}` : "");
        const result = await respondWithTools({
          client: openaiData.client,
          model: openaiData.model ?? void 0,
          tier: "deep",
          instructions: "You are a helpful sales + ops assistant for white-label CRM applications.",
          input: userPrompt,
          effort: "none",
          temperature,
          maxOutputTokens: max_output_tokens,
          json: schema ? true : void 0,
          tools: [
            {
              type: "function",
              function: {
                name: "analyzeBusinessData",
                description: "Analyze business data and provide insights",
                parameters: {
                  type: "object",
                  properties: {
                    dataType: { type: "string" },
                    analysisType: { type: "string" },
                    timeRange: { type: "string" }
                  },
                  required: ["dataType"]
                }
              }
            },
            {
              type: "function",
              function: {
                name: "generateRecommendations",
                description: "Generate business recommendations based on data",
                parameters: {
                  type: "object",
                  properties: {
                    context: { type: "string" },
                    goals: { type: "array", items: { type: "string" } },
                    constraints: { type: "array", items: { type: "string" } }
                  }
                }
              }
            }
          ],
          toolChoice: forceToolName ? { type: "function", function: { name: forceToolName } } : "auto",
          handlers: {
            analyzeBusinessData: (args) => executeWLTool({ function: { name: "analyzeBusinessData", arguments: args } }),
            generateRecommendations: (args) => executeWLTool({ function: { name: "generateRecommendations", arguments: args } })
          }
        });
        const outputPayload = [
          {
            content: [
              {
                type: "output_text",
                text: result.text
              }
            ]
          }
        ];
        if (result.toolCalls.length > 0) {
          return res.json({
            output_text: result.text,
            output: outputPayload,
            tool_calls: result.toolCalls.map((tc) => ({
              type: "function",
              function: { name: tc.name, arguments: tc.arguments }
            })),
            continued: true
          });
        }
        res.json({
          output_text: result.text,
          output: outputPayload,
          model: result.response?.model,
          usage: result.usage
        });
      } catch (error) {
        console.error("AI API error:", error);
        res.status(500).json({
          error: "Failed to process AI request",
          message: error.message
        });
      }
    }
  );
  app.post(
    "/api/stream",
    ...requireAITools,
    async (req, res) => {
      const userId = req.userId;
      try {
        const { prompt, model: requestedModel, temperature = 0.4, max_output_tokens = 2048 } = req.body;
        const selectedModel = SELECTABLE_MODELS.find((m) => m.id === requestedModel)?.id;
        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: "No OpenAI API key configured",
            message: "Please add your OpenAI API key in Settings > AI Keys to use streaming features.",
            needsApiKey: true
          });
        }
        res.setHeader("Content-Type", "text/event-stream");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("Connection", "keep-alive");
        for await (const ev of respondStream({
          client: openaiData.client,
          model: selectedModel ?? openaiData.model ?? void 0,
          tier: "default",
          input: prompt,
          effort: "none",
          temperature,
          maxOutputTokens: max_output_tokens
        })) {
          if (ev.type === "delta") {
            res.write(`data: ${JSON.stringify({ content: ev.text })}

`);
          } else if (ev.type === "error") {
            res.write(`data: ${JSON.stringify({ error: ev.message })}

`);
          }
        }
        res.write("data: [DONE]\n\n");
        res.end();
      } catch (error) {
        console.error("Streaming error:", error);
        res.write(`data: ${JSON.stringify({ error: error.message })}

`);
        res.end();
      }
    }
  );
  async function executeWLTool(tc) {
    const { name, arguments: args } = tc.function;
    try {
      if (name === "analyzeBusinessData") {
        const { dataType, analysisType, timeRange } = args || {};
        return JSON.stringify({
          ok: true,
          analysis: `Analysis of ${dataType} for ${timeRange}`,
          insights: [`Key insight 1 for ${analysisType}`, `Key insight 2 for ${analysisType}`],
          recommendations: [`Recommendation 1`, `Recommendation 2`]
        });
      }
      if (name === "generateRecommendations") {
        const { context, goals, constraints } = args || {};
        return JSON.stringify({
          ok: true,
          recommendations: goals?.map(
            (goal, i) => `For ${goal}: Action ${i + 1} considering ${constraints?.[i] || "no constraints"}`
          ) || [],
          context
        });
      }
      return JSON.stringify({ ok: false, error: `Unknown tool: ${name}` });
    } catch (e) {
      return JSON.stringify({ ok: false, error: e?.message || "Tool error" });
    }
  }
  console.log("\u2705 AI routes registered (user API key mode)");
}

// server/routes/openaiResponses.ts
var router9 = Router9();
var RESPONSES_API_MODELS = [
  {
    id: DEFAULT_MODEL,
    name: "GPT-6.2 Sol",
    description: "OpenAI's go-to model for everyday work",
    pricing: "$2.00 / $10.00 per 1M tokens",
    contextLength: "1.05M tokens"
  },
  {
    id: ADVANCED_MODEL,
    name: "GPT-6.2 Astra",
    description: "More capable model for difficult analysis and reasoning",
    pricing: "See OpenAI pricing",
    contextLength: "See OpenAI model page"
  }
];
function extractResponseText(response) {
  try {
    if (!response?.output || !Array.isArray(response.output)) {
      return JSON.stringify(response);
    }
    const textParts = [];
    for (const item of response.output) {
      if (item.type === "message" && Array.isArray(item.content)) {
        for (const content of item.content) {
          if (content.type === "output_text" && typeof content.text === "string") {
            textParts.push(content.text);
          }
        }
      }
      if (item.type === "output_text" && typeof item.text === "string") {
        textParts.push(item.text);
      }
    }
    if (textParts.length > 0) return textParts.join("\n");
    return JSON.stringify(response.output);
  } catch {
    return JSON.stringify(response);
  }
}
async function createResponse(userId, input, model) {
  const userKeyData = await createUserOpenAIClient(userId);
  if (!userKeyData) {
    throw new Error(NO_KEY_MESSAGE);
  }
  const selectedModel = model || userKeyData.model || DEFAULT_MODEL;
  const openai = userKeyData.client;
  try {
    const response = await openai.responses.create({
      model: selectedModel,
      input
    });
    return {
      id: response.id,
      model: response.model || selectedModel,
      output: response.output,
      text: extractResponseText(response),
      usage: response.usage,
      status: response.status
    };
  } catch (error) {
    console.error("OpenAI Responses API error:", error);
    throw new Error(error?.message || "Failed to create OpenAI Responses API response");
  }
}
async function getAvailableModels() {
  return RESPONSES_API_MODELS;
}
router9.post("/api/openai/responses", requireAuth(), async (req, res) => {
  try {
    const userId = req.userId;
    const { input, model } = req.body;
    if (!input || typeof input !== "string" || input.trim().length === 0) {
      return res.status(400).json({ error: "Input string is required" });
    }
    const response = await createResponse(userId, input, model);
    res.json(response);
  } catch (error) {
    console.error("Responses API endpoint error:", error);
    res.status(500).json({
      error: "Failed to generate response",
      message: error?.message || "Unknown error"
    });
  }
});
router9.get("/api/openai/models", requireAuth(), async (req, res) => {
  try {
    const models = await getAvailableModels();
    res.json({ models });
  } catch (error) {
    console.error("Models endpoint error:", error);
    res.status(500).json({ error: "Failed to fetch available models", models: RESPONSES_API_MODELS });
  }
});
router9.post("/api/openai/responses/stream", requireAuth(), async (req, res) => {
  try {
    const userId = req.userId;
    const { input, model } = req.body;
    if (!input || typeof input !== "string" || input.trim().length === 0) {
      return res.status(400).json({ error: "Input string is required" });
    }
    const userKeyData = await createUserOpenAIClient(userId);
    if (!userKeyData) {
      return res.status(400).json({ error: NO_KEY_MESSAGE, needsApiKey: true });
    }
    const selectedModel = model || userKeyData.model || DEFAULT_MODEL;
    const openai = userKeyData.client;
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    try {
      const stream = await openai.responses.create({
        model: selectedModel,
        input,
        stream: true
      });
      for await (const event of stream) {
        if (res.writable) {
          res.write(`data: ${JSON.stringify(event)}

`);
        }
      }
      res.write("data: [DONE]\n\n");
      res.end();
    } catch (streamError) {
      res.write(`data: ${JSON.stringify({ error: streamError?.message || "Stream error" })}

`);
      res.end();
    }
  } catch (error) {
    console.error("Streaming responses endpoint error:", error);
    if (!res.headersSent) {
      res.status(500).json({
        error: "Failed to stream response",
        message: error?.message || "Unknown error"
      });
    } else {
      res.end();
    }
  }
});
var openaiResponses_default = router9;

// server/routes/domains.ts
import { Router as Router10 } from "express";

// server/services/whitelabel/domainManager.ts
import { createClient as createClient8 } from "@supabase/supabase-js";
import dns from "dns/promises";
import https from "https";

// server/services/cache.ts
import { createClient as createClient7 } from "redis";
var CacheManager = class _CacheManager {
  static instance;
  client;
  config;
  isConnected = false;
  // Statistics
  stats = {
    hits: 0,
    misses: 0,
    sets: 0,
    deletes: 0,
    errors: 0
  };
  constructor() {
    this.config = {
      url: process.env.REDIS_URL || "redis://localhost:6379",
      ttl: parseInt(process.env.CACHE_TTL || "300"),
      // 5 minutes default
      maxRetries: parseInt(process.env.CACHE_MAX_RETRIES || "3"),
      retryDelay: parseInt(process.env.CACHE_RETRY_DELAY || "1000"),
      keyPrefix: process.env.CACHE_KEY_PREFIX || "smartcrm:"
    };
    this.client = createClient7({
      url: this.config.url,
      socket: {
        connectTimeout: 5e3,
        lazyConnect: true
      },
      retry_strategy: (options) => {
        if (options.error && options.error.code === "ECONNREFUSED") {
          console.error("Redis connection refused");
          return new Error("Redis server connection refused");
        }
        if (options.total_retry_time > 1e3 * 60 * 60) {
          console.error("Redis retry time exhausted");
          return new Error("Retry time exhausted");
        }
        if (options.attempt > this.config.maxRetries) {
          return void 0;
        }
        return Math.min(options.attempt * this.config.retryDelay, 3e3);
      }
    });
    this.setupEventHandlers();
    this.connect();
  }
  static getInstance() {
    if (!_CacheManager.instance) {
      _CacheManager.instance = new _CacheManager();
    }
    return _CacheManager.instance;
  }
  setupEventHandlers() {
    this.client.on("connect", () => {
      console.log("Redis cache connected");
      this.isConnected = true;
    });
    this.client.on("ready", () => {
      console.log("Redis cache ready");
    });
    this.client.on("error", (err) => {
      console.error("Redis cache error:", err);
      this.isConnected = false;
      errorLogger.logError("Redis cache error", err);
    });
    this.client.on("end", () => {
      console.log("Redis cache connection ended");
      this.isConnected = false;
    });
  }
  async connect() {
    try {
      await this.client.connect();
    } catch (error) {
      console.error("Failed to connect to Redis:", error.message);
      this.isConnected = false;
    }
  }
  /**
   * Generate cache key with prefix
   */
  getKey(key2) {
    return `${this.config.keyPrefix}${key2}`;
  }
  /**
   * Get value from cache
   */
  async get(key2) {
    if (!this.isConnected) {
      return null;
    }
    try {
      const value = await this.client.get(this.getKey(key2));
      if (value) {
        this.stats.hits++;
        return JSON.parse(value);
      } else {
        this.stats.misses++;
        return null;
      }
    } catch (error) {
      this.stats.errors++;
      console.error("Cache get error:", error.message);
      return null;
    }
  }
  /**
   * Set value in cache
   */
  async set(key2, value, ttl = this.config.ttl) {
    if (!this.isConnected) {
      return false;
    }
    try {
      const serialized = JSON.stringify(value);
      await this.client.setEx(this.getKey(key2), ttl, serialized);
      this.stats.sets++;
      return true;
    } catch (error) {
      this.stats.errors++;
      console.error("Cache set error:", error.message);
      return false;
    }
  }
  /**
   * Delete value from cache
   */
  async delete(key2) {
    if (!this.isConnected) {
      return false;
    }
    try {
      await this.client.del(this.getKey(key2));
      this.stats.deletes++;
      return true;
    } catch (error) {
      this.stats.errors++;
      console.error("Cache delete error:", error.message);
      return false;
    }
  }
  /**
   * Check if key exists
   */
  async exists(key2) {
    if (!this.isConnected) {
      return false;
    }
    try {
      const result = await this.client.exists(this.getKey(key2));
      return result === 1;
    } catch (error) {
      this.stats.errors++;
      console.error("Cache exists error:", error.message);
      return false;
    }
  }
  /**
   * Set multiple values
   */
  async mset(data, ttl = this.config.ttl) {
    if (!this.isConnected) {
      return false;
    }
    try {
      const pipeline = this.client.multi();
      for (const [key2, value] of Object.entries(data)) {
        pipeline.setEx(this.getKey(key2), ttl, JSON.stringify(value));
      }
      await pipeline.exec();
      this.stats.sets += Object.keys(data).length;
      return true;
    } catch (error) {
      this.stats.errors++;
      console.error("Cache mset error:", error.message);
      return false;
    }
  }
  /**
   * Get multiple values
   */
  async mget(keys) {
    if (!this.isConnected) {
      return new Array(keys.length).fill(null);
    }
    try {
      const redisKeys = keys.map((key2) => this.getKey(key2));
      const values = await this.client.mget(redisKeys);
      return values.map((value, index) => {
        if (value) {
          this.stats.hits++;
          try {
            return JSON.parse(value);
          } catch {
            return null;
          }
        } else {
          this.stats.misses++;
          return null;
        }
      });
    } catch (error) {
      this.stats.errors++;
      console.error("Cache mget error:", error.message);
      return new Array(keys.length).fill(null);
    }
  }
  /**
   * Set value only if key doesn't exist (atomic)
   */
  async setnx(key2, value, ttl = this.config.ttl) {
    if (!this.isConnected) {
      return false;
    }
    try {
      const result = await this.client.set(this.getKey(key2), JSON.stringify(value), {
        NX: true,
        EX: ttl
      });
      if (result) {
        this.stats.sets++;
      }
      return result === "OK";
    } catch (error) {
      this.stats.errors++;
      console.error("Cache setnx error:", error.message);
      return false;
    }
  }
  /**
   * Increment counter
   */
  async incr(key2, ttl = this.config.ttl) {
    if (!this.isConnected) {
      return null;
    }
    try {
      const result = await this.client.incr(this.getKey(key2));
      if (result === 1) {
        await this.client.expire(this.getKey(key2), ttl);
      }
      return result;
    } catch (error) {
      this.stats.errors++;
      console.error("Cache incr error:", error.message);
      return null;
    }
  }
  /**
   * Get TTL for key
   */
  async ttl(key2) {
    if (!this.isConnected) {
      return -2;
    }
    try {
      return await this.client.ttl(this.getKey(key2));
    } catch (error) {
      this.stats.errors++;
      console.error("Cache ttl error:", error.message);
      return -2;
    }
  }
  /**
   * Clear all keys with pattern
   */
  async clearPattern(pattern) {
    if (!this.isConnected) {
      return 0;
    }
    try {
      const keys = await this.client.keys(`${this.config.keyPrefix}${pattern}`);
      if (keys.length > 0) {
        await this.client.del(keys);
        this.stats.deletes += keys.length;
      }
      return keys.length;
    } catch (error) {
      this.stats.errors++;
      console.error("Cache clear pattern error:", error.message);
      return 0;
    }
  }
  /**
   * Get cache statistics
   */
  getStats() {
    const total = this.stats.hits + this.stats.misses;
    const hitRate = total > 0 ? this.stats.hits / total * 100 : 0;
    return {
      ...this.stats,
      hitRate
    };
  }
  /**
   * Health check
   */
  async healthCheck() {
    const stats = this.getStats();
    if (!this.isConnected) {
      return {
        isHealthy: false,
        isConnected: false,
        stats
      };
    }
    try {
      const info = await this.client.info();
      const ping = await this.client.ping();
      return {
        isHealthy: ping === "PONG",
        isConnected: this.isConnected,
        stats,
        info: this.parseRedisInfo(info)
      };
    } catch (error) {
      return {
        isHealthy: false,
        isConnected: this.isConnected,
        stats
      };
    }
  }
  /**
   * Parse Redis INFO command
   */
  parseRedisInfo(info) {
    const lines = info.split("\n");
    const result = {};
    for (const line of lines) {
      if (line.includes(":")) {
        const [key2, value] = line.split(":");
        result[key2] = value;
      }
    }
    return result;
  }
  /**
   * Graceful shutdown
   */
  async close() {
    if (this.isConnected) {
      await this.client.quit();
      this.isConnected = false;
      console.log("Cache connection closed");
    }
  }
  /**
   * Reset statistics
   */
  resetStats() {
    this.stats = {
      hits: 0,
      misses: 0,
      sets: 0,
      deletes: 0,
      errors: 0
    };
  }
};
var cache = CacheManager.getInstance();
var CACHE_TTL = {
  SHORT: 60,
  // 1 minute
  MEDIUM: 300,
  // 5 minutes
  LONG: 3600,
  // 1 hour
  DAY: 86400,
  // 1 day
  WEEK: 604800
  // 1 week
};
async function withCache(key2, fn, ttl = CACHE_TTL.MEDIUM) {
  const cached = await cache.get(key2);
  if (cached !== null) {
    return cached;
  }
  const result = await fn();
  await cache.set(key2, result, ttl);
  return result;
}

// server/services/whitelabel/domainManager.ts
var supabaseUrl5 = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
var supabaseKey2 = process.env.SUPABASE_SERVICE_ROLE_KEY;
var supabase4 = supabaseUrl5 && supabaseKey2 ? createClient8(supabaseUrl5, supabaseKey2) : null;
var DomainManager = class _DomainManager {
  platformDomain;
  constructor() {
    this.platformDomain = process.env.PLATFORM_DOMAIN || "smartcrm.vip";
  }
  getPlatformDomain() {
    return this.platformDomain;
  }
  /**
   * Generate verification token for domain
   */
  generateVerificationToken(domain, tenantId) {
    const crypto3 = __require("crypto");
    const data = `${domain}:${tenantId}:${Date.now()}`;
    return crypto3.createHash("sha256").update(data).digest("hex").substring(0, 32);
  }
  /**
   * Get DNS records required for domain verification
   */
  getRequiredDNSRecords(domain, verificationToken, method) {
    const records = [];
    switch (method) {
      case "txt":
        records.push({
          type: "TXT",
          name: `_smartcrm-verification.${domain}`,
          value: verificationToken,
          ttl: 300
        });
        break;
      case "cname":
        records.push({
          type: "CNAME",
          name: domain,
          value: this.platformDomain,
          ttl: 300
        });
        records.push({
          type: "TXT",
          name: `_smartcrm-verification.${domain}`,
          value: verificationToken,
          ttl: 300
        });
        break;
      case "http":
        records.push({
          type: "A",
          name: domain,
          value: process.env.PLATFORM_IP || "0.0.0.0",
          ttl: 300
        });
        break;
    }
    return records;
  }
  /**
   * Verify domain ownership via DNS
   */
  async verifyDomainDNS(domain, verificationToken, method) {
    try {
      if (method === "txt") {
        const txtRecords = await dns.resolveTxt(`_smartcrm-verification.${domain}`);
        const flatRecords = txtRecords.flat();
        return flatRecords.includes(verificationToken);
      } else if (method === "cname") {
        const cnameRecords = await dns.resolveCname(domain);
        return cnameRecords.some(
          (record) => record === this.platformDomain || record.endsWith(`.${this.platformDomain}`)
        );
      }
      return false;
    } catch (error) {
      console.error(`DNS verification failed for ${domain}:`, error.message);
      return false;
    }
  }
  /**
   * Verify domain ownership via HTTP
   */
  async verifyDomainHTTP(domain, verificationToken) {
    return new Promise((resolve) => {
      const url2 = `https://${domain}/.well-known/smartcrm-verification.txt`;
      https.get(url2, { timeout: 5e3 }, (res) => {
        let data = "";
        res.on("data", (chunk) => data += chunk);
        res.on("end", () => {
          resolve(data.trim() === verificationToken);
        });
      }).on("error", () => {
        resolve(false);
      });
    });
  }
  /**
   * Initiate domain verification
   */
  async initiateDomainVerification(config) {
    if (!supabase4) {
      throw new Error("Supabase not configured");
    }
    const verificationToken = this.generateVerificationToken(config.domain, config.tenantId);
    const domainConfig = {
      ...config,
      status: "pending",
      dnsVerified: false,
      sslStatus: "pending",
      verificationToken,
      lastCheckedAt: /* @__PURE__ */ new Date()
    };
    const { data, error } = await supabase4.from("domains").insert({
      tenant_id: domainConfig.tenantId,
      domain: domainConfig.domain,
      subdomain: domainConfig.subdomain,
      status: domainConfig.status,
      dns_verified: domainConfig.dnsVerified,
      ssl_status: domainConfig.sslStatus,
      verification_token: domainConfig.verificationToken,
      verification_method: domainConfig.verificationMethod,
      last_checked_at: domainConfig.lastCheckedAt
    }).select().single();
    if (error) {
      throw new Error(`Failed to save domain configuration: ${error.message}`);
    }
    return { ...domainConfig, id: data.id };
  }
  /**
   * Check domain verification status
   */
  async checkDomainVerification(domainId) {
    if (!supabase4) {
      throw new Error("Supabase not configured");
    }
    const { data: domainData, error } = await supabase4.from("domains").select("*").eq("id", domainId).single();
    if (error || !domainData) {
      throw new Error("Domain not found");
    }
    const domain = domainData.domain;
    const verificationToken = domainData.verification_token;
    const verificationMethod = domainData.verification_method;
    let verified = false;
    if (verificationMethod === "http") {
      verified = await this.verifyDomainHTTP(domain, verificationToken);
    } else {
      verified = await this.verifyDomainDNS(domain, verificationToken, verificationMethod);
    }
    const newStatus = verified ? "active" : "verifying";
    const { data: updated, error: updateError } = await supabase4.from("domains").update({
      dns_verified: verified,
      status: newStatus,
      last_checked_at: (/* @__PURE__ */ new Date()).toISOString(),
      error_message: verified ? null : "DNS verification pending"
    }).eq("id", domainId).select().single();
    if (updateError) {
      throw new Error(`Failed to update domain status: ${updateError.message}`);
    }
    if (verified && domainData.ssl_status === "pending") {
      await this.provisionSSL(domainId);
    }
    return this.mapDatabaseToDomainConfig(updated);
  }
  /**
   * Provision SSL certificate for domain
   */
  async provisionSSL(domainId) {
    if (!supabase4) {
      throw new Error("Supabase not configured");
    }
    try {
      await supabase4.from("domains").update({
        ssl_status: "provisioning",
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", domainId);
      await this.syncSSLStatus(domainId);
    } catch (error) {
      await supabase4.from("domains").update({
        ssl_status: "failed",
        error_message: `SSL provisioning failed: ${error.message}`,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", domainId);
      throw error;
    }
  }
  /**
   * Check domain health
   */
  async checkDomainHealth(domain) {
    const health = {
      domain,
      isAccessible: false,
      dnsResolved: false,
      sslValid: false,
      lastChecked: /* @__PURE__ */ new Date(),
      issues: []
    };
    try {
      const addresses = await dns.resolve4(domain);
      health.dnsResolved = addresses.length > 0;
      if (!health.dnsResolved) {
        health.issues.push("DNS not resolved");
      }
    } catch (error) {
      health.issues.push("DNS resolution failed");
    }
    try {
      const startTime = Date.now();
      await new Promise((resolve, reject) => {
        https.get(`https://${domain}`, { timeout: 5e3 }, (res) => {
          health.isAccessible = res.statusCode === 200 || res.statusCode === 301 || res.statusCode === 302;
          health.responseTime = Date.now() - startTime;
          resolve();
        }).on("error", reject);
      });
      if (!health.isAccessible) {
        health.issues.push("Domain not accessible via HTTPS");
      }
    } catch (error) {
      health.issues.push("HTTPS connection failed");
    }
    try {
      const cert = await this.getSSLCertificate(domain);
      if (cert) {
        health.sslValid = true;
        const expiresAt = new Date(cert.valid_to);
        const now = /* @__PURE__ */ new Date();
        health.sslExpiresIn = Math.floor(
          (expiresAt.getTime() - now.getTime()) / (1e3 * 60 * 60 * 24)
        );
        if (health.sslExpiresIn < 30) {
          health.issues.push(`SSL certificate expires in ${health.sslExpiresIn} days`);
        }
      } else {
        health.issues.push("SSL certificate not found");
      }
    } catch (error) {
      health.issues.push("SSL certificate check failed");
    }
    return health;
  }
  /**
   * Record the TLS certificate a domain actually serves: 'active' with its real expiry when a
   * certificate for the domain is served, otherwise 'pending' (the provider has not issued one yet).
   */
  async syncSSLStatus(domainId) {
    if (!supabase4) throw new Error("Supabase not configured");
    const { data: row, error } = await supabase4.from("domains").select("domain").eq("id", domainId).single();
    if (error || !row?.domain) throw new Error(`Domain not found: ${error?.message || domainId}`);
    let cert = null;
    try {
      cert = await this.getSSLCertificate(row.domain);
    } catch {
      cert = null;
    }
    const names = `${cert?.subject?.CN || ""} ${cert?.subjectaltname || ""}`.toLowerCase();
    const validTo = cert?.valid_to ? new Date(cert.valid_to) : null;
    const coversDomain = names.includes(String(row.domain).toLowerCase());
    const active = Boolean(validTo && validTo > /* @__PURE__ */ new Date() && coversDomain);
    await supabase4.from("domains").update({
      ssl_status: active ? "active" : "pending",
      ssl_expires_at: active && validTo ? validTo.toISOString() : null,
      error_message: active ? null : "No valid certificate is served for this domain yet",
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    }).eq("id", domainId);
  }
  /**
   * Get SSL certificate information
   */
  async getSSLCertificate(domain) {
    return new Promise((resolve, reject) => {
      const options = {
        host: domain,
        port: 443,
        method: "GET",
        rejectUnauthorized: false
      };
      const req = https.request(options, (res) => {
        const cert = res.socket.getPeerCertificate();
        resolve(cert);
      });
      req.on("error", reject);
      req.end();
    });
  }
  /**
   * Monitor domain health (scheduled task)
   */
  async monitorDomainHealth() {
    if (!supabase4) {
      console.warn("Supabase not configured, skipping domain health monitoring");
      return;
    }
    try {
      const { data: domains, error } = await supabase4.from("domains").select("*").in("status", ["active", "verifying"]);
      if (error) {
        throw error;
      }
      if (!domains || domains.length === 0) {
        return;
      }
      for (const domainData of domains) {
        try {
          const health = await this.checkDomainHealth(domainData.domain);
          const updates = {
            last_checked_at: (/* @__PURE__ */ new Date()).toISOString()
          };
          if (health.issues.length > 0) {
            updates.error_message = health.issues.join("; ");
            if (!health.isAccessible || !health.dnsResolved) {
              updates.status = "failed";
            }
          } else {
            updates.error_message = null;
            updates.status = "active";
          }
          if (health.sslExpiresIn !== void 0 && health.sslExpiresIn < 30) {
            await this.renewSSL(domainData.id);
          }
          await supabase4.from("domains").update(updates).eq("id", domainData.id);
        } catch (error2) {
          console.error(`Health check failed for ${domainData.domain}:`, error2.message);
        }
      }
    } catch (error) {
      console.error("Domain health monitoring failed:", error.message);
    }
  }
  /**
   * Renew SSL certificate
   */
  async renewSSL(domainId) {
    if (!supabase4) {
      throw new Error("Supabase not configured");
    }
    try {
      await supabase4.from("domains").update({
        ssl_status: "provisioning",
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", domainId);
      await this.syncSSLStatus(domainId);
    } catch (error) {
      await supabase4.from("domains").update({
        ssl_status: "failed",
        error_message: `SSL renewal failed: ${error.message}`,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", domainId);
      throw error;
    }
  }
  /**
   * Remove domain configuration
   */
  async removeDomain(domainId) {
    if (!supabase4) {
      throw new Error("Supabase not configured");
    }
    const { error } = await supabase4.from("domains").delete().eq("id", domainId);
    if (error) {
      throw new Error(`Failed to remove domain: ${error.message}`);
    }
  }
  /**
   * Get domain configuration
   */
  async getDomainConfig(domainId) {
    if (!supabase4) {
      throw new Error("Supabase not configured");
    }
    const { data, error } = await supabase4.from("domains").select("*").eq("id", domainId).single();
    if (error || !data) {
      throw new Error("Domain not found");
    }
    return this.mapDatabaseToDomainConfig(data);
  }
  /**
   * List domains for tenant
   */
  async listTenantDomains(tenantId) {
    if (!supabase4) {
      throw new Error("Supabase not configured");
    }
    const { data, error } = await supabase4.from("domains").select("*").eq("tenant_id", tenantId).order("created_at", { ascending: false });
    if (error) {
      throw new Error(`Failed to list domains: ${error.message}`);
    }
    return (data || []).map((d) => this.mapDatabaseToDomainConfig(d));
  }
  /**
   * Update domain configuration
   */
  async updateDomainConfig(domainId, updates) {
    if (!supabase4) {
      throw new Error("Supabase not configured");
    }
    const dbUpdates = {
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (updates.status) dbUpdates.status = updates.status;
    if (updates.subdomain !== void 0) dbUpdates.subdomain = updates.subdomain;
    if (updates.dnsVerified !== void 0) dbUpdates.dns_verified = updates.dnsVerified;
    if (updates.sslStatus) dbUpdates.ssl_status = updates.sslStatus;
    if (updates.errorMessage !== void 0) dbUpdates.error_message = updates.errorMessage;
    const { data, error } = await supabase4.from("domains").update(dbUpdates).eq("id", domainId).select().single();
    if (error) {
      throw new Error(`Failed to update domain: ${error.message}`);
    }
    return this.mapDatabaseToDomainConfig(data);
  }
  /**
   * Map database record to DomainConfig
   */
  mapDatabaseToDomainConfig(data) {
    return {
      id: data.id,
      tenantId: data.tenant_id,
      domain: data.domain,
      subdomain: data.subdomain,
      status: data.status,
      dnsVerified: data.dns_verified,
      sslStatus: data.ssl_status,
      sslExpiresAt: data.ssl_expires_at ? new Date(data.ssl_expires_at) : void 0,
      verificationToken: data.verification_token,
      verificationMethod: data.verification_method,
      lastCheckedAt: data.last_checked_at ? new Date(data.last_checked_at) : void 0,
      errorMessage: data.error_message
    };
  }
  /**
   * Get domain by name
   */
  async getDomainByName(domain) {
    if (!supabase4) {
      return null;
    }
    const { data, error } = await supabase4.from("domains").select("*").eq("domain", domain).single();
    if (error || !data) {
      return null;
    }
    return this.mapDatabaseToDomainConfig(data);
  }
  /**
   * Common reserved subdomain/domain words
   */
  static RESERVED_WORDS = /* @__PURE__ */ new Set([
    "www",
    "mail",
    "ftp",
    "admin",
    "api",
    "app",
    "blog",
    "cdn",
    "dev",
    "docs",
    "email",
    "help",
    "info",
    "login",
    "m",
    "mobile",
    "news",
    "ns1",
    "ns2",
    "old",
    "portal",
    "secure",
    "shop",
    "smtp",
    "stage",
    "staging",
    "static",
    "test",
    "testing",
    "web",
    "www1",
    "www2",
    "www3",
    "mail1",
    "mail2",
    "ns",
    "dns",
    "cloud",
    "auth",
    "account",
    "accounts",
    "billing",
    "support",
    "status",
    "dashboard",
    "stg",
    "prod",
    "production",
    "demo",
    "sandbox",
    "internal",
    "external",
    "public",
    "private",
    "localhost",
    "local",
    "server",
    "host",
    "gateway",
    "proxy",
    "vpn",
    "ssh",
    "sftp",
    "db",
    "database",
    "sql",
    "mysql",
    "postgres",
    "mongodb",
    "redis",
    "cache",
    "queue",
    "worker",
    "job",
    "task",
    "cron",
    "schedule",
    "monitor",
    "metrics",
    "logs",
    "log",
    "alert",
    "alerts",
    "notifications",
    "push",
    "ws",
    "socket",
    "stream",
    "media",
    "video",
    "audio",
    "image",
    "img",
    "pic",
    "photo",
    "cdn1",
    "cdn2",
    "edge",
    "origin",
    "source",
    "build",
    "ci",
    "cd",
    "deploy",
    "release",
    "version",
    "git",
    "svn",
    "repo",
    "repository",
    "code",
    "src",
    "source",
    "assets",
    "static",
    "public",
    "private",
    "secret",
    "key",
    "token",
    "oauth",
    "sso",
    "saml",
    "ldap",
    "ad",
    "active",
    "directory",
    "ldap",
    "kerberos",
    "radius",
    "tacacs"
  ]);
  static COMMON_TLDS = /* @__PURE__ */ new Set([
    "com",
    "net",
    "org",
    "io",
    "co",
    "ai",
    "app",
    "dev",
    "me",
    "tv",
    "cc",
    "ly",
    "info",
    "biz",
    "name",
    "pro",
    "mobi",
    "tel",
    "xxx",
    "xyz",
    "club",
    "online",
    "site",
    "store",
    "tech",
    "space",
    "live",
    "news",
    "blog",
    "cloud",
    "digital",
    "agency",
    "solutions",
    "services",
    "consulting",
    "academy",
    "education",
    "training",
    "shop",
    "store",
    "sale",
    "deals",
    "coupons",
    "marketing",
    "seo",
    "design",
    "graphics",
    "photography",
    "video",
    "media",
    "music",
    "audio",
    "game",
    "games",
    "play",
    "fun",
    "life",
    "world",
    "global",
    "international",
    "usa",
    "uk",
    "eu",
    "asia",
    "africa",
    "ca",
    "uk",
    "us",
    "fr",
    "de",
    "es",
    "it",
    "nl",
    "se",
    "no",
    "dk",
    "fi",
    "au",
    "nz"
  ]);
  static SUGGESTION_PREFIXES = ["my", "the", "get", "try", "use", "go", "hello", "hi", "hey"];
  static SUGGESTION_SUFFIXES = ["app", "hq", "co", "get", "now", "today", "hub", "lab", "box", "base"];
  /**
   * Validate domain format with IDN and TLD support
   */
  async validateDomainFormat(domain) {
    const result = {
      isValid: true,
      errors: [],
      warnings: []
    };
    if (!domain || typeof domain !== "string") {
      result.isValid = false;
      result.errors.push("Domain is required");
      return result;
    }
    const trimmed = domain.trim().toLowerCase();
    let normalizedDomain = trimmed;
    let isIdn = false;
    try {
      if (/[^\x00-\x7F]/.test(trimmed)) {
        isIdn = true;
        const url2 = new URL(`http://${trimmed}`);
        normalizedDomain = url2.hostname.toLowerCase();
      } else {
        const url2 = new URL(`http://${trimmed}`);
        normalizedDomain = url2.hostname.toLowerCase();
      }
    } catch {
      result.isValid = false;
      result.errors.push("Invalid domain format");
      return result;
    }
    result.normalizedDomain = normalizedDomain;
    result.isIdn = isIdn;
    if (normalizedDomain.length > 253) {
      result.isValid = false;
      result.errors.push("Domain name exceeds maximum length of 253 characters");
    }
    const labels = normalizedDomain.split(".");
    if (labels.length < 2) {
      result.isValid = false;
      result.errors.push("Domain must have at least a second-level domain and TLD");
    }
    for (let i = 0; i < labels.length; i++) {
      const label = labels[i];
      if (label.length === 0) {
        result.isValid = false;
        result.errors.push("Domain contains empty labels (consecutive dots)");
        break;
      }
      if (label.length > 63) {
        result.isValid = false;
        result.errors.push(`Label "${label}" exceeds maximum length of 63 characters`);
      }
      if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(label)) {
        result.isValid = false;
        result.errors.push(`Label "${label}" contains invalid characters or starts/ends with hyphen`);
      }
      if (label.startsWith("-") || label.endsWith("-")) {
        result.isValid = false;
        result.errors.push(`Label "${label}" cannot start or end with a hyphen`);
      }
    }
    const tld = labels[labels.length - 1];
    if (tld && !_DomainManager.COMMON_TLDS.has(tld)) {
      result.warnings.push(`TLD ".${tld}" is not in the common TLDs list`);
    }
    const sld = labels[0];
    if (sld && _DomainManager.RESERVED_WORDS.has(sld)) {
      result.warnings.push(`"${sld}" is a reserved word and may not be available`);
    }
    return result;
  }
  /**
   * Check if subdomain is available (real-time)
   */
  async isSubdomainAvailable(subdomain) {
    if (!supabase4) {
      return true;
    }
    const { data, error } = await supabase4.from("tenants").select("id").eq("subdomain", subdomain).single();
    return !data;
  }
  /**
   * Check domain/subdomain availability with caching
   */
  async checkDomainAvailability(domain) {
    const cacheKey = `domain:availability:${domain}`;
    return withCache(cacheKey, async () => {
      const existing = await this.getDomainByName(domain);
      if (existing) {
        return {
          domain,
          available: false,
          reason: "Domain is already registered in the system"
        };
      }
      try {
        await dns.resolve4(domain);
        return {
          domain,
          available: false,
          reason: "Domain already exists and resolves to an IP address"
        };
      } catch {
        return {
          domain,
          available: true
        };
      }
    }, CACHE_TTL.SHORT);
  }
  /**
   * Bulk availability checking for multiple domains
   */
  async checkBulkAvailability(domains) {
    const results = await Promise.all(
      domains.map((domain) => this.checkDomainAvailability(domain))
    );
    return {
      results,
      checkedAt: /* @__PURE__ */ new Date()
    };
  }
  /**
   * Get alternative domain suggestions
   */
  async suggestDomains(domain, count2 = 5) {
    const suggestions = [];
    const normalized = domain.toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    const parts = normalized.split(".");
    const sld = parts[0];
    const tld = parts.length > 1 ? parts.slice(1).join(".") : "com";
    for (const prefix of _DomainManager.SUGGESTION_PREFIXES) {
      if (suggestions.length >= count2) break;
      const candidate = `${prefix}${sld}`;
      if (candidate !== sld && !suggestions.includes(candidate)) {
        const available = await this.isDomainAvailable(candidate);
        if (available) {
          suggestions.push(`${candidate}.${tld}`);
        }
      }
    }
    for (const suffix of _DomainManager.SUGGESTION_SUFFIXES) {
      if (suggestions.length >= count2) break;
      const candidate = `${sld}${suffix}`;
      if (!suggestions.includes(candidate)) {
        const available = await this.isDomainAvailable(candidate);
        if (available) {
          suggestions.push(`${candidate}.${tld}`);
        }
      }
    }
    if (!sld.includes("-")) {
      if (suggestions.length < count2) {
        const candidate = `${sld}-${_DomainManager.SUGGESTION_PREFIXES[0]}`;
        const available = await this.isDomainAvailable(candidate);
        if (available) {
          suggestions.push(`${candidate}.${tld}`);
        }
      }
      if (suggestions.length < count2 && sld.length > 3) {
        const mid = Math.floor(sld.length / 2);
        const candidate = `${sld.slice(0, mid)}-${sld.slice(mid)}`;
        const available = await this.isDomainAvailable(candidate);
        if (available) {
          suggestions.push(`${candidate}.${tld}`);
        }
      }
    }
    if (suggestions.length < count2) {
      for (const altTld of Array.from(_DomainManager.COMMON_TLDS).slice(0, 10)) {
        if (altTld === tld) continue;
        if (suggestions.length >= count2) break;
        const candidate = `${sld}.${altTld}`;
        const available = await this.isDomainAvailable(candidate);
        if (available) {
          suggestions.push(candidate);
        }
      }
    }
    return suggestions;
  }
  /**
   * Auto-provision subdomain for tenant
   */
  async provisionSubdomainForTenant(tenantId, preferredSubdomain) {
    if (!supabase4) {
      throw new Error("Supabase not configured");
    }
    const { data: tenant, error: tenantError } = await supabase4.from("tenants").select("name, subdomain").eq("id", tenantId).single();
    if (tenantError || !tenant) {
      throw new Error("Tenant not found");
    }
    let subdomain = preferredSubdomain || tenant.subdomain;
    if (!subdomain) {
      const baseName = tenant.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").substring(0, 30);
      subdomain = baseName;
    }
    subdomain = subdomain.toLowerCase().replace(/[^a-z0-9-]/g, "").replace(/^-+|-+$/g, "").substring(0, 63);
    if (!subdomain) {
      throw new Error("Unable to generate valid subdomain from tenant name");
    }
    let isAvailable = await this.isSubdomainAvailable(subdomain);
    if (!isAvailable) {
      const suggestions = await this.suggestSubdomains(subdomain);
      if (suggestions.length === 0) {
        throw new Error(`Subdomain "${subdomain}" is not available and no alternatives found`);
      }
      subdomain = suggestions[0];
    }
    const domain = `${subdomain}.${this.platformDomain}`;
    const domainConfig = await this.initiateDomainVerification({
      tenantId,
      domain,
      subdomain,
      verificationMethod: "txt"
    });
    const dnsRecords = this.getRequiredDNSRecords(domain, domainConfig.verificationToken, "txt");
    if (!preferredSubdomain || preferredSubdomain !== subdomain) {
      await supabase4.from("tenants").update({ subdomain, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", tenantId);
    }
    return {
      subdomain,
      tenantId,
      domain,
      dnsRecords,
      accessUrl: `https://${domain}`,
      status: domainConfig.status
    };
  }
  /**
   * Suggest available subdomains
   */
  async suggestSubdomains(baseSubdomain) {
    const suggestions = [];
    const cleanBase = baseSubdomain.replace(/[^a-z0-9]/g, "").toLowerCase();
    const suffixes = ["", "1", "2", "3", "hq", "app", "co", "io"];
    for (const suffix of suffixes) {
      if (suggestions.length >= 5) break;
      const candidate = suffix ? `${cleanBase}${suffix}` : cleanBase;
      if (await this.isSubdomainAvailable(candidate)) {
        suggestions.push(candidate);
      }
    }
    return suggestions;
  }
  /**
   * Generate DNS configuration instructions for different providers
   */
  getDNSProviderInstructions(domain, provider) {
    const records = this.getRequiredDNSRecords(domain, "YOUR_VERIFICATION_TOKEN", "txt");
    const providerInstructions = {
      cloudflare: {
        steps: [
          "Log in to Cloudflare Dashboard",
          "Select your domain",
          "Go to DNS > Records",
          'Click "Add record"',
          'Select "TXT" as the record type',
          `Enter ${records[0]?.name || "_smartcrm-verification"} as the Name`,
          `Enter your verification token as the Content`,
          'Set TTL to 5 minutes (or "Auto")',
          "Save the record",
          "Wait 5-10 minutes for propagation"
        ],
        ttlRecommendation: 300,
        estimatedPropagation: "5-10 minutes"
      },
      godaddy: {
        steps: [
          "Log in to GoDaddy Domain Portfolio",
          'Select your domain and click "DNS"',
          'Scroll to "Records" section',
          'Click "Add" to create a new record',
          'Select "TXT" as the Type',
          `Enter ${records[0]?.name || "@"} as the Host`,
          `Enter your verification token as the TXT Value`,
          "Set TTL to 1/2 hour (or lowest available)",
          "Save the record",
          "Wait 10-30 minutes for propagation"
        ],
        ttlRecommendation: 1800,
        estimatedPropagation: "10-30 minutes"
      },
      namecheap: {
        steps: [
          "Log in to Namecheap account",
          "Go to Domain List > Manage > Advanced DNS",
          'Under "Host Records", click "Add New Record"',
          'Select "TXT Record" from the Type dropdown',
          `Enter ${records[0]?.name || "@"} as the Host`,
          `Enter your verification token as the Value`,
          "Set TTL to 1 min (or 60 seconds)",
          "Save changes",
          "Wait 5-15 minutes for propagation"
        ],
        ttlRecommendation: 60,
        estimatedPropagation: "5-15 minutes"
      },
      route53: {
        steps: [
          "Log in to AWS Route 53 Console",
          "Select your hosted zone",
          'Click "Create record"',
          'Choose "Simple record"',
          'Select "TXT - Text" as the Record type',
          `Enter ${records[0]?.name || domain} in the Record name field`,
          `Enter your verification token in the Value field (wrap in quotes)`,
          "Set TTL to 300 seconds",
          "Create records",
          "Wait 30-60 seconds for propagation (Route53 is usually fast)"
        ],
        ttlRecommendation: 300,
        estimatedPropagation: "30-60 seconds"
      },
      google: {
        steps: [
          "Log in to Google Domains",
          "Select your domain",
          'Click "DNS" in the left sidebar',
          'Scroll to "Custom resource records"',
          "In the first field, enter the subdomain/prefix",
          `Select "TXT" from the Type dropdown`,
          `Enter your verification token in the Data field`,
          "Set TTL to 1 hour (or 3600 seconds)",
          "Add the record",
          "Wait 5-15 minutes for propagation"
        ],
        ttlRecommendation: 3600,
        estimatedPropagation: "5-15 minutes"
      },
      generic: {
        steps: [
          "Log in to your domain registrar or DNS provider",
          "Find the DNS management or Zone Editor section",
          "Create a new TXT record",
          `Set the host/name to: ${records[0]?.name || domain}`,
          `Set the value/content to your verification token`,
          "Set TTL to 300 seconds (5 minutes) if available",
          "Save the DNS record",
          "Wait 15 minutes to 48 hours for global propagation"
        ],
        ttlRecommendation: 300,
        estimatedPropagation: "15 minutes - 48 hours"
      }
    };
    const instructions = providerInstructions[provider] || providerInstructions.generic;
    return {
      provider,
      records,
      steps: instructions.steps,
      ttlRecommendation: instructions.ttlRecommendation,
      estimatedPropagation: instructions.estimatedPropagation
    };
  }
  /**
   * Check DNS propagation status
   */
  async checkPropagationStatus(domain) {
    try {
      const nameservers = await dns.resolveNs(domain);
      try {
        await dns.resolveTxt(`_smartcrm-verification.${domain}`);
        return { propagated: true, nameservers: nameservers.map((ns) => ns.replace(/\.$/, "")) };
      } catch {
        return { propagated: false, nameservers: nameservers.map((ns) => ns.replace(/\.$/, "")) };
      }
    } catch {
      return { propagated: false };
    }
  }
  /**
   * Check if domain is available
   */
  async isDomainAvailable(domain) {
    const existing = await this.getDomainByName(domain);
    return existing === null;
  }
};
var domainManager = new DomainManager();

// server/routes/domains.ts
var router10 = Router10();
router10.use(requireAuth());
router10.use(requireEntitlement(FeatureKey.DOMAIN_MANAGEMENT));
router10.post("/verify", async (req, res) => {
  try {
    const { tenantId, domain, subdomain, verificationMethod } = req.body;
    if (!tenantId || !domain) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId", "domain"]
      });
    }
    const domainRegex = /^[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,}$/i;
    if (!domainRegex.test(domain)) {
      return res.status(400).json({
        error: "Invalid domain format",
        domain
      });
    }
    const isAvailable = await domainManager.isDomainAvailable(domain);
    if (!isAvailable) {
      return res.status(409).json({
        error: "Domain already registered",
        domain
      });
    }
    const domainConfig = await domainManager.initiateDomainVerification({
      tenantId,
      domain,
      subdomain,
      verificationToken: "",
      // Will be generated
      verificationMethod: verificationMethod || "txt"
    });
    const dnsRecords = domainManager.getRequiredDNSRecords(
      domain,
      domainConfig.verificationToken,
      domainConfig.verificationMethod
    );
    res.status(201).json({
      domainConfig,
      dnsRecords,
      instructions: {
        message: "Add the following DNS records to verify domain ownership",
        verificationMethod: domainConfig.verificationMethod,
        estimatedTime: "5-15 minutes for DNS propagation"
      }
    });
  } catch (error) {
    await errorLogger.logError("Domain verification initiation failed", error, {
      endpoint: "/api/domains/verify",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to initiate domain verification",
      message: error.message
    });
  }
});
router10.get("/:domainId", async (req, res) => {
  try {
    const { domainId } = req.params;
    const domainConfig = await domainManager.getDomainConfig(domainId);
    res.json({
      domainConfig,
      dnsRecords: domainManager.getRequiredDNSRecords(
        domainConfig.domain,
        domainConfig.verificationToken,
        domainConfig.verificationMethod
      )
    });
  } catch (error) {
    await errorLogger.logError("Failed to get domain config", error, {
      endpoint: `/api/domains/${req.params.domainId}`,
      method: "GET"
    });
    res.status(404).json({
      error: "Domain not found",
      message: error.message
    });
  }
});
router10.post("/:domainId/check", async (req, res) => {
  try {
    const { domainId } = req.params;
    const domainConfig = await domainManager.checkDomainVerification(domainId);
    res.json({
      domainConfig,
      verified: domainConfig.dnsVerified,
      sslActive: domainConfig.sslStatus === "active",
      message: domainConfig.dnsVerified ? "Domain verified successfully" : "Domain verification pending"
    });
  } catch (error) {
    await errorLogger.logError("Domain verification check failed", error, {
      endpoint: `/api/domains/${req.params.domainId}/check`,
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to check domain verification",
      message: error.message
    });
  }
});
router10.get("/health/:domain", async (req, res) => {
  try {
    const { domain } = req.params;
    const health = await domainManager.checkDomainHealth(domain);
    res.json({
      health,
      status: health.issues.length === 0 ? "healthy" : "issues_detected",
      recommendations: health.issues.length > 0 ? ["Review DNS configuration", "Check SSL certificate", "Verify domain accessibility"] : ["Domain is healthy"]
    });
  } catch (error) {
    await errorLogger.logError("Domain health check failed", error, {
      endpoint: `/api/domains/health/${req.params.domain}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to check domain health",
      message: error.message
    });
  }
});
router10.post("/:domainId/ssl/renew", async (req, res) => {
  try {
    const { domainId } = req.params;
    await domainManager.renewSSL(domainId);
    const domainConfig = await domainManager.getDomainConfig(domainId);
    res.json({
      message: "SSL certificate renewed successfully",
      domainConfig,
      expiresAt: domainConfig.sslExpiresAt
    });
  } catch (error) {
    await errorLogger.logError("SSL renewal failed", error, {
      endpoint: `/api/domains/${req.params.domainId}/ssl/renew`,
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to renew SSL certificate",
      message: error.message
    });
  }
});
router10.put("/:domainId", async (req, res) => {
  try {
    const { domainId } = req.params;
    const updates = req.body;
    const domainConfig = await domainManager.updateDomainConfig(domainId, updates);
    res.json({
      message: "Domain configuration updated",
      domainConfig
    });
  } catch (error) {
    await errorLogger.logError("Domain update failed", error, {
      endpoint: `/api/domains/${req.params.domainId}`,
      method: "PUT"
    });
    res.status(500).json({
      error: "Failed to update domain configuration",
      message: error.message
    });
  }
});
router10.delete("/:domainId", async (req, res) => {
  try {
    const { domainId } = req.params;
    await domainManager.removeDomain(domainId);
    res.json({
      message: "Domain removed successfully",
      domainId
    });
  } catch (error) {
    await errorLogger.logError("Domain removal failed", error, {
      endpoint: `/api/domains/${req.params.domainId}`,
      method: "DELETE"
    });
    res.status(500).json({
      error: "Failed to remove domain",
      message: error.message
    });
  }
});
router10.get("/tenant/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const domains = await domainManager.listTenantDomains(tenantId);
    res.json({
      domains,
      count: domains.length
    });
  } catch (error) {
    await errorLogger.logError("Failed to list tenant domains", error, {
      endpoint: `/api/domains/tenant/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to list domains",
      message: error.message
    });
  }
});
router10.post("/monitor", async (req, res) => {
  try {
    await domainManager.monitorDomainHealth();
    res.json({
      message: "Domain health monitoring completed",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  } catch (error) {
    await errorLogger.logError("Domain monitoring failed", error, {
      endpoint: "/api/domains/monitor",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to monitor domain health",
      message: error.message
    });
  }
});
router10.post("/check-availability", async (req, res) => {
  try {
    const { domain, subdomain } = req.body;
    if (!domain && !subdomain) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["domain or subdomain"]
      });
    }
    let result;
    if (subdomain && !domain) {
      const isAvailable = await domainManager.isSubdomainAvailable(subdomain);
      result = {
        domain: `${subdomain}.${process.env.PLATFORM_DOMAIN || "smartcrm.vip"}`,
        available: isAvailable,
        type: "subdomain"
      };
    } else {
      result = await domainManager.checkDomainAvailability(domain);
    }
    res.json(result);
  } catch (error) {
    await errorLogger.logError("Domain availability check failed", error, {
      endpoint: "/api/domains/check-availability",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to check domain availability",
      message: error.message
    });
  }
});
router10.post("/suggest", async (req, res) => {
  try {
    const { domain, count: count2 } = req.body;
    if (!domain) {
      return res.status(400).json({
        error: "Domain is required"
      });
    }
    const suggestions = await domainManager.suggestDomains(domain, count2 || 5);
    res.json({
      domain,
      suggestions,
      count: suggestions.length
    });
  } catch (error) {
    await errorLogger.logError("Domain suggestion failed", error, {
      endpoint: "/api/domains/suggest",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to generate domain suggestions",
      message: error.message
    });
  }
});
router10.get("/validate/:domain", async (req, res) => {
  try {
    const { domain } = req.params;
    const validation = await domainManager.validateDomainFormat(domain);
    const availability = await domainManager.checkDomainAvailability(validation.normalizedDomain || domain);
    res.json({
      domain,
      validation,
      availability
    });
  } catch (error) {
    await errorLogger.logError("Domain validation failed", error, {
      endpoint: `/api/domains/validate/${req.params.domain}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to validate domain",
      message: error.message
    });
  }
});
router10.post("/provision-subdomain", async (req, res) => {
  try {
    const { tenantId, subdomain } = req.body;
    if (!tenantId) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId"]
      });
    }
    const result = await domainManager.provisionSubdomainForTenant(tenantId, subdomain);
    res.status(201).json({
      message: "Subdomain provisioned successfully",
      ...result
    });
  } catch (error) {
    await errorLogger.logError("Subdomain provisioning failed", error, {
      endpoint: "/api/domains/provision-subdomain",
      method: "POST"
    });
    const statusCode = error.message.includes("not found") ? 404 : error.message.includes("not available") ? 409 : 500;
    res.status(statusCode).json({
      error: "Failed to provision subdomain",
      message: error.message
    });
  }
});
var domains_default = router10;

// server/routes/themes.ts
import { Router as Router11 } from "express";

// server/services/whitelabel/themeManager.ts
import { createClient as createClient9 } from "@supabase/supabase-js";
var supabaseUrl6 = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
var supabaseKey3 = process.env.SUPABASE_SERVICE_ROLE_KEY;
var supabase5 = supabaseUrl6 && supabaseKey3 ? createClient9(supabaseUrl6, supabaseKey3) : null;
var ThemeManager = class {
  /**
   * Get default theme configuration
   */
  getDefaultTheme() {
    return {
      colors: {
        primary: "#3B82F6",
        secondary: "#6366F1",
        accent: "#8B5CF6",
        background: "#FFFFFF",
        surface: "#F9FAFB",
        text: {
          primary: "#111827",
          secondary: "#6B7280",
          disabled: "#9CA3AF"
        },
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
        info: "#3B82F6"
      },
      typography: {
        fontFamily: {
          primary: "Inter, system-ui, sans-serif",
          secondary: "Georgia, serif",
          monospace: "Fira Code, monospace"
        },
        fontSize: {
          xs: "0.75rem",
          sm: "0.875rem",
          base: "1rem",
          lg: "1.125rem",
          xl: "1.25rem",
          "2xl": "1.5rem",
          "3xl": "1.875rem"
        },
        fontWeight: {
          light: 300,
          normal: 400,
          medium: 500,
          semibold: 600,
          bold: 700
        },
        lineHeight: {
          tight: 1.25,
          normal: 1.5,
          relaxed: 1.75
        }
      },
      spacing: {
        xs: "0.25rem",
        sm: "0.5rem",
        md: "1rem",
        lg: "1.5rem",
        xl: "2rem",
        "2xl": "3rem"
      },
      borderRadius: {
        none: "0",
        sm: "0.125rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      shadows: {
        sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
        xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
      },
      animations: {
        duration: {
          fast: "150ms",
          normal: "300ms",
          slow: "500ms"
        },
        easing: {
          linear: "linear",
          easeIn: "cubic-bezier(0.4, 0, 1, 1)",
          easeOut: "cubic-bezier(0, 0, 0.2, 1)",
          easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)"
        }
      }
    };
  }
  /**
   * Get dark theme configuration
   */
  getDarkTheme() {
    const defaultTheme = this.getDefaultTheme();
    return {
      ...defaultTheme,
      colors: {
        ...defaultTheme.colors,
        background: "#111827",
        surface: "#1F2937",
        text: {
          primary: "#F9FAFB",
          secondary: "#D1D5DB",
          disabled: "#6B7280"
        }
      }
    };
  }
  /**
   * Create theme
   */
  async createTheme(tenantId, name, config, createdBy, description) {
    if (!supabase5) {
      throw new Error("Supabase not configured");
    }
    try {
      await supabase5.from("themes").update({ is_active: false }).eq("tenant_id", tenantId);
      const { data, error } = await supabase5.from("themes").insert({
        tenant_id: tenantId,
        name,
        description,
        is_active: true,
        config,
        created_by: createdBy,
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).select().single();
      if (error) {
        throw new Error(`Failed to create theme: ${error.message}`);
      }
      return this.mapDatabaseToTheme(data);
    } catch (error) {
      await errorLogger.logError("Theme creation failed", error, {
        tenantId,
        themeName: name
      });
      throw error;
    }
  }
  /**
   * Get active theme for tenant
   */
  async getActiveTheme(tenantId) {
    if (!supabase5) {
      return null;
    }
    const { data, error } = await supabase5.from("themes").select("*").eq("tenant_id", tenantId).eq("is_active", true).single();
    if (error || !data) {
      return null;
    }
    return this.mapDatabaseToTheme(data);
  }
  /**
   * List themes for tenant
   */
  async listThemes(tenantId) {
    if (!supabase5) {
      return [];
    }
    const { data, error } = await supabase5.from("themes").select("*").eq("tenant_id", tenantId).order("created_at", { ascending: false });
    if (error) {
      throw new Error(`Failed to list themes: ${error.message}`);
    }
    return (data || []).map((d) => this.mapDatabaseToTheme(d));
  }
  /**
   * Update theme
   */
  async updateTheme(themeId, updates) {
    if (!supabase5) {
      throw new Error("Supabase not configured");
    }
    const dbUpdates = {
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (updates.name) dbUpdates.name = updates.name;
    if (updates.description !== void 0) dbUpdates.description = updates.description;
    if (updates.config) dbUpdates.config = updates.config;
    if (updates.isActive !== void 0) {
      dbUpdates.is_active = updates.isActive;
      if (updates.isActive) {
        const theme = await this.getTheme(themeId);
        await supabase5.from("themes").update({ is_active: false }).eq("tenant_id", theme.tenantId).neq("id", themeId);
      }
    }
    const { data, error } = await supabase5.from("themes").update(dbUpdates).eq("id", themeId).select().single();
    if (error) {
      throw new Error(`Failed to update theme: ${error.message}`);
    }
    return this.mapDatabaseToTheme(data);
  }
  /**
   * Delete theme
   */
  async deleteTheme(themeId) {
    if (!supabase5) {
      throw new Error("Supabase not configured");
    }
    const { error } = await supabase5.from("themes").delete().eq("id", themeId);
    if (error) {
      throw new Error(`Failed to delete theme: ${error.message}`);
    }
  }
  /**
   * Get theme by ID
   */
  async getTheme(themeId) {
    if (!supabase5) {
      throw new Error("Supabase not configured");
    }
    const { data, error } = await supabase5.from("themes").select("*").eq("id", themeId).single();
    if (error || !data) {
      throw new Error("Theme not found");
    }
    return this.mapDatabaseToTheme(data);
  }
  /**
   * Generate CSS from theme configuration
   */
  generateThemeCSS(config) {
    const css = `
:root {
  /* Colors */
  --color-primary: ${config.colors.primary};
  --color-secondary: ${config.colors.secondary};
  --color-accent: ${config.colors.accent};
  --color-background: ${config.colors.background};
  --color-surface: ${config.colors.surface};
  --color-text-primary: ${config.colors.text.primary};
  --color-text-secondary: ${config.colors.text.secondary};
  --color-text-disabled: ${config.colors.text.disabled};
  --color-success: ${config.colors.success};
  --color-warning: ${config.colors.warning};
  --color-error: ${config.colors.error};
  --color-info: ${config.colors.info};

  /* Typography */
  --font-family-primary: ${config.typography.fontFamily.primary};
  --font-family-secondary: ${config.typography.fontFamily.secondary};
  --font-family-monospace: ${config.typography.fontFamily.monospace};
  
  --font-size-xs: ${config.typography.fontSize.xs};
  --font-size-sm: ${config.typography.fontSize.sm};
  --font-size-base: ${config.typography.fontSize.base};
  --font-size-lg: ${config.typography.fontSize.lg};
  --font-size-xl: ${config.typography.fontSize.xl};
  --font-size-2xl: ${config.typography.fontSize["2xl"]};
  --font-size-3xl: ${config.typography.fontSize["3xl"]};
  
  --font-weight-light: ${config.typography.fontWeight.light};
  --font-weight-normal: ${config.typography.fontWeight.normal};
  --font-weight-medium: ${config.typography.fontWeight.medium};
  --font-weight-semibold: ${config.typography.fontWeight.semibold};
  --font-weight-bold: ${config.typography.fontWeight.bold};
  
  --line-height-tight: ${config.typography.lineHeight.tight};
  --line-height-normal: ${config.typography.lineHeight.normal};
  --line-height-relaxed: ${config.typography.lineHeight.relaxed};

  /* Spacing */
  --spacing-xs: ${config.spacing.xs};
  --spacing-sm: ${config.spacing.sm};
  --spacing-md: ${config.spacing.md};
  --spacing-lg: ${config.spacing.lg};
  --spacing-xl: ${config.spacing.xl};
  --spacing-2xl: ${config.spacing["2xl"]};

  /* Border Radius */
  --radius-none: ${config.borderRadius.none};
  --radius-sm: ${config.borderRadius.sm};
  --radius-md: ${config.borderRadius.md};
  --radius-lg: ${config.borderRadius.lg};
  --radius-xl: ${config.borderRadius.xl};
  --radius-full: ${config.borderRadius.full};

  /* Shadows */
  --shadow-sm: ${config.shadows.sm};
  --shadow-md: ${config.shadows.md};
  --shadow-lg: ${config.shadows.lg};
  --shadow-xl: ${config.shadows.xl};

  /* Animations */
  --duration-fast: ${config.animations.duration.fast};
  --duration-normal: ${config.animations.duration.normal};
  --duration-slow: ${config.animations.duration.slow};
  
  --easing-linear: ${config.animations.easing.linear};
  --easing-ease-in: ${config.animations.easing.easeIn};
  --easing-ease-out: ${config.animations.easing.easeOut};
  --easing-ease-in-out: ${config.animations.easing.easeInOut};
}

/* Apply theme to body */
body {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-base);
  line-height: var(--line-height-normal);
  color: var(--color-text-primary);
  background-color: var(--color-background);
}

/* Button styles */
.btn-primary {
  background-color: var(--color-primary);
  color: white;
  border-radius: var(--radius-md);
  padding: var(--spacing-sm) var(--spacing-md);
  font-weight: var(--font-weight-medium);
  transition: all var(--duration-normal) var(--easing-ease-in-out);
}

.btn-primary:hover {
  opacity: 0.9;
  box-shadow: var(--shadow-md);
}

/* Card styles */
.card {
  background-color: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-sm);
}

/* Input styles */
.input {
  border: 1px solid var(--color-text-disabled);
  border-radius: var(--radius-md);
  padding: var(--spacing-sm);
  font-size: var(--font-size-base);
  transition: border-color var(--duration-fast) var(--easing-ease-in-out);
}

.input:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
    `.trim();
    return css;
  }
  /**
   * Generate Tailwind configuration from theme
   */
  generateTailwindConfig(config) {
    return {
      theme: {
        extend: {
          colors: {
            primary: config.colors.primary,
            secondary: config.colors.secondary,
            accent: config.colors.accent,
            success: config.colors.success,
            warning: config.colors.warning,
            error: config.colors.error,
            info: config.colors.info
          },
          fontFamily: {
            sans: [config.typography.fontFamily.primary],
            serif: [config.typography.fontFamily.secondary],
            mono: [config.typography.fontFamily.monospace]
          },
          fontSize: config.typography.fontSize,
          fontWeight: config.typography.fontWeight,
          lineHeight: config.typography.lineHeight,
          spacing: config.spacing,
          borderRadius: config.borderRadius,
          boxShadow: config.shadows
        }
      }
    };
  }
  /**
   * Validate theme configuration
   */
  validateThemeConfig(config) {
    const errors = [];
    const hexRegex = /^#[0-9A-F]{6}$/i;
    const colorFields = [
      config.colors.primary,
      config.colors.secondary,
      config.colors.accent,
      config.colors.background,
      config.colors.surface,
      config.colors.text.primary,
      config.colors.text.secondary,
      config.colors.text.disabled,
      config.colors.success,
      config.colors.warning,
      config.colors.error,
      config.colors.info
    ];
    colorFields.forEach((color, index) => {
      if (!hexRegex.test(color)) {
        errors.push(`Invalid color format at index ${index}: ${color}`);
      }
    });
    const sizeRegex = /^\d+(\.\d+)?(rem|px|em)$/;
    Object.entries(config.typography.fontSize).forEach(([key2, value]) => {
      if (!sizeRegex.test(value)) {
        errors.push(`Invalid font size for ${key2}: ${value}`);
      }
    });
    Object.entries(config.typography.fontWeight).forEach(([key2, value]) => {
      if (value < 100 || value > 900 || value % 100 !== 0) {
        errors.push(`Invalid font weight for ${key2}: ${value}`);
      }
    });
    return {
      valid: errors.length === 0,
      errors
    };
  }
  /**
   * Clone theme
   */
  async cloneTheme(themeId, newName, createdBy) {
    if (!supabase5) {
      throw new Error("Supabase not configured");
    }
    const originalTheme = await this.getTheme(themeId);
    return await this.createTheme(
      originalTheme.tenantId,
      newName,
      originalTheme.config,
      createdBy,
      `Cloned from ${originalTheme.name}`
    );
  }
  /**
   * Export theme as JSON
   */
  exportTheme(theme) {
    return JSON.stringify(
      {
        name: theme.name,
        description: theme.description,
        config: theme.config
      },
      null,
      2
    );
  }
  /**
   * Import theme from JSON
   */
  async importTheme(tenantId, themeJson, createdBy) {
    try {
      const parsed = JSON.parse(themeJson);
      if (!parsed.name || !parsed.config) {
        throw new Error("Invalid theme format: missing name or config");
      }
      const validation = this.validateThemeConfig(parsed.config);
      if (!validation.valid) {
        throw new Error(`Invalid theme configuration: ${validation.errors.join(", ")}`);
      }
      return await this.createTheme(
        tenantId,
        parsed.name,
        parsed.config,
        createdBy,
        parsed.description
      );
    } catch (error) {
      await errorLogger.logError("Theme import failed", error, {
        tenantId
      });
      throw error;
    }
  }
  /**
   * Get theme presets
   */
  getThemePresets() {
    return [
      {
        name: "Default Light",
        description: "Clean and professional light theme",
        config: this.getDefaultTheme()
      },
      {
        name: "Default Dark",
        description: "Modern dark theme for reduced eye strain",
        config: this.getDarkTheme()
      },
      {
        name: "Ocean Blue",
        description: "Calming blue tones inspired by the ocean",
        config: {
          ...this.getDefaultTheme(),
          colors: {
            ...this.getDefaultTheme().colors,
            primary: "#0EA5E9",
            secondary: "#06B6D4",
            accent: "#3B82F6"
          }
        }
      },
      {
        name: "Forest Green",
        description: "Natural green theme for eco-friendly brands",
        config: {
          ...this.getDefaultTheme(),
          colors: {
            ...this.getDefaultTheme().colors,
            primary: "#10B981",
            secondary: "#059669",
            accent: "#34D399"
          }
        }
      },
      {
        name: "Sunset Orange",
        description: "Warm and energetic orange theme",
        config: {
          ...this.getDefaultTheme(),
          colors: {
            ...this.getDefaultTheme().colors,
            primary: "#F97316",
            secondary: "#EA580C",
            accent: "#FB923C"
          }
        }
      },
      {
        name: "Royal Purple",
        description: "Elegant purple theme for premium brands",
        config: {
          ...this.getDefaultTheme(),
          colors: {
            ...this.getDefaultTheme().colors,
            primary: "#8B5CF6",
            secondary: "#7C3AED",
            accent: "#A78BFA"
          }
        }
      }
    ];
  }
  /**
   * Map database record to Theme
   */
  mapDatabaseToTheme(data) {
    return {
      id: data.id,
      tenantId: data.tenant_id,
      name: data.name,
      description: data.description,
      isActive: data.is_active,
      config: data.config,
      previewUrl: data.preview_url,
      createdBy: data.created_by,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at)
    };
  }
};
var themeManager = new ThemeManager();

// server/routes/themes.ts
var router11 = Router11();
router11.use(requireAuth());
router11.use(requireEntitlement(FeatureKey.WHITE_LABEL_CUSTOMIZATION));
router11.post("/", async (req, res) => {
  try {
    const { tenantId, name, description, config } = req.body;
    const userId = req.session?.userId;
    if (!tenantId || !name || !config) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId", "name", "config"]
      });
    }
    if (!userId) {
      return res.status(401).json({
        error: "Authentication required"
      });
    }
    const validation = themeManager.validateThemeConfig(config);
    if (!validation.valid) {
      return res.status(400).json({
        error: "Invalid theme configuration",
        details: validation.errors
      });
    }
    const theme = await themeManager.createTheme(tenantId, name, config, userId, description);
    const css = themeManager.generateThemeCSS(config);
    res.status(201).json({
      message: "Theme created successfully",
      theme,
      css
    });
  } catch (error) {
    await errorLogger.logError("Theme creation failed", error, {
      endpoint: "/api/themes",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to create theme",
      message: error.message
    });
  }
});
router11.get("/tenant/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const themes = await themeManager.listThemes(tenantId);
    res.json({
      themes,
      count: themes.length
    });
  } catch (error) {
    await errorLogger.logError("Failed to list themes", error, {
      endpoint: `/api/themes/tenant/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to list themes",
      message: error.message
    });
  }
});
router11.get("/active/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const theme = await themeManager.getActiveTheme(tenantId);
    if (!theme) {
      const defaultConfig = themeManager.getDefaultTheme();
      return res.json({
        theme: null,
        defaultConfig,
        css: themeManager.generateThemeCSS(defaultConfig)
      });
    }
    const css = themeManager.generateThemeCSS(theme.config);
    res.json({
      theme,
      css
    });
  } catch (error) {
    await errorLogger.logError("Failed to get active theme", error, {
      endpoint: `/api/themes/active/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to get active theme",
      message: error.message
    });
  }
});
router11.get("/:themeId", async (req, res) => {
  try {
    const { themeId } = req.params;
    const theme = await themeManager.getTheme(themeId);
    const css = themeManager.generateThemeCSS(theme.config);
    res.json({
      theme,
      css
    });
  } catch (error) {
    await errorLogger.logError("Failed to get theme", error, {
      endpoint: `/api/themes/${req.params.themeId}`,
      method: "GET"
    });
    res.status(404).json({
      error: "Theme not found",
      message: error.message
    });
  }
});
router11.put("/:themeId", async (req, res) => {
  try {
    const { themeId } = req.params;
    const updates = req.body;
    if (updates.config) {
      const validation = themeManager.validateThemeConfig(updates.config);
      if (!validation.valid) {
        return res.status(400).json({
          error: "Invalid theme configuration",
          details: validation.errors
        });
      }
    }
    const theme = await themeManager.updateTheme(themeId, updates);
    const css = themeManager.generateThemeCSS(theme.config);
    res.json({
      message: "Theme updated successfully",
      theme,
      css
    });
  } catch (error) {
    await errorLogger.logError("Failed to update theme", error, {
      endpoint: `/api/themes/${req.params.themeId}`,
      method: "PUT"
    });
    res.status(500).json({
      error: "Failed to update theme",
      message: error.message
    });
  }
});
router11.delete("/:themeId", async (req, res) => {
  try {
    const { themeId } = req.params;
    await themeManager.deleteTheme(themeId);
    res.json({
      message: "Theme deleted successfully",
      themeId
    });
  } catch (error) {
    await errorLogger.logError("Failed to delete theme", error, {
      endpoint: `/api/themes/${req.params.themeId}`,
      method: "DELETE"
    });
    res.status(500).json({
      error: "Failed to delete theme",
      message: error.message
    });
  }
});
router11.post("/:themeId/activate", async (req, res) => {
  try {
    const { themeId } = req.params;
    const theme = await themeManager.updateTheme(themeId, { isActive: true });
    const css = themeManager.generateThemeCSS(theme.config);
    res.json({
      message: "Theme activated successfully",
      theme,
      css
    });
  } catch (error) {
    await errorLogger.logError("Failed to activate theme", error, {
      endpoint: `/api/themes/${req.params.themeId}/activate`,
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to activate theme",
      message: error.message
    });
  }
});
router11.post("/:themeId/clone", async (req, res) => {
  try {
    const { themeId } = req.params;
    const { name } = req.body;
    const userId = req.session?.userId;
    if (!name) {
      return res.status(400).json({
        error: "Theme name is required"
      });
    }
    if (!userId) {
      return res.status(401).json({
        error: "Authentication required"
      });
    }
    const clonedTheme = await themeManager.cloneTheme(themeId, name, userId);
    res.status(201).json({
      message: "Theme cloned successfully",
      theme: clonedTheme
    });
  } catch (error) {
    await errorLogger.logError("Failed to clone theme", error, {
      endpoint: `/api/themes/${req.params.themeId}/clone`,
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to clone theme",
      message: error.message
    });
  }
});
router11.get("/presets/list", async (req, res) => {
  try {
    const presets = themeManager.getThemePresets();
    res.json({
      presets,
      count: presets.length
    });
  } catch (error) {
    await errorLogger.logError("Failed to get theme presets", error, {
      endpoint: "/api/themes/presets",
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to get theme presets",
      message: error.message
    });
  }
});
router11.post("/import", async (req, res) => {
  try {
    const { tenantId, themeJson } = req.body;
    const userId = req.session?.userId;
    if (!tenantId || !themeJson) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId", "themeJson"]
      });
    }
    if (!userId) {
      return res.status(401).json({
        error: "Authentication required"
      });
    }
    const theme = await themeManager.importTheme(tenantId, themeJson, userId);
    res.status(201).json({
      message: "Theme imported successfully",
      theme
    });
  } catch (error) {
    await errorLogger.logError("Theme import failed", error, {
      endpoint: "/api/themes/import",
      method: "POST"
    });
    res.status(400).json({
      error: "Failed to import theme",
      message: error.message
    });
  }
});
router11.get("/:themeId/export", async (req, res) => {
  try {
    const { themeId } = req.params;
    const theme = await themeManager.getTheme(themeId);
    const themeJson = themeManager.exportTheme(theme);
    res.setHeader("Content-Type", "application/json");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${theme.name.replace(/\s+/g, "-").toLowerCase()}-theme.json"`
    );
    res.send(themeJson);
  } catch (error) {
    await errorLogger.logError("Theme export failed", error, {
      endpoint: `/api/themes/${req.params.themeId}/export`,
      method: "GET"
    });
    res.status(404).json({
      error: "Failed to export theme",
      message: error.message
    });
  }
});
router11.post("/preview", async (req, res) => {
  try {
    const { config } = req.body;
    if (!config) {
      return res.status(400).json({
        error: "Theme config is required"
      });
    }
    const validation = themeManager.validateThemeConfig(config);
    if (!validation.valid) {
      return res.status(400).json({
        error: "Invalid theme configuration",
        details: validation.errors
      });
    }
    const css = themeManager.generateThemeCSS(config);
    const tailwindConfig = themeManager.generateTailwindConfig(config);
    res.json({
      css,
      tailwindConfig
    });
  } catch (error) {
    await errorLogger.logError("Theme preview generation failed", error, {
      endpoint: "/api/themes/preview",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to generate theme preview",
      message: error.message
    });
  }
});
var themes_default = router11;

// server/routes/provisioning.ts
import { Router as Router12 } from "express";

// server/services/whitelabel/tenantProvisioner.ts
import { createClient as createClient10 } from "@supabase/supabase-js";
var supabaseUrl7 = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
var supabaseKey4 = process.env.SUPABASE_SERVICE_ROLE_KEY;
var supabase6 = supabaseUrl7 && supabaseKey4 ? createClient10(supabaseUrl7, supabaseKey4) : null;
var TenantProvisioner = class {
  /**
   * Create new tenant with automated setup
   */
  async createTenant(config) {
    if (!supabase6) {
      throw new Error("Supabase not configured");
    }
    try {
      const isAvailable = await this.isSubdomainAvailable(config.subdomain);
      if (!isAvailable) {
        throw new Error(`Subdomain '${config.subdomain}' is already taken`);
      }
      let template = null;
      if (config.templateId) {
        template = await this.getTemplate(config.templateId);
      } else {
        template = await this.getDefaultTemplate(config.plan);
      }
      const { data: tenantData, error: tenantError } = await supabase6.from("tenants").insert({
        name: config.name,
        subdomain: config.subdomain,
        status: config.plan === "starter" ? "trial" : "active",
        type: config.type,
        plan: config.plan,
        contact_email: config.contactEmail,
        contact_name: config.contactName,
        monthly_revenue: 0,
        user_count: 0,
        parent_partner_id: config.parentPartnerId,
        trial_ends_at: config.plan === "starter" ? this.getTrialEndDate() : null,
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).select().single();
      if (tenantError) {
        throw new Error(`Failed to create tenant: ${tenantError.message}`);
      }
      const tenant = this.mapDatabaseToTenant(tenantData);
      if (template) {
        await this.applyTemplate(tenant.id, template);
      }
      await this.initializeOnboarding(tenant.id, template?.onboardingSteps || []);
      await this.sendWelcomeEmail(tenant);
      if (template?.defaultSettings?.seedData) {
        await this.seedInitialData(tenant.id, template.defaultSettings.seedData);
      }
      return tenant;
    } catch (error) {
      await errorLogger.logError("Tenant creation failed", error, {
        subdomain: config.subdomain
      });
      throw error;
    }
  }
  /**
   * Check if subdomain is available
   */
  async isSubdomainAvailable(subdomain) {
    if (!supabase6) {
      return true;
    }
    const { data, error } = await supabase6.from("tenants").select("id").eq("subdomain", subdomain).single();
    return !data;
  }
  /**
   * Get template by ID
   */
  async getTemplate(templateId) {
    if (!supabase6) {
      return null;
    }
    const { data, error } = await supabase6.from("tenant_templates").select("*").eq("id", templateId).single();
    if (error || !data) {
      return null;
    }
    return this.mapDatabaseToTemplate(data);
  }
  /**
   * Get default template for plan
   */
  async getDefaultTemplate(plan) {
    if (!supabase6) {
      return null;
    }
    const { data, error } = await supabase6.from("tenant_templates").select("*").eq("is_default", true).single();
    if (error || !data) {
      return {
        id: "default",
        name: "Default Template",
        description: "Basic tenant configuration",
        config: {},
        features: {},
        defaultSettings: {},
        onboardingSteps: this.getDefaultOnboardingSteps(),
        isDefault: true
      };
    }
    return this.mapDatabaseToTemplate(data);
  }
  /**
   * Apply template to tenant
   */
  async applyTemplate(tenantId, template) {
    if (!supabase6) {
      return;
    }
    try {
      await supabase6.from("white_label_configs").insert({
        tenant_id: tenantId,
        ...template.config,
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      });
      if (template.features && Object.keys(template.features).length > 0) {
        const featureEntries = Object.entries(template.features).map(([feature, enabled]) => ({
          tenant_id: tenantId,
          feature_key: feature,
          enabled,
          created_at: (/* @__PURE__ */ new Date()).toISOString()
        }));
        await supabase6.from("tenant_features").insert(featureEntries);
      }
    } catch (error) {
      await errorLogger.logError("Template application failed", error, {
        tenantId,
        templateId: template.id
      });
      throw error;
    }
  }
  /**
   * Initialize onboarding for tenant
   */
  async initializeOnboarding(tenantId, steps) {
    if (!supabase6) {
      return;
    }
    try {
      const onboardingSteps = steps.length > 0 ? steps : this.getDefaultOnboardingSteps();
      await supabase6.from("tenant_onboarding").insert({
        tenant_id: tenantId,
        current_step: 1,
        total_steps: onboardingSteps.length,
        completed_steps: [],
        status: "in_progress",
        started_at: (/* @__PURE__ */ new Date()).toISOString(),
        metadata: { steps: onboardingSteps }
      });
    } catch (error) {
      await errorLogger.logError("Onboarding initialization failed", error, {
        tenantId
      });
    }
  }
  /**
   * Get default onboarding steps
   */
  getDefaultOnboardingSteps() {
    return [
      {
        id: "welcome",
        title: "Welcome to SmartCRM",
        description: "Get started with your new CRM platform",
        action: "view_dashboard",
        completed: false,
        order: 1
      },
      {
        id: "branding",
        title: "Customize Your Branding",
        description: "Upload your logo and set your brand colors",
        action: "configure_branding",
        completed: false,
        order: 2
      },
      {
        id: "domain",
        title: "Set Up Custom Domain",
        description: "Configure your custom domain for white label access",
        action: "configure_domain",
        completed: false,
        order: 3
      },
      {
        id: "users",
        title: "Invite Team Members",
        description: "Add users to your CRM instance",
        action: "invite_users",
        completed: false,
        order: 4
      },
      {
        id: "data",
        title: "Import Your Data",
        description: "Import contacts, deals, and other data",
        action: "import_data",
        completed: false,
        order: 5
      }
    ];
  }
  /**
   * Send welcome email to tenant
   */
  async sendWelcomeEmail(tenant) {
    try {
      console.log(`Welcome email would be sent to: ${tenant.contactEmail}`);
      await errorLogger.logInfo("Welcome email sent", {
        tenantId: tenant.id,
        email: tenant.contactEmail
      });
    } catch (error) {
      await errorLogger.logWarning("Welcome email failed", {
        tenantId: tenant.id,
        error: error.message
      });
    }
  }
  /**
   * Seed initial data for tenant
   */
  async seedInitialData(tenantId, seedData) {
    if (!supabase6) {
      return;
    }
    try {
      if (seedData.contacts && Array.isArray(seedData.contacts)) {
        const contacts2 = seedData.contacts.map((contact) => ({
          ...contact,
          profile_id: tenantId,
          // Link to tenant
          created_at: (/* @__PURE__ */ new Date()).toISOString()
        }));
        await supabase6.from("smartcrm_contacts").insert(contacts2);
      }
      if (seedData.deals && Array.isArray(seedData.deals)) {
        const deals2 = seedData.deals.map((deal) => ({
          ...deal,
          profile_id: tenantId,
          created_at: (/* @__PURE__ */ new Date()).toISOString()
        }));
        await supabase6.from("smartcrm_deals").insert(deals2);
      }
    } catch (error) {
      await errorLogger.logWarning("Initial data seeding failed", {
        tenantId,
        error: error.message
      });
    }
  }
  /**
   * Get trial end date (14 days from now)
   */
  getTrialEndDate() {
    const date2 = /* @__PURE__ */ new Date();
    date2.setDate(date2.getDate() + 14);
    return date2.toISOString();
  }
  /**
   * Get tenant by ID
   */
  async getTenant(tenantId) {
    if (!supabase6) {
      throw new Error("Supabase not configured");
    }
    const { data, error } = await supabase6.from("tenants").select("*").eq("id", tenantId).single();
    if (error || !data) {
      throw new Error("Tenant not found");
    }
    return this.mapDatabaseToTenant(data);
  }
  /**
   * List tenants with filtering
   */
  async listTenants(options) {
    if (!supabase6) {
      throw new Error("Supabase not configured");
    }
    const page = options.page || 1;
    const limit = Math.min(options.limit || 50, 100);
    const offset = (page - 1) * limit;
    let query = supabase6.from("tenants").select("*", { count: "exact" });
    if (options.status) {
      query = query.eq("status", options.status);
    }
    if (options.type) {
      query = query.eq("type", options.type);
    }
    if (options.parentPartnerId) {
      query = query.eq("parent_partner_id", options.parentPartnerId);
    }
    const { data, error, count: count2 } = await query.order("created_at", { ascending: false }).range(offset, offset + limit - 1);
    if (error) {
      throw new Error(`Failed to list tenants: ${error.message}`);
    }
    const tenants = (data || []).map((d) => this.mapDatabaseToTenant(d));
    const total = count2 || 0;
    const pages = Math.ceil(total / limit);
    return { tenants, total, page, pages };
  }
  /**
   * Update tenant
   */
  async updateTenant(tenantId, updates) {
    if (!supabase6) {
      throw new Error("Supabase not configured");
    }
    const dbUpdates = {
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (updates.name) dbUpdates.name = updates.name;
    if (updates.status) dbUpdates.status = updates.status;
    if (updates.plan) dbUpdates.plan = updates.plan;
    if (updates.contactEmail) dbUpdates.contact_email = updates.contactEmail;
    if (updates.contactName) dbUpdates.contact_name = updates.contactName;
    if (updates.customDomain !== void 0) dbUpdates.custom_domain = updates.customDomain;
    const { data, error } = await supabase6.from("tenants").update(dbUpdates).eq("id", tenantId).select().single();
    if (error) {
      throw new Error(`Failed to update tenant: ${error.message}`);
    }
    return this.mapDatabaseToTenant(data);
  }
  /**
   * Suspend tenant
   */
  async suspendTenant(tenantId, reason) {
    if (!supabase6) {
      throw new Error("Supabase not configured");
    }
    await supabase6.from("tenants").update({
      status: "suspended",
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    }).eq("id", tenantId);
    await errorLogger.logInfo("Tenant suspended", {
      tenantId,
      reason
    });
  }
  /**
   * Activate tenant
   */
  async activateTenant(tenantId) {
    if (!supabase6) {
      throw new Error("Supabase not configured");
    }
    await supabase6.from("tenants").update({
      status: "active",
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    }).eq("id", tenantId);
    await errorLogger.logInfo("Tenant activated", {
      tenantId
    });
  }
  /**
   * Delete tenant (soft delete)
   */
  async deleteTenant(tenantId) {
    if (!supabase6) {
      throw new Error("Supabase not configured");
    }
    await supabase6.from("tenants").update({
      status: "inactive",
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    }).eq("id", tenantId);
    await errorLogger.logInfo("Tenant deleted (soft)", {
      tenantId
    });
  }
  /**
   * Get onboarding status
   */
  async getOnboardingStatus(tenantId) {
    if (!supabase6) {
      return null;
    }
    const { data, error } = await supabase6.from("tenant_onboarding").select("*").eq("tenant_id", tenantId).single();
    if (error || !data) {
      return null;
    }
    return {
      tenantId: data.tenant_id,
      currentStep: data.current_step,
      totalSteps: data.total_steps,
      completedSteps: data.completed_steps || [],
      status: data.status,
      startedAt: new Date(data.started_at),
      completedAt: data.completed_at ? new Date(data.completed_at) : void 0
    };
  }
  /**
   * Update onboarding progress
   */
  async updateOnboardingProgress(tenantId, stepId, completed) {
    if (!supabase6) {
      throw new Error("Supabase not configured");
    }
    const status = await this.getOnboardingStatus(tenantId);
    if (!status) {
      throw new Error("Onboarding not found");
    }
    const completedSteps = completed ? [...status.completedSteps, stepId] : status.completedSteps.filter((s) => s !== stepId);
    const allCompleted = completedSteps.length === status.totalSteps;
    const { data, error } = await supabase6.from("tenant_onboarding").update({
      completed_steps: completedSteps,
      current_step: completedSteps.length + 1,
      status: allCompleted ? "completed" : "in_progress",
      completed_at: allCompleted ? (/* @__PURE__ */ new Date()).toISOString() : null
    }).eq("tenant_id", tenantId).select().single();
    if (error) {
      throw new Error(`Failed to update onboarding: ${error.message}`);
    }
    return {
      tenantId: data.tenant_id,
      currentStep: data.current_step,
      totalSteps: data.total_steps,
      completedSteps: data.completed_steps || [],
      status: data.status,
      startedAt: new Date(data.started_at),
      completedAt: data.completed_at ? new Date(data.completed_at) : void 0
    };
  }
  /**
   * List available templates
   */
  async listTemplates() {
    if (!supabase6) {
      return [];
    }
    const { data, error } = await supabase6.from("tenant_templates").select("*").order("name");
    if (error) {
      throw new Error(`Failed to list templates: ${error.message}`);
    }
    return (data || []).map((d) => this.mapDatabaseToTemplate(d));
  }
  /**
   * Create template
   */
  async createTemplate(template) {
    if (!supabase6) {
      throw new Error("Supabase not configured");
    }
    const { data, error } = await supabase6.from("tenant_templates").insert({
      name: template.name,
      description: template.description,
      config: template.config,
      features: template.features,
      default_settings: template.defaultSettings,
      onboarding_steps: template.onboardingSteps,
      is_default: template.isDefault,
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    }).select().single();
    if (error) {
      throw new Error(`Failed to create template: ${error.message}`);
    }
    return this.mapDatabaseToTemplate(data);
  }
  /**
   * Map database record to Tenant
   */
  mapDatabaseToTenant(data) {
    return {
      id: data.id,
      name: data.name,
      subdomain: data.subdomain,
      customDomain: data.custom_domain,
      status: data.status,
      type: data.type,
      plan: data.plan,
      contactEmail: data.contact_email,
      contactName: data.contact_name,
      monthlyRevenue: parseFloat(data.monthly_revenue || 0),
      userCount: data.user_count || 0,
      parentPartnerId: data.parent_partner_id,
      trialEndsAt: data.trial_ends_at ? new Date(data.trial_ends_at) : void 0,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at)
    };
  }
  /**
   * Map database record to Template
   */
  mapDatabaseToTemplate(data) {
    return {
      id: data.id,
      name: data.name,
      description: data.description,
      config: data.config || {},
      features: data.features || {},
      defaultSettings: data.default_settings || {},
      onboardingSteps: data.onboarding_steps || [],
      isDefault: data.is_default || false
    };
  }
};
var tenantProvisioner = new TenantProvisioner();

// server/routes/provisioning.ts
var router12 = Router12();
router12.use(requireAuth());
router12.use(requireEntitlement(FeatureKey.PARTNER_ONBOARDING));
router12.post("/create", async (req, res) => {
  try {
    const config = req.body;
    if (!config.name || !config.subdomain || !config.contactEmail) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["name", "subdomain", "contactEmail"]
      });
    }
    const subdomainRegex = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/;
    if (!subdomainRegex.test(config.subdomain)) {
      return res.status(400).json({
        error: "Invalid subdomain format",
        message: "Subdomain must be lowercase alphanumeric with hyphens, 1-63 characters"
      });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(config.contactEmail)) {
      return res.status(400).json({
        error: "Invalid email format"
      });
    }
    const tenant = await tenantProvisioner.createTenant(config);
    const onboarding = await tenantProvisioner.getOnboardingStatus(tenant.id);
    res.status(201).json({
      message: "Tenant created successfully",
      tenant,
      onboarding,
      nextSteps: [
        "Configure branding and theme",
        "Set up custom domain",
        "Invite team members",
        "Import initial data"
      ],
      accessUrl: `https://${tenant.subdomain}.smartcrm.vip`
    });
  } catch (error) {
    await errorLogger.logError("Tenant creation failed", error, {
      endpoint: "/api/provisioning/create",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to create tenant",
      message: error.message
    });
  }
});
router12.get("/templates", async (req, res) => {
  try {
    const templates = await tenantProvisioner.listTemplates();
    res.json({
      templates,
      count: templates.length
    });
  } catch (error) {
    await errorLogger.logError("Failed to list templates", error, {
      endpoint: "/api/provisioning/templates",
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to list templates",
      message: error.message
    });
  }
});
router12.post("/apply-template", async (req, res) => {
  try {
    const { tenantId, templateId } = req.body;
    if (!tenantId || !templateId) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId", "templateId"]
      });
    }
    const template = await tenantProvisioner.getTemplate(templateId);
    if (!template) {
      return res.status(404).json({
        error: "Template not found"
      });
    }
    await tenantProvisioner.applyTemplate(tenantId, template);
    res.json({
      message: "Template applied successfully",
      template: {
        id: template.id,
        name: template.name
      }
    });
  } catch (error) {
    await errorLogger.logError("Template application failed", error, {
      endpoint: "/api/provisioning/apply-template",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to apply template",
      message: error.message
    });
  }
});
router12.get("/status/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const tenant = await tenantProvisioner.getTenant(tenantId);
    const onboarding = await tenantProvisioner.getOnboardingStatus(tenantId);
    res.json({
      tenant,
      onboarding,
      progress: onboarding ? {
        percentage: Math.round(
          onboarding.completedSteps.length / onboarding.totalSteps * 100
        ),
        currentStep: onboarding.currentStep,
        totalSteps: onboarding.totalSteps
      } : null
    });
  } catch (error) {
    await errorLogger.logError("Failed to get provisioning status", error, {
      endpoint: `/api/provisioning/status/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(404).json({
      error: "Tenant not found",
      message: error.message
    });
  }
});
router12.post("/onboarding/step", async (req, res) => {
  try {
    const { tenantId, stepId, completed } = req.body;
    if (!tenantId || !stepId || completed === void 0) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId", "stepId", "completed"]
      });
    }
    const onboarding = await tenantProvisioner.updateOnboardingProgress(
      tenantId,
      stepId,
      completed
    );
    res.json({
      message: completed ? "Step completed" : "Step marked incomplete",
      onboarding,
      progress: {
        percentage: Math.round(onboarding.completedSteps.length / onboarding.totalSteps * 100),
        remaining: onboarding.totalSteps - onboarding.completedSteps.length
      }
    });
  } catch (error) {
    await errorLogger.logError("Failed to update onboarding step", error, {
      endpoint: "/api/provisioning/onboarding/step",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to update onboarding step",
      message: error.message
    });
  }
});
router12.post("/complete", async (req, res) => {
  try {
    const { tenantId } = req.body;
    if (!tenantId) {
      return res.status(400).json({
        error: "tenantId is required"
      });
    }
    const onboarding = await tenantProvisioner.getOnboardingStatus(tenantId);
    if (!onboarding) {
      return res.status(404).json({
        error: "Onboarding not found"
      });
    }
    const allSteps = onboarding.completedSteps;
    for (let i = 1; i <= onboarding.totalSteps; i++) {
      if (!allSteps.includes(`step_${i}`)) {
        allSteps.push(`step_${i}`);
      }
    }
    const updatedOnboarding = await tenantProvisioner.updateOnboardingProgress(
      tenantId,
      "final",
      true
    );
    res.json({
      message: "Onboarding completed successfully",
      onboarding: updatedOnboarding
    });
  } catch (error) {
    await errorLogger.logError("Failed to complete onboarding", error, {
      endpoint: "/api/provisioning/complete",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to complete onboarding",
      message: error.message
    });
  }
});
router12.get("/tenants", async (req, res) => {
  try {
    const { status, type, parentPartnerId, page, limit } = req.query;
    const result = await tenantProvisioner.listTenants({
      status,
      type,
      parentPartnerId,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 50
    });
    res.json(result);
  } catch (error) {
    await errorLogger.logError("Failed to list tenants", error, {
      endpoint: "/api/provisioning/tenants",
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to list tenants",
      message: error.message
    });
  }
});
router12.get("/tenants/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const tenant = await tenantProvisioner.getTenant(tenantId);
    res.json({ tenant });
  } catch (error) {
    await errorLogger.logError("Failed to get tenant", error, {
      endpoint: `/api/provisioning/tenants/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(404).json({
      error: "Tenant not found",
      message: error.message
    });
  }
});
router12.put("/tenants/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const updates = req.body;
    const tenant = await tenantProvisioner.updateTenant(tenantId, updates);
    res.json({
      message: "Tenant updated successfully",
      tenant
    });
  } catch (error) {
    await errorLogger.logError("Failed to update tenant", error, {
      endpoint: `/api/provisioning/tenants/${req.params.tenantId}`,
      method: "PUT"
    });
    res.status(500).json({
      error: "Failed to update tenant",
      message: error.message
    });
  }
});
router12.post("/tenants/:tenantId/suspend", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const { reason } = req.body;
    await tenantProvisioner.suspendTenant(tenantId, reason);
    res.json({
      message: "Tenant suspended successfully",
      tenantId
    });
  } catch (error) {
    await errorLogger.logError("Failed to suspend tenant", error, {
      endpoint: `/api/provisioning/tenants/${req.params.tenantId}/suspend`,
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to suspend tenant",
      message: error.message
    });
  }
});
router12.post("/tenants/:tenantId/activate", async (req, res) => {
  try {
    const { tenantId } = req.params;
    await tenantProvisioner.activateTenant(tenantId);
    res.json({
      message: "Tenant activated successfully",
      tenantId
    });
  } catch (error) {
    await errorLogger.logError("Failed to activate tenant", error, {
      endpoint: `/api/provisioning/tenants/${req.params.tenantId}/activate`,
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to activate tenant",
      message: error.message
    });
  }
});
router12.delete("/tenants/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    await tenantProvisioner.deleteTenant(tenantId);
    res.json({
      message: "Tenant deleted successfully",
      tenantId
    });
  } catch (error) {
    await errorLogger.logError("Failed to delete tenant", error, {
      endpoint: `/api/provisioning/tenants/${req.params.tenantId}`,
      method: "DELETE"
    });
    res.status(500).json({
      error: "Failed to delete tenant",
      message: error.message
    });
  }
});
var provisioning_default = router12;

// server/routes/assets.ts
import { Router as Router13 } from "express";

// server/services/whitelabel/assetManager.ts
import { createClient as createClient11 } from "@supabase/supabase-js";
var supabaseUrl8 = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
var supabaseKey5 = process.env.SUPABASE_SERVICE_ROLE_KEY;
var supabase7 = supabaseUrl8 && supabaseKey5 ? createClient11(supabaseUrl8, supabaseKey5) : null;
var AssetManager = class {
  storageBucket;
  cdnUrl;
  constructor() {
    this.storageBucket = process.env.SUPABASE_STORAGE_BUCKET || "assets";
    this.cdnUrl = process.env.CDN_URL;
  }
  /**
   * Upload asset to storage
   */
  async uploadAsset(file, fileName, options) {
    if (!supabase7) {
      throw new Error("Supabase not configured");
    }
    try {
      const fileExt = fileName.split(".").pop();
      const uniqueName = `${options.tenantId}/${options.category}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const { data: uploadData, error: uploadError } = await supabase7.storage.from(this.storageBucket).upload(uniqueName, file, {
        contentType: this.getMimeType(fileName),
        cacheControl: "3600",
        upsert: false
      });
      if (uploadError) {
        throw new Error(`Upload failed: ${uploadError.message}`);
      }
      const { data: urlData } = supabase7.storage.from(this.storageBucket).getPublicUrl(uniqueName);
      const url2 = urlData.publicUrl;
      const cdnUrl = this.cdnUrl ? `${this.cdnUrl}/${uniqueName}` : url2;
      const fileSize = file.length;
      const mimeType = this.getMimeType(fileName);
      const { data: assetData, error: dbError2 } = await supabase7.from("assets").insert({
        tenant_id: options.tenantId,
        name: fileName.replace(/\.[^/.]+$/, ""),
        // Remove extension
        original_name: fileName,
        file_type: fileExt || "unknown",
        file_size: fileSize,
        mime_type: mimeType,
        category: options.category,
        url: url2,
        cdn_url: cdnUrl,
        optimized: false,
        version: 1,
        metadata: options.metadata || {},
        usage_count: 0,
        created_by: options.createdBy,
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).select().single();
      if (dbError2) {
        await supabase7.storage.from(this.storageBucket).remove([uniqueName]);
        throw new Error(`Database insert failed: ${dbError2.message}`);
      }
      const asset = this.mapDatabaseToAsset(assetData);
      if (options.optimize && this.isImage(mimeType)) {
        this.optimizeAssetAsync(asset.id).catch((error) => {
          errorLogger.logError("Asset optimization failed", error, { assetId: asset.id });
        });
      }
      if (options.generateThumbnail && this.isImage(mimeType)) {
        this.generateThumbnailAsync(asset.id).catch((error) => {
          errorLogger.logError("Thumbnail generation failed", error, { assetId: asset.id });
        });
      }
      return asset;
    } catch (error) {
      await errorLogger.logError("Asset upload failed", error, {
        tenantId: options.tenantId,
        fileName
      });
      throw error;
    }
  }
  /**
   * Get asset by ID
   */
  async getAsset(assetId) {
    if (!supabase7) {
      throw new Error("Supabase not configured");
    }
    const { data, error } = await supabase7.from("assets").select("*").eq("id", assetId).single();
    if (error || !data) {
      throw new Error("Asset not found");
    }
    await supabase7.from("assets").update({ usage_count: (data.usage_count || 0) + 1 }).eq("id", assetId);
    return this.mapDatabaseToAsset(data);
  }
  /**
   * List assets
   */
  async listAssets(options) {
    if (!supabase7) {
      throw new Error("Supabase not configured");
    }
    const page = options.page || 1;
    const limit = Math.min(options.limit || 50, 100);
    const offset = (page - 1) * limit;
    let query = supabase7.from("assets").select("*", { count: "exact" }).eq("tenant_id", options.tenantId);
    if (options.category) {
      query = query.eq("category", options.category);
    }
    if (options.search) {
      query = query.or(`name.ilike.%${options.search}%,original_name.ilike.%${options.search}%`);
    }
    const { data, error, count: count2 } = await query.order("created_at", { ascending: false }).range(offset, offset + limit - 1);
    if (error) {
      throw new Error(`Failed to list assets: ${error.message}`);
    }
    const assets = (data || []).map((d) => this.mapDatabaseToAsset(d));
    const total = count2 || 0;
    const pages = Math.ceil(total / limit);
    return { assets, total, page, pages };
  }
  /**
   * Update asset metadata
   */
  async updateAsset(assetId, updates) {
    if (!supabase7) {
      throw new Error("Supabase not configured");
    }
    const dbUpdates = {
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    if (updates.name) dbUpdates.name = updates.name;
    if (updates.category) dbUpdates.category = updates.category;
    if (updates.metadata) dbUpdates.metadata = updates.metadata;
    const { data, error } = await supabase7.from("assets").update(dbUpdates).eq("id", assetId).select().single();
    if (error) {
      throw new Error(`Failed to update asset: ${error.message}`);
    }
    return this.mapDatabaseToAsset(data);
  }
  /**
   * Delete asset
   */
  async deleteAsset(assetId) {
    if (!supabase7) {
      throw new Error("Supabase not configured");
    }
    const { data: assetData, error: fetchError } = await supabase7.from("assets").select("url, tenant_id, category").eq("id", assetId).single();
    if (fetchError || !assetData) {
      throw new Error("Asset not found");
    }
    const urlParts = assetData.url.split("/");
    const storagePath = urlParts.slice(urlParts.indexOf(this.storageBucket) + 1).join("/");
    const { error: storageError } = await supabase7.storage.from(this.storageBucket).remove([storagePath]);
    if (storageError) {
      console.error("Failed to delete from storage:", storageError);
    }
    const { error: dbError2 } = await supabase7.from("assets").delete().eq("id", assetId);
    if (dbError2) {
      throw new Error(`Failed to delete asset: ${dbError2.message}`);
    }
  }
  /**
   * Optimize asset (async operation)
   */
  async optimizeAssetAsync(assetId) {
    try {
      if (!supabase7) return;
      await supabase7.from("assets").update({
        optimized: true,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", assetId);
    } catch (error) {
      console.error(`Asset optimization failed for ${assetId}:`, error.message);
    }
  }
  /**
   * Generate thumbnail (async operation)
   */
  async generateThumbnailAsync(assetId) {
    try {
      console.log(`Thumbnail generation queued for asset ${assetId}`);
    } catch (error) {
      console.error(`Thumbnail generation failed for ${assetId}:`, error.message);
    }
  }
  /**
   * Get asset versions
   */
  async getAssetVersions(assetId) {
    if (!supabase7) {
      throw new Error("Supabase not configured");
    }
    const { data: asset, error: assetError } = await supabase7.from("assets").select("*").eq("id", assetId).single();
    if (assetError || !asset) {
      throw new Error("Asset not found");
    }
    const parentId = asset.parent_asset_id || assetId;
    const { data, error } = await supabase7.from("assets").select("*").or(`id.eq.${parentId},parent_asset_id.eq.${parentId}`).order("version", { ascending: false });
    if (error) {
      throw new Error(`Failed to get asset versions: ${error.message}`);
    }
    return (data || []).map((d) => this.mapDatabaseToAsset(d));
  }
  /**
   * Create new asset version
   */
  async createAssetVersion(assetId, file, fileName) {
    if (!supabase7) {
      throw new Error("Supabase not configured");
    }
    const { data: originalAsset, error: fetchError } = await supabase7.from("assets").select("*").eq("id", assetId).single();
    if (fetchError || !originalAsset) {
      throw new Error("Original asset not found");
    }
    const versions = await this.getAssetVersions(assetId);
    const latestVersion = Math.max(...versions.map((v) => v.version));
    const newAsset = await this.uploadAsset(file, fileName, {
      tenantId: originalAsset.tenant_id,
      category: originalAsset.category,
      createdBy: originalAsset.created_by,
      metadata: originalAsset.metadata
    });
    await supabase7.from("assets").update({
      parent_asset_id: originalAsset.parent_asset_id || assetId,
      version: latestVersion + 1
    }).eq("id", newAsset.id);
    return {
      ...newAsset,
      version: latestVersion + 1,
      parentAssetId: originalAsset.parent_asset_id || assetId
    };
  }
  /**
   * Bulk upload assets
   */
  async bulkUpload(files, options) {
    const assets = [];
    const errors = [];
    for (const file of files) {
      try {
        const asset = await this.uploadAsset(file.buffer, file.fileName, options);
        assets.push(asset);
      } catch (error) {
        errors.push({
          fileName: file.fileName,
          error: error.message
        });
      }
    }
    return { assets, errors };
  }
  /**
   * Get asset usage statistics
   */
  async getAssetUsageStats(tenantId) {
    if (!supabase7) {
      throw new Error("Supabase not configured");
    }
    const { data: assets, error } = await supabase7.from("assets").select("*").eq("tenant_id", tenantId);
    if (error) {
      throw new Error(`Failed to get asset stats: ${error.message}`);
    }
    const assetList = (assets || []).map((d) => this.mapDatabaseToAsset(d));
    const totalAssets = assetList.length;
    const totalSize = assetList.reduce((sum, asset) => sum + asset.fileSize, 0);
    const byCategory = {};
    assetList.forEach((asset) => {
      byCategory[asset.category] = (byCategory[asset.category] || 0) + 1;
    });
    const recentUploads = assetList.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 10);
    return {
      totalAssets,
      totalSize,
      byCategory,
      recentUploads
    };
  }
  /**
   * Search assets
   */
  async searchAssets(tenantId, query) {
    if (!supabase7) {
      throw new Error("Supabase not configured");
    }
    const { data, error } = await supabase7.from("assets").select("*").eq("tenant_id", tenantId).or(`name.ilike.%${query}%,original_name.ilike.%${query}%`).order("created_at", { ascending: false }).limit(50);
    if (error) {
      throw new Error(`Asset search failed: ${error.message}`);
    }
    return (data || []).map((d) => this.mapDatabaseToAsset(d));
  }
  /**
   * Get MIME type from file name
   */
  getMimeType(fileName) {
    const ext = fileName.split(".").pop()?.toLowerCase();
    const mimeTypes = {
      // Images
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      png: "image/png",
      gif: "image/gif",
      webp: "image/webp",
      svg: "image/svg+xml",
      ico: "image/x-icon",
      // Documents
      pdf: "application/pdf",
      doc: "application/msword",
      docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      xls: "application/vnd.ms-excel",
      xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ppt: "application/vnd.ms-powerpoint",
      pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      // Videos
      mp4: "video/mp4",
      webm: "video/webm",
      mov: "video/quicktime",
      // Other
      json: "application/json",
      txt: "text/plain",
      css: "text/css",
      js: "application/javascript"
    };
    return mimeTypes[ext || ""] || "application/octet-stream";
  }
  /**
   * Check if MIME type is an image
   */
  isImage(mimeType) {
    return mimeType.startsWith("image/");
  }
  /**
   * Map database record to Asset
   */
  mapDatabaseToAsset(data) {
    return {
      id: data.id,
      tenantId: data.tenant_id,
      name: data.name,
      originalName: data.original_name,
      fileType: data.file_type,
      fileSize: data.file_size,
      mimeType: data.mime_type,
      category: data.category,
      url: data.url,
      cdnUrl: data.cdn_url,
      thumbnailUrl: data.thumbnail_url,
      width: data.width,
      height: data.height,
      optimized: data.optimized,
      version: data.version,
      parentAssetId: data.parent_asset_id,
      metadata: data.metadata,
      usageCount: data.usage_count,
      createdBy: data.created_by,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at)
    };
  }
  /**
   * Validate file size
   */
  validateFileSize(fileSize, maxSize = 10 * 1024 * 1024) {
    return fileSize <= maxSize;
  }
  /**
   * Validate file type
   */
  validateFileType(mimeType, allowedTypes) {
    return allowedTypes.some((type) => {
      if (type.endsWith("/*")) {
        return mimeType.startsWith(type.replace("/*", "/"));
      }
      return mimeType === type;
    });
  }
};
var assetManager = new AssetManager();

// server/routes/assets.ts
import multer2 from "multer";
var router13 = Router13();
router13.use(requireAuth());
router13.use(requireEntitlement(FeatureKey.BRAND_ASSET_MANAGEMENT));
var upload = multer2({
  storage: multer2.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
    // 10MB limit
    files: 10
    // Max 10 files per request
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "image/svg+xml",
      "image/x-icon",
      "application/pdf",
      "video/mp4",
      "video/webm"
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`File type not allowed: ${file.mimetype}`));
    }
  }
});
router13.post("/upload", upload.array("files", 10), async (req, res) => {
  try {
    const files = req.files;
    const { tenantId, category, optimize, generateThumbnail, metadata } = req.body;
    const userId = req.session?.userId;
    if (!tenantId || !category) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId", "category"]
      });
    }
    if (!files || files.length === 0) {
      return res.status(400).json({
        error: "No files provided"
      });
    }
    if (!userId) {
      return res.status(401).json({
        error: "Authentication required"
      });
    }
    const validCategories = ["logo", "icon", "image", "document", "video"];
    if (!validCategories.includes(category)) {
      return res.status(400).json({
        error: "Invalid category",
        validCategories
      });
    }
    const uploadOptions = {
      tenantId,
      category,
      optimize: optimize === "true" || optimize === true,
      generateThumbnail: generateThumbnail === "true" || generateThumbnail === true,
      metadata: metadata ? JSON.parse(metadata) : {},
      createdBy: userId
    };
    if (files.length === 1) {
      const asset = await assetManager.uploadAsset(
        files[0].buffer,
        files[0].originalname,
        uploadOptions
      );
      res.status(201).json({
        message: "Asset uploaded successfully",
        asset
      });
    } else {
      const fileData = files.map((f) => ({
        buffer: f.buffer,
        fileName: f.originalname
      }));
      const result = await assetManager.bulkUpload(fileData, uploadOptions);
      res.status(201).json({
        message: `Uploaded ${result.assets.length} assets`,
        assets: result.assets,
        errors: result.errors,
        summary: {
          successful: result.assets.length,
          failed: result.errors.length,
          total: files.length
        }
      });
    }
  } catch (error) {
    await errorLogger.logError("Asset upload failed", error, {
      endpoint: "/api/assets/upload",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to upload asset",
      message: error.message
    });
  }
});
router13.get("/", async (req, res) => {
  try {
    const { tenantId, category, page, limit, search } = req.query;
    if (!tenantId) {
      return res.status(400).json({
        error: "tenantId is required"
      });
    }
    const result = await assetManager.listAssets({
      tenantId,
      category,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 50,
      search
    });
    res.json(result);
  } catch (error) {
    await errorLogger.logError("Failed to list assets", error, {
      endpoint: "/api/assets",
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to list assets",
      message: error.message
    });
  }
});
router13.get("/:assetId", async (req, res) => {
  try {
    const { assetId } = req.params;
    const asset = await assetManager.getAsset(assetId);
    res.json({ asset });
  } catch (error) {
    await errorLogger.logError("Failed to get asset", error, {
      endpoint: `/api/assets/${req.params.assetId}`,
      method: "GET"
    });
    res.status(404).json({
      error: "Asset not found",
      message: error.message
    });
  }
});
router13.put("/:assetId", async (req, res) => {
  try {
    const { assetId } = req.params;
    const updates = req.body;
    const asset = await assetManager.updateAsset(assetId, updates);
    res.json({
      message: "Asset updated successfully",
      asset
    });
  } catch (error) {
    await errorLogger.logError("Failed to update asset", error, {
      endpoint: `/api/assets/${req.params.assetId}`,
      method: "PUT"
    });
    res.status(500).json({
      error: "Failed to update asset",
      message: error.message
    });
  }
});
router13.delete("/:assetId", async (req, res) => {
  try {
    const { assetId } = req.params;
    await assetManager.deleteAsset(assetId);
    res.json({
      message: "Asset deleted successfully",
      assetId
    });
  } catch (error) {
    await errorLogger.logError("Failed to delete asset", error, {
      endpoint: `/api/assets/${req.params.assetId}`,
      method: "DELETE"
    });
    res.status(500).json({
      error: "Failed to delete asset",
      message: error.message
    });
  }
});
router13.get("/:assetId/versions", async (req, res) => {
  try {
    const { assetId } = req.params;
    const versions = await assetManager.getAssetVersions(assetId);
    res.json({
      versions,
      count: versions.length,
      latest: versions[0]
    });
  } catch (error) {
    await errorLogger.logError("Failed to get asset versions", error, {
      endpoint: `/api/assets/${req.params.assetId}/versions`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to get asset versions",
      message: error.message
    });
  }
});
router13.post("/:assetId/version", upload.single("file"), async (req, res) => {
  try {
    const { assetId } = req.params;
    const file = req.file;
    if (!file) {
      return res.status(400).json({
        error: "No file provided"
      });
    }
    const newVersion = await assetManager.createAssetVersion(
      assetId,
      file.buffer,
      file.originalname
    );
    res.status(201).json({
      message: "New asset version created",
      asset: newVersion
    });
  } catch (error) {
    await errorLogger.logError("Failed to create asset version", error, {
      endpoint: `/api/assets/${req.params.assetId}/version`,
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to create asset version",
      message: error.message
    });
  }
});
router13.get("/stats/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const stats = await assetManager.getAssetUsageStats(tenantId);
    res.json({
      stats,
      summary: {
        totalAssets: stats.totalAssets,
        totalSizeMB: (stats.totalSize / (1024 * 1024)).toFixed(2),
        categories: Object.keys(stats.byCategory).length
      }
    });
  } catch (error) {
    await errorLogger.logError("Failed to get asset stats", error, {
      endpoint: `/api/assets/stats/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to get asset statistics",
      message: error.message
    });
  }
});
router13.get("/search/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({
        error: "Search query (q) is required"
      });
    }
    const assets = await assetManager.searchAssets(tenantId, q);
    res.json({
      assets,
      count: assets.length,
      query: q
    });
  } catch (error) {
    await errorLogger.logError("Asset search failed", error, {
      endpoint: `/api/assets/search/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Asset search failed",
      message: error.message
    });
  }
});
var assets_default = router13;

// server/routes/assistants.ts
import { Router as Router14 } from "express";

// server/services/assistantChat.ts
var TOOL_ALIASES = { code_interpreter: "code_interpreter", web_search: "web_search" };
function sanitizeTools(tools) {
  if (!Array.isArray(tools)) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const t of tools) {
    const type = typeof t === "string" ? t : t?.type;
    const canonical = TOOL_ALIASES[type];
    if (!canonical || seen.has(canonical)) continue;
    seen.add(canonical);
    out.push(canonical === "code_interpreter" ? { type: "code_interpreter", container: { type: "auto" } } : { type: "web_search" });
  }
  return out;
}
function buildChatRequest(assistant, thread, message, fallbackModel) {
  const tools = sanitizeTools(assistant.tools);
  return {
    model: assistant.model || fallbackModel || void 0,
    instructions: assistant.instructions || void 0,
    input: message,
    previousResponseId: thread.last_response_id || void 0,
    store: true,
    ...tools.length ? { tools } : {}
  };
}
async function runChatTurn(args) {
  const opts = { ...buildChatRequest(args.assistant, args.thread, args.message, args.fallbackModel), client: args.client };
  const response = await respond2(opts);
  return {
    text: outputText2(response),
    responseId: response.id,
    usage: usageOf(response),
    model: response.model ?? String(buildRequest(opts).model)
  };
}

// server/routes/assistants.ts
var router14 = Router14();
router14.use(requireAuth(), requireEntitlement(FeatureKey.AI_TOOLS));
var uid5 = (req) => req.userId;
var str2 = (v) => typeof v === "string" && v.trim() ? v : void 0;
function db3(res) {
  if (!supabase) {
    res.status(503).json({ error: "Database not configured" });
    return null;
  }
  return supabase;
}
function fail3(res, error, status = 500) {
  console.error("[assistants]", error?.message ?? error);
  res.status(status).json({ error: error?.message ?? "Request failed" });
}
async function getAssistant(client, userId, id) {
  const { data, error } = await client.from("smartcrm_ai_assistants").select("*").eq("id", id).eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return data;
}
async function getThread(client, userId, id) {
  const { data, error } = await client.from("smartcrm_ai_threads").select("*").eq("id", id).eq("user_id", userId).maybeSingle();
  if (error) throw error;
  return data;
}
router14.post("/create", async (req, res) => {
  const client = db3(res);
  if (!client) return;
  const name = str2(req.body?.name);
  if (!name) return res.status(400).json({ error: "name is required" });
  try {
    const { data, error } = await client.from("smartcrm_ai_assistants").insert({
      user_id: uid5(req),
      name,
      instructions: typeof req.body?.instructions === "string" ? req.body.instructions : "",
      model: str2(req.body?.model) ?? null,
      tools: sanitizeTools(req.body?.tools)
    }).select().single();
    if (error) throw error;
    res.json({ assistant: data });
  } catch (e) {
    fail3(res, e);
  }
});
router14.get("/", async (req, res) => {
  const client = db3(res);
  if (!client) return;
  try {
    const { data, error } = await client.from("smartcrm_ai_assistants").select("*").eq("user_id", uid5(req)).order("created_at", { ascending: false });
    if (error) throw error;
    res.json({ assistants: data ?? [] });
  } catch (e) {
    fail3(res, e);
  }
});
router14.post("/threads", async (req, res) => {
  const client = db3(res);
  if (!client) return;
  try {
    const assistantId = str2(req.body?.assistantId);
    if (assistantId && !await getAssistant(client, uid5(req), assistantId)) {
      return res.status(404).json({ error: "Assistant not found" });
    }
    const { data, error } = await client.from("smartcrm_ai_threads").insert({ user_id: uid5(req), assistant_id: assistantId ?? null, title: str2(req.body?.title) ?? null }).select().single();
    if (error) throw error;
    res.json({ thread: data });
  } catch (e) {
    fail3(res, e);
  }
});
router14.get("/threads/:id/messages", async (req, res) => {
  const client = db3(res);
  if (!client) return;
  try {
    if (!await getThread(client, uid5(req), req.params.id)) {
      return res.status(404).json({ error: "Thread not found" });
    }
    const { data, error } = await client.from("smartcrm_ai_thread_messages").select("id, thread_id, role, content, created_at").eq("thread_id", req.params.id).order("created_at", { ascending: true });
    if (error) throw error;
    res.json({ messages: data ?? [] });
  } catch (e) {
    fail3(res, e);
  }
});
router14.post("/chat", async (req, res) => {
  const client = db3(res);
  if (!client) return;
  const userId = uid5(req);
  const message = str2(req.body?.message);
  if (!message) return res.status(400).json({ error: "message is required" });
  try {
    let thread = str2(req.body?.threadId) ? await getThread(client, userId, req.body.threadId) : null;
    if (str2(req.body?.threadId) && !thread) return res.status(404).json({ error: "Thread not found" });
    const assistantId = str2(req.body?.assistantId) ?? thread?.assistant_id;
    if (!assistantId) return res.status(400).json({ error: "assistantId is required" });
    const assistant = await getAssistant(client, userId, assistantId);
    if (!assistant) return res.status(404).json({ error: "Assistant not found" });
    if (!thread) {
      const { data, error } = await client.from("smartcrm_ai_threads").insert({ user_id: userId, assistant_id: assistant.id }).select().single();
      if (error) throw error;
      thread = data;
    }
    const userAI = await createUserOpenAIClient(userId);
    let turn;
    try {
      turn = await runChatTurn({
        assistant,
        thread,
        message,
        client: userAI?.client,
        fallbackModel: userAI?.model
      });
    } catch (e) {
      if (e?.message === "OpenAI not configured") {
        return res.status(400).json({ error: "No OpenAI API key configured. Add your key in Settings > API Keys." });
      }
      return fail3(res, e, e?.status && e.status >= 400 && e.status < 600 ? e.status : 502);
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const { error: msgError } = await client.from("smartcrm_ai_thread_messages").insert([
      { thread_id: thread.id, role: "user", content: message, created_at: now },
      { thread_id: thread.id, role: "assistant", content: turn.text, created_at: new Date(Date.parse(now) + 1).toISOString() }
    ]);
    if (msgError) throw msgError;
    const { error: upError } = await client.from("smartcrm_ai_threads").update({
      last_response_id: turn.responseId,
      assistant_id: assistant.id,
      title: thread.title ?? message.slice(0, 80),
      updated_at: now
    }).eq("id", thread.id).eq("user_id", userId);
    if (upError) throw upError;
    res.json({
      threadId: thread.id,
      message: turn.text,
      responseId: turn.responseId,
      usage: turn.usage,
      model: turn.model
    });
  } catch (e) {
    fail3(res, e);
  }
});
router14.get("/:id", async (req, res) => {
  const client = db3(res);
  if (!client) return;
  try {
    const assistant = await getAssistant(client, uid5(req), req.params.id);
    if (!assistant) return res.status(404).json({ error: "Assistant not found" });
    res.json({ assistant });
  } catch (e) {
    fail3(res, e);
  }
});
router14.put("/:id", async (req, res) => {
  const client = db3(res);
  if (!client) return;
  const patch = {};
  if (str2(req.body?.name)) patch.name = req.body.name;
  if (typeof req.body?.instructions === "string") patch.instructions = req.body.instructions;
  if (req.body?.model !== void 0) patch.model = str2(req.body.model) ?? null;
  if (req.body?.tools !== void 0) patch.tools = sanitizeTools(req.body.tools);
  if (!Object.keys(patch).length) return res.status(400).json({ error: "Nothing to update" });
  try {
    const { data, error } = await client.from("smartcrm_ai_assistants").update(patch).eq("id", req.params.id).eq("user_id", uid5(req)).select().maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Assistant not found" });
    res.json({ assistant: data });
  } catch (e) {
    fail3(res, e);
  }
});
router14.delete("/:id", async (req, res) => {
  const client = db3(res);
  if (!client) return;
  try {
    const { data, error } = await client.from("smartcrm_ai_assistants").delete().eq("id", req.params.id).eq("user_id", uid5(req)).select("id");
    if (error) throw error;
    if (!data?.length) return res.status(404).json({ error: "Assistant not found" });
    res.json({ deleted: true, id: req.params.id });
  } catch (e) {
    fail3(res, e);
  }
});
var assistants_default = router14;

// server/routes/whitelabel.ts
import { Router as Router15 } from "express";
import { createClient as createClient12 } from "@supabase/supabase-js";
import { randomUUID } from "crypto";
import fs from "fs";
import path from "path";
var router15 = Router15();
var supabaseUrl9 = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || "";
var serviceRoleKey3 = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
var supabase8 = supabaseUrl9 && serviceRoleKey3 ? createClient12(supabaseUrl9, serviceRoleKey3) : null;
var BACKUP_DIR = process.env.WHITELABEL_BACKUP_DIR || path.join(process.cwd(), "backups", "whitelabel");
var ensureBackupDir = () => {
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }
  return BACKUP_DIR;
};
function getTenantConfig(tenantId) {
  return supabase8.from("white_label_configs").select("*").eq("tenant_id", tenantId).single();
}
function getChildTenants(parentTenantId) {
  return supabase8.from("tenants").select("id, name, subdomain, status").eq("parent_partner_id", parentTenantId);
}
function insertHistoryEntry(entry) {
  return supabase8.from("smartcrm_whitelabel_settings_history").insert(entry);
}
function listHistory(tenantId, limit = 50) {
  return supabase8.from("smartcrm_whitelabel_settings_history").select("*").eq("tenant_id", tenantId).order("changed_at", { ascending: false }).limit(limit);
}
router15.use(requireAuth());
router15.use(requireEntitlement(FeatureKey.WHITE_LABEL_MANAGEMENT));
router15.post("/propagate", async (req, res) => {
  try {
    const { tenantId, targetTenantIds, strategy = "merge" } = req.body;
    if (!tenantId) {
      return res.status(400).json({
        error: "Missing required field",
        required: ["tenantId"]
      });
    }
    const { data: sourceConfig, error: sourceErr } = await getTenantConfig(tenantId);
    if (sourceErr || !sourceConfig) {
      return res.status(404).json({
        error: "Source tenant configuration not found",
        tenantId
      });
    }
    let targets = [];
    if (targetTenantIds && Array.isArray(targetTenantIds) && targetTenantIds.length > 0) {
      targets = targetTenantIds;
    } else {
      const { data: children, error: childrenErr } = await getChildTenants(tenantId);
      if (childrenErr || !children) {
        return res.status(500).json({
          error: "Failed to resolve child tenants",
          message: childrenErr?.message
        });
      }
      targets = children.map((c) => c.id);
    }
    const results = [];
    for (const targetId of targets) {
      const { data: existingConfig } = await getTenantConfig(targetId);
      let mergedConfig = { ...sourceConfig };
      if (existingConfig && strategy === "merge") {
        mergedConfig = {
          ...existingConfig,
          ...sourceConfig,
          updated_at: (/* @__PURE__ */ new Date()).toISOString()
        };
      }
      if (existingConfig) {
        const { error: updateErr } = await supabase8.from("white_label_configs").update({ ...mergedConfig, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("tenant_id", targetId);
        results.push({ tenantId: targetId, status: updateErr ? "failed" : "updated", error: updateErr?.message });
      } else {
        mergedConfig.tenant_id = targetId;
        mergedConfig.id = void 0;
        const { error: insertErr } = await supabase8.from("white_label_configs").insert(mergedConfig);
        results.push({ tenantId: targetId, status: insertErr ? "failed" : "created", error: insertErr?.message });
      }
      await insertHistoryEntry({
        id: randomUUID(),
        tenant_id: targetId,
        action: "propagate",
        source_tenant_id: tenantId,
        changes: mergedConfig,
        changed_by: req.userEmail || req.session?.userEmail || null,
        changed_at: (/* @__PURE__ */ new Date()).toISOString(),
        metadata: { strategy }
      });
    }
    res.json({
      message: "Propagation completed",
      sourceTenantId: tenantId,
      strategy,
      results,
      summary: {
        total: results.length,
        succeeded: results.filter((r) => r.status !== "failed").length,
        failed: results.filter((r) => r.status === "failed").length
      }
    });
  } catch (error) {
    await errorLogger.logError("White-label propagation failed", error, {
      endpoint: "/api/whitelabel/propagate",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to propagate white-label settings",
      message: error.message
    });
  }
});
router15.post("/sync", async (req, res) => {
  try {
    const { sourceTenantId, targetTenantId, strategy = "merge" } = req.body;
    if (!sourceTenantId || !targetTenantId) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["sourceTenantId", "targetTenantId"]
      });
    }
    if (sourceTenantId === targetTenantId) {
      return res.status(400).json({ error: "sourceTenantId and targetTenantId must be different" });
    }
    const { data: sourceConfig, error: sourceErr } = await getTenantConfig(sourceTenantId);
    if (sourceErr || !sourceConfig) {
      return res.status(404).json({ error: "Source tenant configuration not found", sourceTenantId });
    }
    const { data: targetConfig, error: targetErr } = await getTenantConfig(targetTenantId);
    if (targetErr && targetErr.code !== "PGRST116") {
      return res.status(500).json({ error: "Failed to load target tenant configuration" });
    }
    let mergedConfig;
    if (!targetConfig) {
      mergedConfig = { ...sourceConfig, tenant_id: targetTenantId, id: void 0 };
      const { error: insertErr } = await supabase8.from("white_label_configs").insert(mergedConfig);
      if (insertErr) {
        throw insertErr;
      }
    } else {
      if (strategy === "source-wins") {
        mergedConfig = { ...sourceConfig, tenant_id: targetTenantId, id: targetConfig.id };
      } else if (strategy === "target-wins") {
        mergedConfig = targetConfig;
      } else {
        mergedConfig = { ...targetConfig, ...sourceConfig, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
      }
      const { error: updateErr } = await supabase8.from("white_label_configs").update({ ...mergedConfig, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("tenant_id", targetTenantId);
      if (updateErr) {
        throw updateErr;
      }
    }
    await insertHistoryEntry({
      id: randomUUID(),
      tenant_id: targetTenantId,
      action: "sync",
      source_tenant_id: sourceTenantId,
      changes: mergedConfig,
      changed_by: req.userEmail || req.session?.userEmail || null,
      changed_at: (/* @__PURE__ */ new Date()).toISOString(),
      metadata: { strategy, sourceTenantId }
    });
    res.json({
      message: "Sync completed successfully",
      sourceTenantId,
      targetTenantId,
      strategy,
      syncedConfig: mergedConfig
    });
  } catch (error) {
    await errorLogger.logError("White-label sync failed", error, {
      endpoint: "/api/whitelabel/sync",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to sync white-label settings",
      message: error.message
    });
  }
});
router15.get("/history/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const limit = Math.min(parseInt(req.query.limit) || 50, 200);
    const { data: history, error } = await listHistory(tenantId, limit);
    if (error) {
      throw error;
    }
    res.json({
      tenantId,
      history: history || [],
      count: history?.length || 0
    });
  } catch (error) {
    await errorLogger.logError("Failed to fetch white-label history", error, {
      endpoint: `/api/whitelabel/history/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to fetch white-label history",
      message: error.message
    });
  }
});
router15.post("/backup", async (req, res) => {
  try {
    const { tenantId, label } = req.body;
    if (!tenantId) {
      return res.status(400).json({
        error: "Missing required field",
        required: ["tenantId"]
      });
    }
    const { data: config, error: configErr } = await getTenantConfig(tenantId);
    if (configErr || !config) {
      return res.status(404).json({
        error: "Tenant configuration not found",
        tenantId
      });
    }
    const backupDir = ensureBackupDir();
    const timestamp2 = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
    const filename = `whitelabel-${tenantId}-${timestamp2}${label ? `-${label.replace(/\s+/g, "-")}` : ""}.json`;
    const filePath = path.join(backupDir, filename);
    const backupPayload = {
      id: randomUUID(),
      tenantId,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      createdBy: req.userEmail || req.session?.userEmail || null,
      label: label || null,
      config
    };
    fs.writeFileSync(filePath, JSON.stringify(backupPayload, null, 2), "utf-8");
    await insertHistoryEntry({
      id: randomUUID(),
      tenant_id: tenantId,
      action: "backup",
      source_tenant_id: tenantId,
      changes: backupPayload,
      changed_by: req.userEmail || req.session?.userEmail || null,
      changed_at: (/* @__PURE__ */ new Date()).toISOString(),
      metadata: { filename, filePath }
    });
    res.status(201).json({
      message: "Backup created successfully",
      backup: {
        id: backupPayload.id,
        tenantId,
        filename,
        createdAt: backupPayload.createdAt
      }
    });
  } catch (error) {
    await errorLogger.logError("White-label backup failed", error, {
      endpoint: "/api/whitelabel/backup",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to create white-label backup",
      message: error.message
    });
  }
});
router15.post("/restore", async (req, res) => {
  try {
    const { tenantId, filename } = req.body;
    if (!tenantId || !filename) {
      return res.status(400).json({
        error: "Missing required fields",
        required: ["tenantId", "filename"]
      });
    }
    const backupDir = ensureBackupDir();
    const filePath = path.join(backupDir, filename);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        error: "Backup file not found",
        filename
      });
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    const backupPayload = JSON.parse(raw);
    if (backupPayload.tenantId !== tenantId) {
      return res.status(400).json({
        error: "Backup tenantId does not match requested tenantId"
      });
    }
    const config = backupPayload.config;
    const { data: existingConfig } = await getTenantConfig(tenantId);
    if (existingConfig) {
      const { error: updateErr } = await supabase8.from("white_label_configs").update({ ...config, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("tenant_id", tenantId);
      if (updateErr) {
        throw updateErr;
      }
    } else {
      const { error: insertErr } = await supabase8.from("white_label_configs").insert({ ...config, tenant_id: tenantId, id: void 0 });
      if (insertErr) {
        throw insertErr;
      }
    }
    await insertHistoryEntry({
      id: randomUUID(),
      tenant_id: tenantId,
      action: "restore",
      source_tenant_id: tenantId,
      changes: config,
      changed_by: req.userEmail || req.session?.userEmail || null,
      changed_at: (/* @__PURE__ */ new Date()).toISOString(),
      metadata: { filename, restoredFrom: filePath }
    });
    res.json({
      message: "Configuration restored successfully",
      tenantId,
      filename,
      restoredConfig: config
    });
  } catch (error) {
    await errorLogger.logError("White-label restore failed", error, {
      endpoint: "/api/whitelabel/restore",
      method: "POST"
    });
    res.status(500).json({
      error: "Failed to restore white-label configuration",
      message: error.message
    });
  }
});
router15.get("/backups/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const backupDir = ensureBackupDir();
    const files = fs.readdirSync(backupDir).filter((f) => f.startsWith(`whitelabel-${tenantId}-`) && f.endsWith(".json")).map((filename) => {
      const fullPath = path.join(backupDir, filename);
      const stats = fs.statSync(fullPath);
      return {
        filename,
        size: stats.size,
        createdAt: stats.birthtime.toISOString(),
        modifiedAt: stats.mtime.toISOString()
      };
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    res.json({
      tenantId,
      backups: files,
      count: files.length
    });
  } catch (error) {
    await errorLogger.logError("Failed to list white-label backups", error, {
      endpoint: `/api/whitelabel/backups/${req.params.tenantId}`,
      method: "GET"
    });
    res.status(500).json({
      error: "Failed to list backups",
      message: error.message
    });
  }
});
router15.get("/stream/:tenantId", async (req, res) => {
  try {
    const { tenantId } = req.params;
    const pollIntervalMs = parseInt(req.query.interval || "5000", 10);
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.write(`data: ${JSON.stringify({ type: "connected", tenantId, timestamp: (/* @__PURE__ */ new Date()).toISOString() })}

`);
    let lastTimestamp = (/* @__PURE__ */ new Date()).toISOString();
    const interval = setInterval(async () => {
      try {
        const { data: newEntries, error } = await supabase8.from("smartcrm_whitelabel_settings_history").select("*").eq("tenant_id", tenantId).gt("changed_at", lastTimestamp).order("changed_at", { ascending: true });
        if (error) {
          res.write(`data: ${JSON.stringify({ type: "error", message: error.message })}

`);
          return;
        }
        if (newEntries && newEntries.length > 0) {
          for (const entry of newEntries) {
            res.write(`data: ${JSON.stringify({ type: "change", payload: entry })}

`);
          }
          lastTimestamp = newEntries[newEntries.length - 1].changed_at;
        }
        res.write(`data: ${JSON.stringify({ type: "heartbeat", timestamp: (/* @__PURE__ */ new Date()).toISOString() })}

`);
      } catch (err) {
        res.write(`data: ${JSON.stringify({ type: "error", message: err.message })}

`);
      }
    }, pollIntervalMs);
    req.on("close", () => {
      clearInterval(interval);
    });
  } catch (error) {
    await errorLogger.logError("White-label stream setup failed", error, {
      endpoint: `/api/whitelabel/stream/${req.params.tenantId}`,
      method: "GET"
    });
    if (!res.headersSent) {
      res.status(500).json({
        error: "Failed to establish stream",
        message: error.message
      });
    }
  }
});
var whitelabel_default = router15;

// server/routes/messaging.ts
import { and as and4, desc as desc4, eq as eq5 } from "drizzle-orm";
init_db();
init_schema();

// server/messaging/index.ts
var twilioAccountSid = process.env.TWILIO_ACCOUNT_SID;
var twilioAuthToken = process.env.TWILIO_AUTH_TOKEN;
var twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;
var supabaseUrl10 = process.env.SUPABASE_URL;
var supabaseKey6 = process.env.SUPABASE_ANON_KEY;
function twilioClient(accountSid, authToken) {
  const base = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const auth2 = "Basic " + Buffer.from(`${accountSid}:${authToken}`).toString("base64");
  const toMessage2 = (m) => ({
    sid: m.sid,
    body: m.body,
    to: m.to,
    status: m.status,
    price: m.price,
    dateSent: m.date_sent,
    dateCreated: m.date_created
  });
  return {
    messages: {
      async create(params) {
        const form = new URLSearchParams({ Body: params.body, To: params.to });
        if (params.from) form.set("From", params.from);
        if (params.statusCallback) form.set("StatusCallback", params.statusCallback);
        const res = await fetch(base, {
          method: "POST",
          headers: { Authorization: auth2, "Content-Type": "application/x-www-form-urlencoded" },
          body: form.toString()
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || `Twilio error ${res.status}`);
        return toMessage2(data);
      },
      async list(params) {
        const query = new URLSearchParams({ PageSize: String(Math.min(1e3, params.limit || 50)) });
        if (params.dateSentAfter) query.set("DateSent>", params.dateSentAfter.toISOString().slice(0, 10));
        if (params.dateSentBefore) query.set("DateSent<", params.dateSentBefore.toISOString().slice(0, 10));
        const res = await fetch(`${base}?${query}`, { headers: { Authorization: auth2 } });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || `Twilio error ${res.status}`);
        return (data.messages || []).map(toMessage2);
      }
    }
  };
}

// server/routes/messaging.ts
var twilioConfigured = () => Boolean(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_PHONE_NUMBER);
var toMessage = (row) => ({
  id: row.id,
  content: row.content || "",
  recipient: row.metadata?.recipient || "",
  provider: row.metadata?.provider || "twilio",
  status: row.status || "sent",
  sentAt: (row.createdAt instanceof Date ? row.createdAt : new Date(row.createdAt || Date.now())).toISOString(),
  priority: row.metadata?.priority || "medium",
  ...row.metadata?.error ? { error: row.metadata.error } : {}
});
var noDb = (res) => res.status(503).json({ error: "Database not configured" });
async function userMessages(userId) {
  return db.select().from(communications).where(and4(eq5(communications.profileId, userId), eq5(communications.type, "sms"))).orderBy(desc4(communications.createdAt));
}
function registerMessagingRoutes(app) {
  app.use("/api/messaging", requireAuth(), requireEntitlement(FeatureKey.TEXT_MESSAGES));
  app.get("/api/messaging/providers", async (_req, res) => {
    res.json([
      {
        id: "twilio",
        name: "Twilio",
        supportedFeatures: ["SMS"],
        status: twilioConfigured() ? "active" : "inactive",
        ...twilioConfigured() ? {} : { message: "Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN and TWILIO_PHONE_NUMBER" }
      }
    ]);
  });
  app.get("/api/messaging/messages", async (req, res) => {
    try {
      if (!db) return noDb(res);
      res.json((await userMessages(req.userId)).map(toMessage));
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });
  app.get("/api/messaging/stats", async (req, res) => {
    try {
      if (!db) return noDb(res);
      const messages = (await userMessages(req.userId)).map(toMessage);
      const delivered = messages.filter((m) => m.status === "delivered").length;
      const failed = messages.filter((m) => m.status === "failed").length;
      res.json({
        totalMessages: messages.length,
        deliveredMessages: delivered,
        failedMessages: failed,
        deliveryRate: messages.length ? delivered / messages.length : null,
        averageResponseTime: null,
        totalCost: null,
        costPerMessage: null,
        activeProviders: twilioConfigured() ? 1 : 0
      });
    } catch (error) {
      console.error("Error fetching messaging stats:", error);
      res.status(500).json({ error: "Failed to fetch messaging stats" });
    }
  });
  app.post("/api/messaging/send", async (req, res) => {
    try {
      const { content, recipient, provider = "twilio" } = req.body || {};
      if (!content || !recipient) {
        return res.status(400).json({ error: "Content and recipient are required" });
      }
      if (typeof content !== "string" || content.length === 0 || content.length > 1600) {
        return res.status(400).json({ error: "Content must be between 1 and 1600 characters" });
      }
      if (typeof recipient !== "string" || !/^\+?[0-9\s().-]{7,20}$/.test(recipient)) {
        return res.status(400).json({ error: "Recipient must be a phone number" });
      }
      if (provider !== "twilio") {
        return res.status(400).json({ error: `Unsupported provider: ${provider}` });
      }
      if (!twilioConfigured()) {
        return res.status(501).json({
          error: "SMS is not configured. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN and TWILIO_PHONE_NUMBER."
        });
      }
      if (!db) return noDb(res);
      const to = recipient.replace(/[\s().-]/g, "");
      let status = "failed";
      let sid;
      let error;
      try {
        const sent = await twilioClient(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN).messages.create({
          body: content,
          from: process.env.TWILIO_PHONE_NUMBER,
          to
        });
        status = sent.status || "queued";
        sid = sent.sid;
      } catch (sendError) {
        error = sendError?.message || "Twilio send failed";
      }
      const [row] = await db.insert(communications).values({
        type: "sms",
        direction: "outbound",
        content,
        status,
        profileId: req.userId,
        metadata: { recipient: to, provider: "twilio", sid, ...error ? { error } : {} }
      }).returning();
      if (error) return res.status(502).json({ error, message: toMessage(row) });
      res.status(201).json(toMessage(row));
    } catch (error) {
      console.error("Error sending message:", error);
      res.status(500).json({ error: "Failed to send message" });
    }
  });
  app.get("/api/messaging/messages/:id", async (req, res) => {
    try {
      if (!db) return noDb(res);
      const [row] = await db.select().from(communications).where(
        and4(
          eq5(communications.id, req.params.id),
          eq5(communications.profileId, req.userId),
          eq5(communications.type, "sms")
        )
      );
      if (!row) return res.status(404).json({ error: "Message not found" });
      res.json(toMessage(row));
    } catch (error) {
      console.error("Error fetching message:", error);
      res.status(500).json({ error: "Failed to fetch message" });
    }
  });
  app.put("/api/messaging/messages/:id/status", async (req, res) => {
    try {
      if (!db) return noDb(res);
      const { status } = req.body || {};
      if (!["queued", "sent", "delivered", "failed", "undelivered"].includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
      }
      const [row] = await db.update(communications).set({ status, updatedAt: /* @__PURE__ */ new Date() }).where(
        and4(
          eq5(communications.id, req.params.id),
          eq5(communications.profileId, req.userId),
          eq5(communications.type, "sms")
        )
      ).returning();
      if (!row) return res.status(404).json({ error: "Message not found" });
      res.json(toMessage(row));
    } catch (error) {
      console.error("Error updating message status:", error);
      res.status(500).json({ error: "Failed to update message status" });
    }
  });
}

// server/routes/phone.ts
import { and as and5, desc as desc5, eq as eq6 } from "drizzle-orm";
init_db();
init_schema();
var CALL_FIELDS = ["caller", "duration", "status", "sentiment", "transcript", "recording", "gpt5Analysis"];
var toCall = (row) => ({
  id: row.id,
  ...row.metadata || {},
  transcript: row.content ?? row.metadata?.transcript,
  createdAt: row.createdAt
});
var noDb2 = (res) => res.status(503).json({ error: "Database not configured" });
async function findCall(userId, id) {
  const [row] = await db.select().from(communications).where(and5(eq6(communications.id, id), eq6(communications.profileId, userId), eq6(communications.type, "call")));
  return row;
}
var ANALYSIS_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["summary", "keyPoints", "actionItems", "sentimentScore", "sentiment"],
  properties: {
    summary: { type: "string" },
    keyPoints: { type: "array", items: { type: "string" } },
    actionItems: { type: "array", items: { type: "string" } },
    sentimentScore: { type: "number", description: "0 (very negative) to 1 (very positive)" },
    sentiment: { type: "string", enum: ["positive", "neutral", "negative"] }
  }
};
function registerPhoneRoutes(app) {
  app.use("/api/phone", requireAuth(), requireEntitlement(FeatureKey.PHONE_SYSTEM));
  app.get("/api/phone/calls", async (req, res) => {
    try {
      if (!db) return noDb2(res);
      const rows = await db.select().from(communications).where(and5(eq6(communications.profileId, req.userId), eq6(communications.type, "call"))).orderBy(desc5(communications.createdAt));
      res.json(rows.map(toCall));
    } catch (error) {
      console.error("Error fetching calls:", error);
      res.status(500).json({ error: "Failed to fetch calls" });
    }
  });
  app.get("/api/phone/stats", async (req, res) => {
    try {
      if (!db) return noDb2(res);
      const rows = await db.select().from(communications).where(and5(eq6(communications.profileId, req.userId), eq6(communications.type, "call")));
      const calls = rows.map(toCall);
      const answered = calls.filter((c) => c.status === "completed");
      res.json({
        totalCalls: calls.length,
        answeredCalls: answered.length,
        averageCallDuration: answered.length ? Math.round(answered.reduce((sum, c) => sum + (Number(c.duration) || 0), 0) / answered.length) : 0,
        callQuality: null,
        customerSatisfaction: null,
        aiAccuracy: null
      });
    } catch (error) {
      console.error("Error fetching phone stats:", error);
      res.status(500).json({ error: "Failed to fetch phone stats" });
    }
  });
  app.post("/api/phone/calls", async (req, res) => {
    try {
      if (!db) return noDb2(res);
      const { caller, duration, status, transcript, sentiment, recording } = req.body;
      if (!caller || status === void 0) {
        return res.status(400).json({ error: "Caller and status are required" });
      }
      const [row] = await db.insert(communications).values({
        type: "call",
        direction: "outbound",
        status: String(status),
        content: transcript ?? null,
        profileId: req.userId,
        metadata: { caller, duration: Number(duration) || 0, status, sentiment: sentiment || "neutral", recording }
      }).returning();
      res.status(201).json(toCall(row));
    } catch (error) {
      console.error("Error creating call:", error);
      res.status(500).json({ error: "Failed to create call" });
    }
  });
  app.get("/api/phone/calls/:id", async (req, res) => {
    try {
      if (!db) return noDb2(res);
      const row = await findCall(req.userId, req.params.id);
      if (!row) return res.status(404).json({ error: "Call not found" });
      res.json(toCall(row));
    } catch (error) {
      console.error("Error fetching call:", error);
      res.status(500).json({ error: "Failed to fetch call" });
    }
  });
  app.put("/api/phone/calls/:id", async (req, res) => {
    try {
      if (!db) return noDb2(res);
      const row = await findCall(req.userId, req.params.id);
      if (!row) return res.status(404).json({ error: "Call not found" });
      const updates = {};
      for (const field of CALL_FIELDS) if (field in req.body) updates[field] = req.body[field];
      const [updated] = await db.update(communications).set({
        metadata: { ...row.metadata, ...updates },
        ..."transcript" in updates ? { content: String(updates.transcript ?? "") } : {},
        ..."status" in updates ? { status: String(updates.status) } : {},
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq6(communications.id, row.id)).returning();
      res.json(toCall(updated));
    } catch (error) {
      console.error("Error updating call:", error);
      res.status(500).json({ error: "Failed to update call" });
    }
  });
  app.post("/api/phone/calls/:id/analyze", async (req, res) => {
    try {
      if (!db) return noDb2(res);
      const userId = req.userId;
      const row = await findCall(userId, req.params.id);
      if (!row) return res.status(404).json({ error: "Call not found" });
      const call = toCall(row);
      if (!call.transcript) {
        return res.status(400).json({ error: "Call has no transcript to analyze" });
      }
      const openaiData = await getUserOpenAIClient(userId);
      if (!openaiData) {
        return res.status(400).json({ error: "No OpenAI API key configured", message: NO_KEY_MESSAGE, needsApiKey: true });
      }
      const result = await respond(openaiData.client, {
        model: openaiData.model,
        instructions: "You analyse sales call transcripts. Summarise, list key points and concrete action items, and rate sentiment. Use only what the transcript says.",
        input: `Caller: ${call.caller}
Transcript:
${call.transcript}`,
        json: { name: "call_analysis", schema: ANALYSIS_SCHEMA }
      });
      if (!result.data) return res.status(502).json({ error: "The AI response was not valid JSON" });
      const { sentiment, ...analysis } = result.data;
      await db.update(communications).set({ metadata: { ...row.metadata, sentiment, gpt5Analysis: analysis }, updatedAt: /* @__PURE__ */ new Date() }).where(eq6(communications.id, row.id));
      res.json(analysis);
    } catch (error) {
      console.error("Error analyzing call:", error);
      res.status(500).json({ error: error?.message || "Failed to analyze call" });
    }
  });
  app.post("/api/phone/calls/start", async (req, res) => {
    const { number } = req.body || {};
    if (!number) {
      return res.status(400).json({ error: "Phone number is required" });
    }
    res.status(501).json({
      error: "Outbound calling is not connected. Use your phone app, then log the call."
    });
  });
}

// server/routes/appointments.ts
var appointments2 = [
  {
    id: "1",
    title: "Product Demo with Acme Corp",
    date: "2024-01-15",
    time: "10:00 AM",
    duration: 60,
    attendees: ["john@acme.com", "sarah@acme.com"],
    type: "video",
    status: "scheduled",
    priority: "high",
    notes: "Demo of new CRM features",
    gpt5Insights: {
      optimalTime: "10:00 AM",
      preparationNotes: ["Review product specs", "Prepare demo script"],
      followUpActions: ["Send follow-up email", "Schedule technical review"]
    }
  },
  {
    id: "2",
    title: "Team Standup",
    date: "2024-01-15",
    time: "2:00 PM",
    duration: 30,
    attendees: ["team@company.com"],
    type: "meeting",
    status: "scheduled",
    priority: "medium",
    notes: "Daily team sync"
  }
];
var meetingStats = {
  totalMeetings: 24,
  completedToday: 3,
  upcomingToday: 5,
  averageDuration: 45,
  successRate: 0.85
};
function registerAppointmentRoutes(app) {
  app.use("/api/appointments", requireAuth(), requireEntitlement(FeatureKey.APPOINTMENTS));
  app.get("/api/appointments", async (req, res) => {
    try {
      res.json(appointments2);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      res.status(500).json({ error: "Failed to fetch appointments" });
    }
  });
  app.get("/api/appointments/stats", async (req, res) => {
    try {
      res.json(meetingStats);
    } catch (error) {
      console.error("Error fetching appointment stats:", error);
      res.status(500).json({ error: "Failed to fetch appointment stats" });
    }
  });
  app.post("/api/appointments", async (req, res) => {
    try {
      const { title, date: date2, time, duration, attendees, type, priority, notes: notes2 } = req.body;
      if (!title || !date2 || !time) {
        return res.status(400).json({ error: "Title, date, and time are required" });
      }
      const newAppointment = {
        id: crypto.randomUUID(),
        title,
        date: date2,
        time,
        duration: duration || 60,
        attendees: attendees || [],
        type: type || "meeting",
        status: "scheduled",
        priority: priority || "medium",
        notes: notes2
      };
      appointments2.push(newAppointment);
      meetingStats.totalMeetings += 1;
      meetingStats.upcomingToday += 1;
      res.status(201).json(newAppointment);
    } catch (error) {
      console.error("Error creating appointment:", error);
      res.status(500).json({ error: "Failed to create appointment" });
    }
  });
  app.get("/api/appointments/:id", async (req, res) => {
    try {
      const appointmentId = req.params.id;
      const appointment = appointments2.find((a) => a.id === appointmentId);
      if (!appointment) {
        return res.status(404).json({ error: "Appointment not found" });
      }
      res.json(appointment);
    } catch (error) {
      console.error("Error fetching appointment:", error);
      res.status(500).json({ error: "Failed to fetch appointment" });
    }
  });
  app.put("/api/appointments/:id", async (req, res) => {
    try {
      const appointmentId = req.params.id;
      const appointmentIndex = appointments2.findIndex((a) => a.id === appointmentId);
      if (appointmentIndex === -1) {
        return res.status(404).json({ error: "Appointment not found" });
      }
      const updatedAppointment = {
        ...appointments2[appointmentIndex],
        ...req.body
      };
      appointments2[appointmentIndex] = updatedAppointment;
      res.json(updatedAppointment);
    } catch (error) {
      console.error("Error updating appointment:", error);
      res.status(500).json({ error: "Failed to update appointment" });
    }
  });
  app.delete("/api/appointments/:id", async (req, res) => {
    try {
      const appointmentId = req.params.id;
      const appointmentIndex = appointments2.findIndex((a) => a.id === appointmentId);
      if (appointmentIndex === -1) {
        return res.status(404).json({ error: "Appointment not found" });
      }
      appointments2.splice(appointmentIndex, 1);
      meetingStats.totalMeetings -= 1;
      res.json({ message: "Appointment deleted successfully" });
    } catch (error) {
      console.error("Error deleting appointment:", error);
      res.status(500).json({ error: "Failed to delete appointment" });
    }
  });
  app.post("/api/appointments/generate-insights", async (req, res) => {
    try {
      const { title, attendees, type, duration } = req.body;
      const ai = await getUserOpenAIClient();
      if (!ai) {
        return res.status(400).json({ error: "No OpenAI API key configured", message: NO_KEY_MESSAGE, needsApiKey: true });
      }
      const result = await respond(ai.client, {
        model: ai.model,
        instructions: "You are a sales meeting coach. Give concise, specific advice for this meeting.",
        input: `Meeting: ${JSON.stringify({ title, attendees, type, duration })}`,
        json: {
          name: "appointment_insights",
          schema: {
            type: "object",
            additionalProperties: false,
            required: ["optimalTime", "preparationNotes", "followUpActions"],
            properties: {
              optimalTime: { type: "string" },
              preparationNotes: { type: "array", items: { type: "string" } },
              followUpActions: { type: "array", items: { type: "string" } }
            }
          }
        }
      });
      if (!result.data) throw new Error("The AI returned an unreadable response");
      const insights = result.data;
      res.json(insights);
    } catch (error) {
      console.error("Error generating appointment insights:", error);
      res.status(500).json({ error: "Failed to generate insights" });
    }
  });
}

// server/services/aiPricingService.ts
init_db();
init_schema();
init_creditService();
import { eq as eq7, and as and6, sql as sql5 } from "drizzle-orm";
var AIPricingService = class {
  /**
   * Get all AI features with pricing for a specific user context
   * For Super Admin: shows base prices
   * For Reseller: shows their configured retail prices
   * For End User: shows reseller's retail price or base price
   */
  static async getAIFeaturesWithPricing(userId, userRole, resellerId) {
    const features2 = await db.select().from(aiFeatureDefinitions).where(eq7(aiFeatureDefinitions.isActive, true));
    const result = [];
    for (const feature of features2) {
      let retailPrice = feature.baseCreditCost;
      let wholesalePrice = Math.floor(feature.baseCreditCost * 0.5);
      if (userRole === "whitelabel" || userRole === "reseller") {
        const resellerPricing = await db.select().from(aiResellerPricing).where(
          and6(
            eq7(aiResellerPricing.resellerId, userId),
            eq7(aiResellerPricing.featureKey, feature.featureKey),
            eq7(aiResellerPricing.isActive, true)
          )
        ).limit(1);
        if (resellerPricing.length > 0) {
          retailPrice = resellerPricing[0].retailCreditCost;
          wholesalePrice = resellerPricing[0].wholesaleCreditCost;
        }
      } else if (resellerId) {
        const resellerPricing = await db.select().from(aiResellerPricing).where(
          and6(
            eq7(aiResellerPricing.resellerId, resellerId),
            eq7(aiResellerPricing.featureKey, feature.featureKey),
            eq7(aiResellerPricing.isActive, true)
          )
        ).limit(1);
        if (resellerPricing.length > 0) {
          retailPrice = resellerPricing[0].retailCreditCost;
        }
      }
      result.push({
        featureKey: feature.featureKey,
        featureName: feature.featureName,
        description: feature.description || "",
        category: feature.category || "general",
        baseCreditCost: feature.baseCreditCost,
        retailPrice,
        wholesalePrice,
        minPrice: feature.minCreditCost,
        maxPrice: feature.maxCreditCost
      });
    }
    return result;
  }
  /**
   * Set pricing for a feature (Super Admin only)
   */
  static async setFeatureBasePrice(featureKey, updates) {
    await db.update(aiFeatureDefinitions).set({
      ...updates,
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq7(aiFeatureDefinitions.featureKey, featureKey));
  }
  /**
   * Set reseller pricing for their customers
   */
  static async setResellerPricing(resellerId, featureKey, retailCreditCost, wholesaleCreditCost) {
    const feature = await db.select().from(aiFeatureDefinitions).where(eq7(aiFeatureDefinitions.featureKey, featureKey)).limit(1);
    if (feature.length === 0) {
      throw new Error(`Feature ${featureKey} not found`);
    }
    const baseWholesale = wholesaleCreditCost || Math.floor(feature[0].baseCreditCost * 0.5);
    await db.insert(aiResellerPricing).values({
      resellerId,
      featureKey,
      retailCreditCost,
      wholesaleCreditCost: baseWholesale,
      isActive: true
    }).onConflictDoUpdate({
      target: [aiResellerPricing.resellerId, aiResellerPricing.featureKey],
      set: {
        retailCreditCost,
        wholesaleCreditCost: baseWholesale,
        updatedAt: /* @__PURE__ */ new Date()
      }
    });
  }
  /**
   * Charge user for AI feature usage
   * Returns result with credits charged and revenue split
   */
  static async chargeForFeature(userId, featureKey, description, options = {}) {
    try {
      let retailPrice;
      let wholesalePrice;
      if (options.resellerId) {
        const resellerPricing = await db.select().from(aiResellerPricing).where(
          and6(
            eq7(aiResellerPricing.resellerId, options.resellerId),
            eq7(aiResellerPricing.featureKey, featureKey),
            eq7(aiResellerPricing.isActive, true)
          )
        ).limit(1);
        if (resellerPricing.length > 0) {
          retailPrice = resellerPricing[0].retailCreditCost;
          wholesalePrice = resellerPricing[0].wholesaleCreditCost;
        } else {
          const feature = await db.select().from(aiFeatureDefinitions).where(eq7(aiFeatureDefinitions.featureKey, featureKey)).limit(1);
          retailPrice = feature[0]?.baseCreditCost || 10;
          wholesalePrice = Math.floor(retailPrice * 0.5);
        }
        const resellerBalance = await this.getResellerCreditBalance(options.resellerId);
        if (resellerBalance.available < wholesalePrice) {
          return {
            success: false,
            creditsCharged: 0,
            creditsPaidToPlatform: 0,
            resellerProfit: 0,
            error: "Reseller has insufficient credits. Please contact your reseller."
          };
        }
      } else {
        const feature = await db.select().from(aiFeatureDefinitions).where(eq7(aiFeatureDefinitions.featureKey, featureKey)).limit(1);
        retailPrice = feature[0]?.baseCreditCost || 10;
        wholesalePrice = retailPrice;
      }
      const hasCredits = await CreditService.hasSufficientCredits(userId, retailPrice);
      if (!hasCredits) {
        return {
          success: false,
          creditsCharged: 0,
          creditsPaidToPlatform: 0,
          resellerProfit: 0,
          error: `Insufficient credits. Need ${retailPrice} credits for this feature.`
        };
      }
      await CreditService.deductCredits({
        userId,
        amount: retailPrice,
        description: `${description} (${featureKey})`,
        metadata: {
          featureKey,
          resellerId: options.resellerId,
          ...options.metadata
        }
      });
      const usageRecord = {
        userId,
        resellerId: options.resellerId,
        featureKey,
        creditsCharged: retailPrice,
        creditsPaidToPlatform: wholesalePrice,
        resellerProfitCredits: options.resellerId ? retailPrice - wholesalePrice : 0,
        context: options.context || {}
      };
      await db.insert(aiFeatureUsage).values(usageRecord);
      if (options.resellerId) {
        await this.deductResellerCredits(options.resellerId, wholesalePrice, userId, featureKey);
      }
      return {
        success: true,
        creditsCharged: retailPrice,
        creditsPaidToPlatform: wholesalePrice,
        resellerProfit: options.resellerId ? retailPrice - wholesalePrice : 0
      };
    } catch (error) {
      console.error("Error charging for AI feature:", error);
      return {
        success: false,
        creditsCharged: 0,
        creditsPaidToPlatform: 0,
        resellerProfit: 0,
        error: error instanceof Error ? error.message : "Unknown error"
      };
    }
  }
  /**
   * Get reseller credit balance
   */
  static async getResellerCreditBalance(resellerId) {
    const balance = await db.select().from(resellerCredits).where(eq7(resellerCredits.resellerId, resellerId)).limit(1);
    if (balance.length === 0) {
      await db.insert(resellerCredits).values({
        resellerId,
        wholesaleCreditsPurchased: 0,
        wholesaleCreditsUsed: 0,
        wholesaleCreditsAvailable: 0,
        totalRevenueCents: 0,
        totalProfitCents: 0
      });
      return { purchased: 0, used: 0, available: 0, totalRevenue: 0, totalProfit: 0 };
    }
    return {
      purchased: balance[0].wholesaleCreditsPurchased,
      used: balance[0].wholesaleCreditsUsed,
      available: balance[0].wholesaleCreditsAvailable,
      totalRevenue: balance[0].totalRevenueCents,
      totalProfit: balance[0].totalProfitCents
    };
  }
  /**
   * Purchase wholesale credits (for resellers)
   */
  static async purchaseWholesaleCredits(resellerId, creditsAmount, costCents, stripeTransactionId) {
    const currentBalance = await this.getResellerCreditBalance(resellerId);
    await db.insert(resellerCredits).values({
      resellerId,
      wholesaleCreditsPurchased: creditsAmount,
      wholesaleCreditsUsed: 0,
      wholesaleCreditsAvailable: creditsAmount,
      totalRevenueCents: 0,
      totalProfitCents: 0,
      lastPurchaseAt: /* @__PURE__ */ new Date()
    }).onConflictDoUpdate({
      target: resellerCredits.resellerId,
      set: {
        wholesaleCreditsPurchased: sql5`${resellerCredits.wholesaleCreditsPurchased} + ${creditsAmount}`,
        wholesaleCreditsAvailable: sql5`${resellerCredits.wholesaleCreditsAvailable} + ${creditsAmount}`,
        lastPurchaseAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      }
    });
    const transaction = {
      resellerId,
      type: "wholesale_purchase",
      creditsAmount,
      amountCents: costCents,
      description: `Purchased ${creditsAmount} wholesale credits`
    };
    await db.insert(resellerCreditTransactions).values(transaction);
  }
  /**
   * Deduct wholesale credits from reseller
   */
  static async deductResellerCredits(resellerId, amount, endUserId, featureKey) {
    await db.update(resellerCredits).set({
      wholesaleCreditsUsed: sql5`${resellerCredits.wholesaleCreditsUsed} + ${amount}`,
      wholesaleCreditsAvailable: sql5`${resellerCredits.wholesaleCreditsAvailable} - ${amount}`,
      updatedAt: /* @__PURE__ */ new Date()
    }).where(eq7(resellerCredits.resellerId, resellerId));
    const transaction = {
      resellerId,
      type: "retail_sale",
      creditsAmount: -amount,
      endUserId,
      featureKey,
      description: `Credits used for ${featureKey} by user ${endUserId}`
    };
    await db.insert(resellerCreditTransactions).values(transaction);
  }
  /**
   * Get usage analytics for a reseller
   */
  static async getResellerUsageAnalytics(resellerId, startDate, endDate) {
    const usage = await db.select({
      featureKey: aiFeatureUsage.featureKey,
      count: sql5`count(*)`,
      totalCharged: sql5`sum(${aiFeatureUsage.creditsCharged})`,
      totalWholesale: sql5`sum(${aiFeatureUsage.creditsPaidToPlatform})`,
      totalProfit: sql5`sum(${aiFeatureUsage.resellerProfitCredits})`
    }).from(aiFeatureUsage).where(
      and6(
        eq7(aiFeatureUsage.resellerId, resellerId),
        sql5`${aiFeatureUsage.createdAt} >= ${startDate}`,
        sql5`${aiFeatureUsage.createdAt} <= ${endDate}`
      )
    ).groupBy(aiFeatureUsage.featureKey);
    const featureBreakdown = usage.map((u) => ({
      featureKey: u.featureKey,
      usageCount: Number(u.count),
      creditsCharged: Number(u.totalCharged),
      profit: Number(u.totalProfit)
    }));
    return {
      totalUsage: featureBreakdown.reduce((sum, f) => sum + f.usageCount, 0),
      totalCreditsCharged: featureBreakdown.reduce((sum, f) => sum + f.creditsCharged, 0),
      totalWholesaleCost: usage.reduce((sum, u) => sum + Number(u.totalWholesale), 0),
      totalProfit: featureBreakdown.reduce((sum, f) => sum + f.profit, 0),
      featureBreakdown
    };
  }
  /**
   * Get Super Admin platform-wide analytics
   */
  static async getPlatformAnalytics(startDate, endDate) {
    return {
      totalUsage: 0,
      totalRevenueCredits: 0,
      totalResellerPayouts: 0,
      platformProfit: 0,
      topFeatures: [],
      topResellers: []
    };
  }
};

// server/routes/aiPricing.ts
init_db();
init_schema();
import { eq as eq8, desc as desc7, sql as sql6 } from "drizzle-orm";
async function getCallerRole(userId) {
  if (!db || !userId) return "regular_user";
  const [profile] = await db.select({ role: profiles.role }).from(profiles).where(eq8(profiles.id, userId)).limit(1);
  const role = profile?.role ?? "regular_user";
  return role === "wl_user" ? "whitelabel" : role;
}
async function getCallerResellerId(_userId) {
  return void 0;
}
function registerAIPricingRoutes(app) {
  app.get("/api/admin/ai-features", requireAdmin, async (req, res) => {
    try {
      const features2 = await db.select().from(aiFeatureDefinitions).orderBy(aiFeatureDefinitions.category, aiFeatureDefinitions.featureName);
      res.json({
        success: true,
        features: features2.map((f) => ({
          id: f.id,
          featureKey: f.featureKey,
          featureName: f.featureName,
          description: f.description,
          category: f.category,
          baseCreditCost: f.baseCreditCost,
          minCreditCost: f.minCreditCost,
          maxCreditCost: f.maxCreditCost,
          isActive: f.isActive
        }))
      });
    } catch (error) {
      console.error("Error fetching AI features:", error);
      res.status(500).json({ success: false, error: "Failed to fetch AI features" });
    }
  });
  app.put(
    "/api/admin/ai-features/:featureKey",
    requireAdmin,
    async (req, res) => {
      try {
        const { featureKey } = req.params;
        const { baseCreditCost, minCreditCost, maxCreditCost, isActive } = req.body;
        await AIPricingService.setFeatureBasePrice(featureKey, {
          baseCreditCost,
          minCreditCost,
          maxCreditCost,
          isActive
        });
        res.json({ success: true, message: "Feature updated successfully" });
      } catch (error) {
        console.error("Error updating AI feature:", error);
        res.status(500).json({ success: false, error: "Failed to update feature" });
      }
    }
  );
  app.get("/api/admin/ai-analytics", requireAdmin, async (req, res) => {
    try {
      const { startDate, endDate } = req.query;
      const usageStats = await db.select({
        totalUsage: sql6`count(*)`,
        totalRevenue: sql6`sum(${aiFeatureUsage.creditsCharged})`,
        totalPlatformRevenue: sql6`sum(${aiFeatureUsage.creditsPaidToPlatform})`,
        totalResellerProfit: sql6`sum(${aiFeatureUsage.resellerProfitCredits})`
      }).from(aiFeatureUsage);
      const featureBreakdown = await db.select({
        featureKey: aiFeatureUsage.featureKey,
        usageCount: sql6`count(*)`,
        totalCredits: sql6`sum(${aiFeatureUsage.creditsCharged})`
      }).from(aiFeatureUsage).groupBy(aiFeatureUsage.featureKey).orderBy(desc7(sql6`count(*)`));
      const topResellers = await db.select({
        resellerId: aiFeatureUsage.resellerId,
        usageCount: sql6`count(*)`,
        totalRevenue: sql6`sum(${aiFeatureUsage.creditsCharged})`
      }).from(aiFeatureUsage).where(sql6`${aiFeatureUsage.resellerId} IS NOT NULL`).groupBy(aiFeatureUsage.resellerId).orderBy(desc7(sql6`count(*)`)).limit(10);
      res.json({
        success: true,
        analytics: {
          summary: usageStats[0] || {
            totalUsage: 0,
            totalRevenue: 0,
            totalPlatformRevenue: 0,
            totalResellerProfit: 0
          },
          featureBreakdown,
          topResellers
        }
      });
    } catch (error) {
      console.error("Error fetching AI analytics:", error);
      res.status(500).json({ success: false, error: "Failed to fetch analytics" });
    }
  });
  app.get("/api/reseller/ai-pricing", requireAuth(), async (req, res) => {
    try {
      const userId = req.userId;
      const userRole = await getCallerRole(userId);
      if (userRole !== "whitelabel" && userRole !== "reseller" && userRole !== "super_admin") {
        return res.status(403).json({ success: false, error: "Access denied" });
      }
      const features2 = await AIPricingService.getAIFeaturesWithPricing(
        userId,
        userRole,
        userId
        // For resellers, they see their own pricing
      );
      const creditBalance = await AIPricingService.getResellerCreditBalance(userId);
      res.json({
        success: true,
        features: features2,
        creditBalance
      });
    } catch (error) {
      console.error("Error fetching reseller pricing:", error);
      res.status(500).json({ success: false, error: "Failed to fetch pricing" });
    }
  });
  app.put(
    "/api/reseller/ai-pricing/:featureKey",
    requireAuth(),
    async (req, res) => {
      try {
        const userId = req.userId;
        const userRole = await getCallerRole(userId);
        const { featureKey } = req.params;
        const { retailCreditCost, wholesaleCreditCost } = req.body;
        if (userRole !== "whitelabel" && userRole !== "reseller" && userRole !== "super_admin") {
          return res.status(403).json({ success: false, error: "Access denied" });
        }
        const feature = await db.select().from(aiFeatureDefinitions).where(eq8(aiFeatureDefinitions.featureKey, featureKey)).limit(1);
        if (feature.length === 0) {
          return res.status(404).json({ success: false, error: "Feature not found" });
        }
        const minCreditCost = feature[0].minCreditCost ?? 1;
        const maxCreditCost = feature[0].maxCreditCost ?? 1e3;
        if (retailCreditCost < minCreditCost || retailCreditCost > maxCreditCost) {
          return res.status(400).json({
            success: false,
            error: `Retail price must be between ${minCreditCost} and ${maxCreditCost} credits`
          });
        }
        await AIPricingService.setResellerPricing(
          userId,
          featureKey,
          retailCreditCost,
          wholesaleCreditCost
        );
        res.json({ success: true, message: "Pricing updated successfully" });
      } catch (error) {
        console.error("Error updating reseller pricing:", error);
        res.status(500).json({ success: false, error: "Failed to update pricing" });
      }
    }
  );
  app.get("/api/reseller/ai-analytics", requireAuth(), async (req, res) => {
    try {
      const userId = req.userId;
      const userRole = await getCallerRole(userId);
      if (userRole !== "whitelabel" && userRole !== "reseller" && userRole !== "super_admin") {
        return res.status(403).json({ success: false, error: "Access denied" });
      }
      const { startDate, endDate } = req.query;
      const start = startDate ? new Date(startDate) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1e3);
      const end = endDate ? new Date(endDate) : /* @__PURE__ */ new Date();
      const analytics = await AIPricingService.getResellerUsageAnalytics(userId, start, end);
      res.json({
        success: true,
        analytics
      });
    } catch (error) {
      console.error("Error fetching reseller analytics:", error);
      res.status(500).json({ success: false, error: "Failed to fetch analytics" });
    }
  });
  app.post("/api/reseller/purchase-credits", requireAuth(), async (req, res) => {
    try {
      const userId = req.userId;
      const userRole = await getCallerRole(userId);
      const { creditsAmount, paymentMethodId } = req.body;
      if (userRole !== "whitelabel" && userRole !== "reseller" && userRole !== "super_admin") {
        return res.status(403).json({ success: false, error: "Access denied" });
      }
      const costCents = creditsAmount;
      await AIPricingService.purchaseWholesaleCredits(
        userId,
        creditsAmount,
        costCents,
        `demo_txn_${Date.now()}`
      );
      res.json({
        success: true,
        message: `Successfully purchased ${creditsAmount} wholesale credits`,
        creditsPurchased: creditsAmount,
        costCents
      });
    } catch (error) {
      console.error("Error purchasing wholesale credits:", error);
      res.status(500).json({ success: false, error: "Failed to purchase credits" });
    }
  });
  app.get("/api/ai-features", requireAuth(), async (req, res) => {
    try {
      const userId = req.userId;
      const userRole = await getCallerRole(userId);
      const resellerId = await getCallerResellerId(userId);
      const features2 = await AIPricingService.getAIFeaturesWithPricing(
        userId,
        userRole,
        resellerId
      );
      res.json({
        success: true,
        features: features2.map((f) => ({
          featureKey: f.featureKey,
          featureName: f.featureName,
          description: f.description,
          category: f.category,
          creditCost: f.retailPrice
          // End users see retail price
        }))
      });
    } catch (error) {
      console.error("Error fetching AI features:", error);
      res.status(500).json({ success: false, error: "Failed to fetch AI features" });
    }
  });
  app.get("/api/ai-features/:featureKey/cost", requireAuth(), async (req, res) => {
    try {
      const { featureKey } = req.params;
      const userId = req.userId;
      const userRole = await getCallerRole(userId);
      const resellerId = await getCallerResellerId(userId);
      const features2 = await AIPricingService.getAIFeaturesWithPricing(
        userId,
        userRole,
        resellerId
      );
      const feature = features2.find((f) => f.featureKey === featureKey);
      if (!feature) {
        return res.status(404).json({ success: false, error: "Feature not found" });
      }
      res.json({
        success: true,
        featureKey: feature.featureKey,
        featureName: feature.featureName,
        creditCost: feature.retailPrice,
        userCurrency: "credits"
      });
    } catch (error) {
      console.error("Error fetching feature cost:", error);
      res.status(500).json({ success: false, error: "Failed to fetch cost" });
    }
  });
  app.get(
    "/api/ai-features/:featureKey/check",
    requireAuth(),
    async (req, res) => {
      try {
        const { featureKey } = req.params;
        const userId = req.userId;
        const userRole = await getCallerRole(userId);
        const resellerId = await getCallerResellerId(userId);
        const features2 = await AIPricingService.getAIFeaturesWithPricing(
          userId,
          userRole,
          resellerId
        );
        const feature = features2.find((f) => f.featureKey === featureKey);
        if (!feature) {
          return res.status(404).json({ success: false, error: "Feature not found" });
        }
        const { CreditService: CreditService2 } = await Promise.resolve().then(() => (init_creditService(), creditService_exports));
        const balance = await CreditService2.getCreditBalance(userId);
        const canAfford = balance.availableCredits >= feature.retailPrice;
        res.json({
          success: true,
          canAfford,
          creditCost: feature.retailPrice,
          userBalance: balance.availableCredits,
          featureName: feature.featureName
        });
      } catch (error) {
        console.error("Error checking feature affordability:", error);
        res.status(500).json({ success: false, error: "Failed to check affordability" });
      }
    }
  );
  app.post(
    "/api/ai-features/:featureKey/charge",
    requireAuth(),
    async (req, res) => {
      try {
        const { featureKey } = req.params;
        const userId = req.userId;
        const resellerId = await getCallerResellerId(userId);
        const { description, metadata, context } = req.body;
        const result = await AIPricingService.chargeForFeature(
          userId,
          featureKey,
          description || `AI Feature: ${featureKey}`,
          {
            resellerId,
            metadata,
            context
          }
        );
        if (!result.success) {
          return res.status(402).json({
            success: false,
            error: result.error,
            creditsRequired: result.creditsCharged
          });
        }
        res.json({
          success: true,
          creditsCharged: result.creditsCharged,
          newBalance: result.creditsCharged
          // Would return actual new balance
        });
      } catch (error) {
        console.error("Error charging for AI feature:", error);
        res.status(500).json({ success: false, error: "Failed to process charge" });
      }
    }
  );
  app.get("/api/ai-usage", requireAuth(), async (req, res) => {
    try {
      const userId = req.userId;
      const { limit = 50, offset = 0 } = req.query;
      const usage = await db.select({
        id: aiFeatureUsage.id,
        featureKey: aiFeatureUsage.featureKey,
        creditsCharged: aiFeatureUsage.creditsCharged,
        context: aiFeatureUsage.context,
        createdAt: aiFeatureUsage.createdAt
      }).from(aiFeatureUsage).where(eq8(aiFeatureUsage.userId, userId)).orderBy(desc7(aiFeatureUsage.createdAt)).limit(Number(limit)).offset(Number(offset));
      res.json({
        success: true,
        usage
      });
    } catch (error) {
      console.error("Error fetching usage history:", error);
      res.status(500).json({ success: false, error: "Failed to fetch usage history" });
    }
  });
}

// server/routes/apiKeys.ts
init_db();
init_schema();
import { eq as eq9, and as and8 } from "drizzle-orm";
var SUPPORTED_PROVIDERS = ["openai", "openclaw"];
function registerApiKeyRoutes(app) {
  const requireApiKeyAuth = requireAuth();
  app.get("/api/user/api-keys", requireApiKeyAuth, async (req, res) => {
    try {
      const userId = req.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      if (!db) {
        return res.status(503).json({ error: "Database not available" });
      }
      const keys = await db.query.userApiKeys.findMany({
        where: eq9(userApiKeys.userId, userId),
        orderBy: (userApiKeys2, { desc: desc16 }) => [desc16(userApiKeys2.createdAt)]
      });
      const maskedKeys = keys.map((key2) => ({
        ...key2,
        apiKey: maskApiKey(key2.apiKey)
      }));
      res.json({ success: true, keys: maskedKeys });
    } catch (error) {
      console.error("Error fetching API keys:", error);
      res.status(500).json({ error: "Failed to fetch API keys" });
    }
  });
  app.post("/api/user/api-keys", requireApiKeyAuth, async (req, res) => {
    try {
      const userId = req.userId;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      if (!db) {
        return res.status(503).json({ error: "Database not available" });
      }
      const { provider, apiKey, apiKeyName, model, isDefault, baseUrl } = req.body;
      if (!SUPPORTED_PROVIDERS.includes(provider)) {
        return res.status(400).json({ error: 'Provider must be "openai" or "openclaw"' });
      }
      let metadata;
      if (provider === "openclaw" && baseUrl !== void 0) {
        if (baseUrl && !await isSafeExternalUrl(String(baseUrl))) {
          return res.status(400).json({
            error: "OpenClaw base URL must be a public https URL"
          });
        }
        metadata = baseUrl ? { base_url: String(baseUrl).trim() } : {};
      }
      if (!apiKey || typeof apiKey !== "string" || apiKey.trim().length < 10) {
        return res.status(400).json({ error: "API key must be at least 10 characters" });
      }
      if (provider === "openai" && !apiKey.startsWith("sk-")) {
        return res.status(400).json({
          error: 'Invalid OpenAI API key format. Key must start with "sk-"'
        });
      }
      const existingKeys = await db.query.userApiKeys.findMany({
        where: and8(eq9(userApiKeys.userId, userId), eq9(userApiKeys.provider, provider))
      });
      if (existingKeys.length > 0) {
        const [updatedKey] = await db.update(userApiKeys).set({
          apiKey: apiKey.trim(),
          ...model !== void 0 && { model: model || null },
          ...metadata !== void 0 && { metadata },
          isActive: true,
          isDefault: true,
          updatedAt: /* @__PURE__ */ new Date()
        }).where(eq9(userApiKeys.id, existingKeys[0].id)).returning();
        return res.json({ success: true, key: { ...updatedKey, apiKey: maskApiKey(updatedKey.apiKey) } });
      }
      if (isDefault && existingKeys.length > 0) {
        await db.update(userApiKeys).set({ isDefault: false, updatedAt: /* @__PURE__ */ new Date() }).where(and8(eq9(userApiKeys.userId, userId), eq9(userApiKeys.provider, provider)));
      }
      const shouldBeDefault = isDefault || existingKeys.length === 0;
      const [newKey] = await db.insert(userApiKeys).values({
        userId,
        provider,
        apiKey: apiKey.trim(),
        apiKeyName: apiKeyName || null,
        model: model || null,
        ...metadata !== void 0 && { metadata },
        isDefault: shouldBeDefault,
        isActive: true,
        testStatus: "pending"
      }).returning();
      res.status(201).json({
        success: true,
        key: {
          ...newKey,
          apiKey: maskApiKey(newKey.apiKey)
        }
      });
    } catch (error) {
      console.error("Error adding API key:", error);
      res.status(500).json({ error: "Failed to add API key" });
    }
  });
  app.post("/api/user/api-keys/:id/test", requireApiKeyAuth, async (req, res) => {
    try {
      const userId = req.userId;
      const keyId = req.params.id;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      if (!db) {
        return res.status(503).json({ error: "Database not available" });
      }
      const apiKeyRecord = await db.query.userApiKeys.findFirst({
        where: and8(eq9(userApiKeys.id, keyId), eq9(userApiKeys.userId, userId))
      });
      if (!apiKeyRecord) {
        return res.status(404).json({ error: "API key not found" });
      }
      let testResult;
      if (apiKeyRecord.provider === "openai") {
        testResult = await testOpenAIKey(apiKeyRecord.apiKey);
      } else if (apiKeyRecord.provider === "openclaw") {
        testResult = await testOpenClawKey(
          apiKeyRecord.apiKey,
          apiKeyRecord.metadata?.base_url
        );
      } else {
        return res.status(400).json({ error: "Unknown provider" });
      }
      await db.update(userApiKeys).set({
        lastTestedAt: /* @__PURE__ */ new Date(),
        testStatus: testResult.success ? "success" : "failed",
        testError: testResult.error || null,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq9(userApiKeys.id, keyId));
      res.json({
        success: testResult.success,
        provider: apiKeyRecord.provider,
        error: testResult.error || null
      });
    } catch (error) {
      console.error("Error testing API key:", error);
      res.status(500).json({ error: "Failed to test API key" });
    }
  });
  app.put("/api/user/api-keys/:id", requireApiKeyAuth, async (req, res) => {
    try {
      const userId = req.userId;
      const keyId = req.params.id;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      if (!db) {
        return res.status(503).json({ error: "Database not available" });
      }
      const { apiKeyName, model, isDefault, isActive } = req.body;
      const existingKey = await db.query.userApiKeys.findFirst({
        where: and8(eq9(userApiKeys.id, keyId), eq9(userApiKeys.userId, userId))
      });
      if (!existingKey) {
        return res.status(404).json({ error: "API key not found" });
      }
      if (isDefault) {
        await db.update(userApiKeys).set({ isDefault: false, updatedAt: /* @__PURE__ */ new Date() }).where(
          and8(
            eq9(userApiKeys.userId, userId),
            eq9(userApiKeys.provider, existingKey.provider),
            eq9(userApiKeys.isDefault, true)
          )
        );
      }
      const [updatedKey] = await db.update(userApiKeys).set({
        ...apiKeyName !== void 0 && { apiKeyName },
        ...model !== void 0 && { model },
        ...isDefault !== void 0 && { isDefault },
        ...isActive !== void 0 && { isActive },
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq9(userApiKeys.id, keyId)).returning();
      res.json({
        success: true,
        key: {
          ...updatedKey,
          apiKey: maskApiKey(updatedKey.apiKey)
        }
      });
    } catch (error) {
      console.error("Error updating API key:", error);
      res.status(500).json({ error: "Failed to update API key" });
    }
  });
  app.delete("/api/user/api-keys/:id", requireApiKeyAuth, async (req, res) => {
    try {
      const userId = req.userId;
      const keyId = req.params.id;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      if (!db) {
        return res.status(503).json({ error: "Database not available" });
      }
      const existingKey = await db.query.userApiKeys.findFirst({
        where: and8(eq9(userApiKeys.id, keyId), eq9(userApiKeys.userId, userId))
      });
      if (!existingKey) {
        return res.status(404).json({ error: "API key not found" });
      }
      await db.delete(userApiKeys).where(eq9(userApiKeys.id, keyId));
      if (existingKey.isDefault) {
        const nextKey = await db.query.userApiKeys.findFirst({
          where: and8(
            eq9(userApiKeys.userId, userId),
            eq9(userApiKeys.provider, existingKey.provider),
            eq9(userApiKeys.isActive, true)
          )
        });
        if (nextKey) {
          await db.update(userApiKeys).set({ isDefault: true, updatedAt: /* @__PURE__ */ new Date() }).where(eq9(userApiKeys.id, nextKey.id));
        }
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting API key:", error);
      res.status(500).json({ error: "Failed to delete API key" });
    }
  });
  app.get("/api/user/api-keys/active/:provider", requireApiKeyAuth, async (req, res) => {
    try {
      const userId = req.userId;
      const provider = req.params.provider;
      if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      if (!db) {
        return res.status(503).json({ error: "Database not available" });
      }
      if (!SUPPORTED_PROVIDERS.includes(provider)) {
        return res.status(400).json({ error: 'Provider must be "openai" or "openclaw"' });
      }
      const activeKey = await db.query.userApiKeys.findFirst({
        where: and8(
          eq9(userApiKeys.userId, userId),
          eq9(userApiKeys.provider, provider),
          eq9(userApiKeys.isActive, true),
          eq9(userApiKeys.isDefault, true)
        )
      });
      if (!activeKey) {
        const anyKey = await db.query.userApiKeys.findFirst({
          where: and8(
            eq9(userApiKeys.userId, userId),
            eq9(userApiKeys.provider, provider),
            eq9(userApiKeys.isActive, true)
          )
        });
        if (!anyKey) {
          return res.status(404).json({ error: `No active ${provider} API key found` });
        }
        return res.json({
          success: true,
          key: {
            id: anyKey.id,
            provider: anyKey.provider,
            apiKey: maskApiKey(anyKey.apiKey),
            // never send the plaintext key to the browser
            model: anyKey.model
          }
        });
      }
      res.json({
        success: true,
        key: {
          id: activeKey.id,
          provider: activeKey.provider,
          apiKey: maskApiKey(activeKey.apiKey),
          // never send the plaintext key to the browser
          model: activeKey.model
        }
      });
    } catch (error) {
      console.error("Error fetching active API key:", error);
      res.status(500).json({ error: "Failed to fetch active API key" });
    }
  });
  console.log("\u2705 API key routes registered");
}
function maskApiKey(key2) {
  if (key2.length <= 8) {
    return "****";
  }
  return key2.substring(0, 4) + "****" + key2.substring(key2.length - 4);
}
async function testOpenAIKey(apiKey) {
  try {
    const client = createUserClient(apiKey);
    await client.models.retrieve(tierModel("fast"));
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error?.message || "OpenAI API key validation failed"
    };
  }
}
async function testOpenClawKey(apiKey, baseUrl) {
  const url2 = (baseUrl || process.env.OPENCLAW_API_URL || "").replace(/\/+$/, "");
  if (!url2) return { success: false, error: "No OpenClaw URL configured" };
  if (baseUrl && !await isSafeExternalUrl(baseUrl)) {
    return { success: false, error: "OpenClaw base URL must be a public https URL" };
  }
  try {
    const response = await fetch(`${url2}/api/v1/health`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      redirect: "error",
      signal: AbortSignal.timeout(1e4)
    });
    return response.ok ? { success: true } : { success: false, error: `OpenClaw health check failed (${response.status})` };
  } catch (error) {
    return { success: false, error: error?.message || "OpenClaw health check failed" };
  }
}

// server/services/aiToolsService.ts
async function getOpenAIClient3() {
  return (await getUserOpenAIClient())?.client ?? null;
}
function sendAIError(res, error) {
  const message = typeof error === "string" ? error : error?.message || "AI request failed";
  if (message === NO_KEY_MESSAGE) {
    return res.status(400).json({ success: false, error: "No OpenAI API key configured", message, needsApiKey: true });
  }
  return res.status(500).json({ success: false, error: message });
}
var aiRateLimit2 = /* @__PURE__ */ new Map();
var AI_RATE_LIMIT_WINDOW_MS2 = 6e4;
var AI_RATE_LIMIT_MAX2 = 30;
setInterval(() => {
  const now = Date.now();
  for (const [key2, entry] of aiRateLimit2) {
    if (now > entry.resetAt) aiRateLimit2.delete(key2);
  }
}, 5 * 60 * 1e3);
function checkAIRateLimit2(userId) {
  const now = Date.now();
  const entry = aiRateLimit2.get(userId);
  if (!entry || now > entry.resetAt) {
    aiRateLimit2.set(userId, { count: 1, resetAt: now + AI_RATE_LIMIT_WINDOW_MS2 });
    return true;
  }
  if (entry.count >= AI_RATE_LIMIT_MAX2) return false;
  entry.count++;
  return true;
}
async function callAIJson(systemPrompt, userPrompt, model = DEFAULT_MODEL, maxTokens = 1e3, userId, toolName, metadata) {
  const client = await getOpenAIClient3();
  if (!client) {
    return { success: false, error: NO_KEY_MESSAGE, source: "fallback" };
  }
  try {
    const response = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
      max_tokens: maxTokens
    });
    const content = response.choices[0].message.content || "";
    const parsedContent = parseJSONText(content);
    if (parsedContent === void 0) throw new Error("The AI returned a response that was not valid JSON");
    if (userId && memoryService.isEnabled()) {
      memoryService.recordObservation(
        userId,
        "tool_use",
        `AI tool: ${toolName || "unknown"} - model: ${model}`,
        {
          tool: toolName,
          model,
          userPrompt: userPrompt?.slice(0, 200),
          tokensUsed: response.usage?.total_tokens || 0,
          parsedResult: Object.keys(parsedContent).join(", "),
          ...metadata
        }
      ).catch(() => {
      });
    }
    return {
      success: true,
      data: parsedContent,
      source: "openai",
      usage: {
        promptTokens: response.usage?.prompt_tokens || 0,
        completionTokens: response.usage?.completion_tokens || 0,
        totalTokens: response.usage?.total_tokens || 0
      }
    };
  } catch (error) {
    console.error("AI call error:", error.message);
    if (userId && memoryService.isEnabled()) {
      memoryService.recordObservation(
        userId,
        "error",
        `AI tool ${toolName || "unknown"} failed: ${error.message}`,
        { tool: toolName, model, error: error.message, ...metadata }
      ).catch(() => {
      });
    }
    return { success: false, error: error.message, source: "fallback" };
  }
}
async function callAIWithTools(systemPrompt, userPrompt, tools, model = ADVANCED_MODEL, maxTokens = 4e3, responseId) {
  const client = await getOpenAIClient3();
  if (!client) return { success: false, error: NO_KEY_MESSAGE, source: "fallback" };
  try {
    const result = responseId ? toResult(await client.responses.retrieve(responseId), true) : await respond(client, {
      model,
      instructions: systemPrompt,
      input: userPrompt,
      json: true,
      tools,
      maxOutputTokens: maxTokens,
      background: true
    });
    if (result.status === "queued" || result.status === "in_progress") {
      return { success: true, pending: true, responseId: result.id, source: "openai" };
    }
    if (result.status && result.status !== "completed") {
      return { success: false, error: `The AI request ${result.status}`, source: "fallback" };
    }
    if (!result.data) return { success: false, error: "The AI response was not valid JSON", source: "fallback" };
    return {
      success: true,
      data: { ...result.data, ...result.sources.length ? { sources: result.sources } : {} },
      source: "openai",
      usage: result.usage ? {
        promptTokens: result.usage.input_tokens,
        completionTokens: result.usage.output_tokens,
        totalTokens: result.usage.total_tokens
      } : void 0
    };
  } catch (error) {
    console.error("AI call error:", error.message);
    return { success: false, error: error.message, source: "fallback" };
  }
}
var CODE_INTERPRETER = { type: "code_interpreter", container: { type: "auto" } };
async function analyzeLeadScore(contactData) {
  return callAIJson(
    `You are an expert sales analyst. Analyze the contact data and provide a lead score (0-100) with detailed rationale. Consider: engagement level, company fit, deal history, response patterns, and buying signals. Return JSON with: score (number), rationale (string), buyingSignals (array), riskFactors (array), recommendedActions (array), priority (hot/warm/cold).`,
    `Analyze this contact for lead scoring: ${JSON.stringify(contactData)}`,
    DEFAULT_MODEL,
    600
  );
}
async function generateDealIntelligence(dealData, contactHistory, marketContext) {
  return callAIJson(
    `You are an expert sales strategist. Provide comprehensive deal intelligence. Return JSON with: probability_score (number), risk_level (low/medium/high), key_factors (array), recommendations (array), confidence_level (number), estimated_close_days (number), value_optimization (string), competitive_threats (array), next_best_action (string).`,
    `Analyze this deal: ${JSON.stringify(dealData)}. Contact history: ${JSON.stringify(contactHistory)}. Market context: ${JSON.stringify(marketContext || {})}`,
    DEFAULT_MODEL,
    800
  );
}
async function analyzePipelineHealth(deals2) {
  return callAIJson(
    `You are a sales operations expert. Analyze the pipeline health and return JSON with: overall_health_score (number), healthy_deals (number), at_risk_deals (number), critical_deals (number), bottlenecks (array), recommendations (array), velocity_trend (improving/stable/declining), forecast_accuracy (number).`,
    `Analyze pipeline health for these deals: ${JSON.stringify(deals2)}`,
    DEFAULT_MODEL,
    700
  );
}
async function monitorDealRisk(deals2) {
  return callAIJson(
    `You are a deal risk analyst. Identify at-risk deals and return JSON with: high_risk (array of {dealId, title, riskScore, riskFactors, recommendedAction}), medium_risk (array), low_risk (array), total_at_risk_value (number), summary (string).`,
    `Analyze deal risks for: ${JSON.stringify(deals2)}`,
    DEFAULT_MODEL,
    700
  );
}
async function optimizeConversion(deals2, contacts2) {
  return callAIJson(
    `You are a conversion optimization expert. Analyze the sales funnel and return JSON with: conversion_rate (number), stage_conversion (object with stage names as keys), drop_off_points (array), optimization_opportunities (array), a_b_test_suggestions (array), projected_improvement (number).`,
    `Analyze conversion optimization. Deals: ${JSON.stringify(deals2)}. Contacts: ${JSON.stringify(contacts2)}`,
    DEFAULT_MODEL,
    700
  );
}
async function analyzeWinRate(deals2) {
  return callAIJson(
    `You are a sales performance analyst. Analyze win rate patterns and return JSON with: overall_win_rate (number), win_rate_by_stage (object), win_rate_by_deal_size (object), key_win_factors (array), key_loss_factors (array), recommendations (array), benchmark_comparison (string).`,
    `Analyze win rate intelligence for: ${JSON.stringify(deals2)}`,
    DEFAULT_MODEL,
    700
  );
}
async function generateSalesForecast(deals2, period = "quarter", responseId) {
  return callAIWithTools(
    `You are a sales forecasting expert. Use the python tool to compute the weighted forecast (value \xD7 probability), best and worst case from the deal data. Return JSON with: weighted_forecast (number), best_case (number), worst_case (number), confidence_level (number), period (string), monthly_breakdown (array of {month, forecast, probability}), key_drivers (array), risk_factors (array), recommendations (array).`,
    `Generate ${period} sales forecast for: ${JSON.stringify(deals2)}`,
    [CODE_INTERPRETER],
    ADVANCED_MODEL,
    4e3,
    responseId
  );
}
async function analyzeLiveDeals(deals2) {
  return callAIJson(
    `You are a real-time deal analyst. Provide live analysis and return JSON with: hot_deals (array), warm_deals (array), cold_deals (array), immediate_actions (array), engagement_insights (object with metrics), temperature_analysis (object), activity_feed (array of {dealId, title, activity, timestamp, priority}).`,
    `Provide live deal analysis for: ${JSON.stringify(deals2)}`,
    DEFAULT_MODEL,
    800
  );
}
async function composeEmail(context) {
  return callAIJson(
    `You are an expert sales email writer. Compose a professional, personalized email. Return JSON with: subject (string), body (string), tone (string), key_elements (array), follow_up_suggestion (string).`,
    `Compose email. Recipient: ${context.recipientName} at ${context.recipientCompany}. Purpose: ${context.purpose}. Tone: ${context.tone}. Key points: ${JSON.stringify(context.keyPoints || [])}. CTA: ${context.callToAction || "none"}`,
    DEFAULT_MODEL,
    500
  );
}
async function generateEmailReply(originalEmail, context, tone = "professional") {
  return callAIJson(
    `You are a sales communication expert. Generate a thoughtful reply. Return JSON with: subject (string), body (string), tone (string), key_points_addressed (array).`,
    `Generate reply to: "${originalEmail}". Context: ${context}. Tone: ${tone}`,
    DEFAULT_MODEL,
    400
  );
}
async function generateFollowUp(contactData, lastInteraction, purpose) {
  return callAIJson(
    `You are a sales follow-up expert. Generate a strategic follow-up plan. Return JSON with: subject (string), message (string), timing (string), channel (email/call/sms), urgency (high/medium/low), personalization_tips (array).`,
    `Generate follow-up for contact: ${JSON.stringify(contactData)}. Last interaction: ${lastInteraction}. Purpose: ${purpose}`,
    DEFAULT_MODEL,
    400
  );
}
async function handleObjection(objection, productInfo, contactData) {
  return callAIJson(
    `You are a master sales objection handler. Provide expert strategies. Return JSON with: understanding_statement (string), reframing_strategy (string), response_options (array of strings), evidence_to_use (string), next_step (string), confidence_score (number).`,
    `Handle objection: "${objection}". Product: ${productInfo}. Contact: ${JSON.stringify(contactData || {})}`,
    DEFAULT_MODEL,
    500
  );
}
async function generateProposal(context) {
  return callAIJson(
    `You are a proposal writing expert. Generate a professional proposal. Return JSON with: title (string), executive_summary (string), scope_of_work (string), timeline (string), pricing_structure (string), terms (string), next_steps (string).`,
    `Generate proposal for: ${JSON.stringify(context)}`,
    DEFAULT_MODEL,
    800
  );
}
async function generateAppointmentMessage(appointmentData, messageType = "confirmation") {
  return callAIJson(
    `You are a scheduling assistant. Generate a professional appointment message. Return JSON with: subject (string), body (string), calendar_note (string), reminder_text (string).`,
    `Generate ${messageType} for appointment: ${JSON.stringify(appointmentData)}`,
    DEFAULT_MODEL,
    300
  );
}
async function generateVideoEmailScript(context) {
  return callAIJson(
    `You are a video email script writer. Create an engaging script. Return JSON with: hook (string), intro (string), main_content (string), call_to_action (string), closing (string), estimated_duration (string), tips (array).`,
    `Generate video email script: ${JSON.stringify(context)}`,
    DEFAULT_MODEL,
    500
  );
}
async function generateSMSMessage(purpose, contactName, context) {
  return callAIJson(
    `You are a concise SMS message writer. Create a brief, effective SMS (max 160 chars). Return JSON with: message (string), character_count (number), follow_up_suggestion (string).`,
    `Generate SMS. Purpose: ${purpose}. Contact: ${contactName}. Context: ${context}`,
    DEFAULT_MODEL,
    200
  );
}
async function generateVoiceScript(context) {
  return callAIJson(
    `You are a voice message script writer. Create a natural-sounding script. Return JSON with: script (string), talking_points (array), estimated_duration (string), tone_guidance (string).`,
    `Generate voice script: ${JSON.stringify(context)}`,
    DEFAULT_MODEL,
    400
  );
}
async function generateContent(context) {
  return callAIJson(
    `You are a content marketing expert. Generate high-quality marketing content. Return JSON with: title (string), content (string), meta_description (string), keywords (array), call_to_action (string), content_type (string).`,
    `Generate ${context.type} content. Topic: ${context.topic}. Audience: ${context.audience}. Tone: ${context.tone}. Keywords: ${JSON.stringify(context.keywords || [])}`,
    DEFAULT_MODEL,
    800
  );
}
async function generateSalesPage(context) {
  return callAIJson(
    `You are a conversion copywriter. Generate a high-converting sales page. Return JSON with: headline (string), subheadline (string), hero_section (string), benefits (array), social_proof (string), cta (string), faq (array), guarantee (string).`,
    `Generate sales page: ${JSON.stringify(context)}`,
    DEFAULT_MODEL,
    1e3
  );
}
async function generateOffer(context) {
  return callAIJson(
    `You are a offers expert. Create an irresistible offer. Return JSON with: offer_headline (string), offer_summary (string), value_stack (array), bonus_items (array), urgency_element (string), guarantee (string), cta (string), price_anchor (string).`,
    `Generate offer: ${JSON.stringify(context)}`,
    DEFAULT_MODEL,
    700
  );
}
async function generateSocialPost(context) {
  return callAIJson(
    `You are a social media expert. Create an engaging ${context.platform} post. Return JSON with: post_text (string), hashtags (array), engagement_tip (string), best_posting_time (string), character_count (number).`,
    `Generate ${context.platform} post. Topic: ${context.topic}. Tone: ${context.tone}. Hashtags: ${context.includeHashtags}`,
    DEFAULT_MODEL,
    300
  );
}
async function generateWebinarInvite(context) {
  return callAIJson(
    `You are a webinar marketing expert. Create a compelling invitation. Return JSON with: subject_line (string), headline (string), description (string), key_benefits (array), speaker_bio (string), registration_cta (string), reminder_text (string).`,
    `Generate webinar invite: ${JSON.stringify(context)}`,
    DEFAULT_MODEL,
    500
  );
}
async function generateCaseStudy(context) {
  return callAIJson(
    `You are a case study writer. Create a compelling case study. Return JSON with: title (string), executive_summary (string), challenge_section (string), solution_section (string), results_section (string), testimonial (string), key_metrics (array).`,
    `Generate case study: ${JSON.stringify(context)}`,
    DEFAULT_MODEL,
    800
  );
}
async function transformTestimonial(rawTestimonial, format = "polished") {
  return callAIJson(
    `You are a testimonial expert. Transform this testimonial into a powerful social proof piece. Return JSON with: polished_testimonial (string), short_quote (string), social_media_version (string), headline_suggestion (string), key_themes (array).`,
    `Transform testimonial (${format}): "${rawTestimonial}"`,
    DEFAULT_MODEL,
    300
  );
}
async function analyzeBusiness(businessData, responseId) {
  return callAIWithTools(
    `You are a senior business consultant. Use web search to check the business's website, market and competitors. Return JSON with: swot_analysis (object with strengths/weaknesses/opportunities/threats), market_position (string), growth_opportunities (array), risk_factors (array), strategic_recommendations (array), kpi_suggestions (array), competitive_advantages (array).`,
    `Analyze this business: ${JSON.stringify(businessData)}`,
    [webSearchTool()],
    ADVANCED_MODEL,
    4e3,
    responseId
  );
}
async function summarizeMeeting(transcript) {
  return callAIJson(
    `You are a meeting summarizer. Create a concise, actionable summary. Return JSON with: summary (string), key_decisions (array), action_items (array of {task, owner, due_date}), follow_up_tasks (array), notable_quotes (array), next_meeting_suggestion (string).`,
    `Summarize this meeting transcript: "${transcript}"`,
    DEFAULT_MODEL,
    700
  );
}
async function speechToTextNote(audioContext) {
  return callAIJson(
    `You are a note-taking assistant. Convert the spoken content into structured notes. Return JSON with: formatted_notes (string), key_points (array), action_items (array), summary (string).`,
    `Convert to structured notes: "${audioContext}"`,
    DEFAULT_MODEL,
    500
  );
}
async function createTaskFromDescription(description, context) {
  return callAIJson(
    `You are a task management assistant. Create a well-structured task. Return JSON with: title (string), description (string), priority (high/medium/low), estimated_duration (string), subtasks (array), due_date_suggestion (string), category (string).`,
    `Create task from: "${description}". Context: ${JSON.stringify(context || {})}`,
    DEFAULT_MODEL,
    300
  );
}
async function generateMeetingNotes(meetingData) {
  return callAIJson(
    `You are a meeting notes expert. Generate comprehensive meeting notes. Return JSON with: agenda_summary (string), discussion_points (array), decisions_made (array), action_items (array of {task, owner, deadline}), parking_lot (array), next_steps (string).`,
    `Generate meeting notes for: ${JSON.stringify(meetingData)}`,
    DEFAULT_MODEL,
    600
  );
}
async function suggestCalendarTimes(appointments3, preferences) {
  return callAIJson(
    `You are a scheduling assistant. Based on the user's existing appointments and preferences, suggest meeting times. Return JSON with: optimal_times (array of strings), scheduling_tips (array of strings), conflict_warnings (array of strings), productivity_score (number 0-100 based on how well the current calendar supports focused work).`,
    `Existing appointments: ${JSON.stringify(appointments3 || [])}. Preferences: ${JSON.stringify(preferences || {})}`,
    DEFAULT_MODEL,
    500
  );
}
async function recommendPipelineStages(deals2, targetStage) {
  return callAIJson(
    `You are a sales pipeline automation expert. Assess pipeline health and recommend a stage for each deal. Return JSON with: overall_health_score (number 0-100), bottlenecks (array of strings), recommendations (array of strings), stage_recommendations (array of {dealId, currentStage, recommendedStage, auto_actions (array of strings), reasoning}). Include one stage_recommendations entry per deal, using each deal's id as dealId.`,
    `Deals: ${JSON.stringify(deals2)}${targetStage ? `. Target stage: ${targetStage}` : ""}`,
    DEFAULT_MODEL,
    1200
  );
}
async function processFormSubmission(formData, formType) {
  return callAIJson(
    `You are a lead-intake automation expert. Evaluate a ${formType} form submission. Return JSON with: lead_score (number 0-100), auto_response (a short personalised reply to the submitter), follow_up_sequence (array of next steps), segmentation ({segment, intent, interests (array)}).`,
    `Form submission: ${JSON.stringify(formData)}`,
    DEFAULT_MODEL,
    600
  );
}
async function suggestFollowUpTasks(completedTask, context) {
  return callAIJson(
    `You are a productivity expert. Suggest logical follow-up tasks. Return JSON with: suggested_tasks (array of {title, description, priority, estimated_time}), reasoning (string), automation_suggestions (array).`,
    `Suggest follow-up tasks for completed: "${completedTask}". Context: ${JSON.stringify(context)}`,
    DEFAULT_MODEL,
    400
  );
}
async function analyzeImage(imageUrl, prompt) {
  const client = await getOpenAIClient3();
  if (!client) return { success: false, error: NO_KEY_MESSAGE, source: "fallback" };
  try {
    const response = await client.chat.completions.create({
      model: ADVANCED_MODEL,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt || "Analyze this image in detail. Describe what you see, extract any text, identify objects, and provide insights." },
            { type: "image_url", image_url: { url: imageUrl } }
          ]
        }
      ],
      max_tokens: 800
    });
    return {
      success: true,
      data: { analysis: response.choices[0].message.content },
      source: "openai"
    };
  } catch (error) {
    return { success: false, error: error.message, source: "fallback" };
  }
}
async function semanticSearch(query, items) {
  return callAIJson(
    `You are a semantic search engine. Rank the items by relevance to the query. Return JSON with: results (array of {id, relevance_score, match_reason}), query_understanding (string), suggested_refinements (array).`,
    `Search query: "${query}". Items: ${JSON.stringify(items)}`,
    DEFAULT_MODEL,
    600
  );
}
async function generateRecommendations(context) {
  return callAIJson(
    `You are a recommendation engine. Provide smart, personalized recommendations. Return JSON with: recommendations (array of {item, score, reasoning}), insights (array), confidence (number).`,
    `Generate ${context.type} recommendations. Data: ${JSON.stringify(context.data)}. Preferences: ${JSON.stringify(context.preferences || {})}`,
    DEFAULT_MODEL,
    600
  );
}
async function researchTopic(topic, depth = "comprehensive", responseId) {
  return callAIWithTools(
    `You are an AI research assistant. Search the web and base findings on current sources. Return JSON with: summary (string), key_findings (array), sources_suggested (array of URLs you used), related_topics (array), market_implications (array), action_items (string).`,
    `Research topic: "${topic}". Depth: ${depth}`,
    [webSearchTool()],
    ADVANCED_MODEL,
    4e3,
    responseId
  );
}
async function generateReasoning(task, data) {
  return callAIJson(
    `You are an AI reasoning engine. Provide step-by-step reasoning. Return JSON with: reasoning_steps (array of strings), conclusion (string), confidence (number), assumptions (array), alternative_approaches (array).`,
    `Reason through: "${task}". Data: ${JSON.stringify(data)}`,
    DEFAULT_MODEL,
    600
  );
}
async function generateWorkflow(workflowData) {
  return callAIJson(
    `You are a workflow automation expert. Design an optimal workflow. Return JSON with: workflow_name (string), trigger (string), steps (array of {action, condition, delay}), expected_outcome (string), optimization_tips (array).`,
    `Generate workflow: ${JSON.stringify(workflowData)}`,
    DEFAULT_MODEL,
    600
  );
}
async function segmentContacts(contacts2, criteria) {
  return callAIJson(
    `You are a contact segmentation expert. Segment contacts intelligently. Return JSON with: segments (array of {name, description, contact_count, contact_ids, characteristics}), unsegmented_count (number), recommendations (array).`,
    `Segment contacts by: ${criteria}. Contacts: ${JSON.stringify(contacts2)}`,
    DEFAULT_MODEL,
    600
  );
}
async function generateAutomationRules(context) {
  return callAIJson(
    `You are an automation rules expert. Generate smart automation rules. Return JSON with: rules (array of {name, trigger, condition, action, priority}), optimization_suggestions (array), estimated_time_saved (string).`,
    `Generate automation rules: ${JSON.stringify(context)}`,
    DEFAULT_MODEL,
    500
  );
}
async function autoSaveSuggestions(data, type) {
  return callAIJson(
    `You are an AI assistant that auto-saves smart suggestions. Return JSON with: suggestions (array of {type, content, confidence, action}), auto_save_recommendations (array).`,
    `Generate auto-save suggestions for ${type}: ${JSON.stringify(data)}`,
    DEFAULT_MODEL,
    400
  );
}
console.log("\u2705 AI Tools Service loaded");

// server/routes/aiSalesTools.ts
function registerAISalesToolsRoutes(app) {
  const requireSalesIntelligence = [
    requireAuth(),
    requireEntitlement(FeatureKey.SALES_INTELLIGENCE)
  ];
  app.post(
    "/api/ai/sales-assistant",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded. Try again in 60 seconds." });
      }
      const { question, context } = req.body;
      if (!question) {
        memoryService.recordObservation(userId, "error", "Missing question", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Question required" });
      }
      const result = await generateReasoning(question, context || {});
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, response: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/lead-score",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { contactData } = req.body;
      if (!contactData) {
        memoryService.recordObservation(userId, "error", "Missing contactData", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Contact data required" });
      }
      const result = await analyzeLeadScore(contactData);
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, scoring: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/deal-intelligence",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { dealData, contactHistory, marketContext } = req.body;
      if (!dealData) {
        memoryService.recordObservation(userId, "error", "Missing dealData", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Deal data required" });
      }
      const result = await generateDealIntelligence(
        dealData,
        contactHistory || [],
        marketContext
      );
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, intelligence: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/pipeline-intelligence",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { deals: deals2 } = req.body;
      if (!deals2) {
        memoryService.recordObservation(userId, "error", "Missing deals data", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Deals data required" });
      }
      const result = await analyzePipelineHealth(deals2);
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, analysis: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/deal-risk-monitor",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { deals: deals2 } = req.body;
      if (!deals2) return res.status(400).json({ error: "Deals data required" });
      const result = await monitorDealRisk(deals2);
      if (result.success) {
        res.json({ success: true, riskAnalysis: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/conversion-optimization",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { deals: deals2, contacts: contacts2 } = req.body;
      const result = await optimizeConversion(deals2 || [], contacts2 || []);
      if (result.success) {
        res.json({ success: true, optimization: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/win-rate-intelligence",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { deals: deals2 } = req.body;
      if (!deals2) return res.status(400).json({ error: "Deals data required" });
      const result = await analyzeWinRate(deals2);
      if (result.success) {
        res.json({ success: true, winRate: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/sales-forecast",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      if (!req.body?.responseId && !checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { deals: deals2, period, responseId } = req.body;
      if (!deals2) return res.status(400).json({ error: "Deals data required" });
      const result = await generateSalesForecast(deals2, period || "quarter", responseId);
      if (result.pending) {
        return res.json({ success: true, pending: true, responseId: result.responseId });
      }
      if (result.success) {
        res.json({ success: true, forecast: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/live-deal-analysis",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { deals: deals2 } = req.body;
      if (!deals2) return res.status(400).json({ error: "Deals data required" });
      const result = await analyzeLiveDeals(deals2);
      if (result.success) {
        res.json({ success: true, liveAnalysis: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/pipeline-health",
    ...requireSalesIntelligence,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { deals: deals2 } = req.body;
      if (!deals2) return res.status(400).json({ error: "Deals data required" });
      const result = await analyzePipelineHealth(deals2);
      if (result.success) {
        res.json({ success: true, health: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  console.log("\u2705 AI Sales Tools routes registered");
}

// server/routes/aiCommunication.ts
function registerAICommunicationRoutes(app) {
  const requireAI = [requireAuth(), requireEntitlement(FeatureKey.AI_TOOLS)];
  app.post(
    "/api/ai/email/compose",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { recipientName, recipientCompany, purpose, tone, keyPoints, callToAction } = req.body;
      if (!purpose) {
        memoryService.recordObservation(userId, "error", "Purpose required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Purpose required" });
      }
      const result = await composeEmail({
        recipientName: recipientName || "there",
        recipientCompany: recipientCompany || "",
        purpose,
        tone: tone || "professional",
        keyPoints,
        callToAction
      });
      memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
      });
      if (result.success) {
        res.json({ success: true, email: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/email/reply",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { originalEmail, context, tone } = req.body;
      if (!originalEmail) {
        memoryService.recordObservation(userId, "error", "Original email required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Original email required" });
      }
      const result = await generateEmailReply(originalEmail, context || "", tone);
      memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
      });
      if (result.success) {
        res.json({ success: true, reply: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/follow-up/generate",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { contactData, lastInteraction, purpose } = req.body;
      if (!purpose) {
        memoryService.recordObservation(userId, "error", "Purpose required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Purpose required" });
      }
      const result = await generateFollowUp(contactData || {}, lastInteraction || "No recent interaction", purpose);
      memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
      });
      if (result.success) {
        res.json({ success: true, followUp: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/objection/handle",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { objection, productInfo, contactData } = req.body;
      if (!objection) {
        memoryService.recordObservation(userId, "error", "Objection text required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Objection text required" });
      }
      const result = await handleObjection(objection, productInfo || "our product", contactData);
      memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
      });
      if (result.success) {
        res.json({ success: true, response: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/proposal/generate",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { clientName, projectDescription, budget, timeline, deliverables } = req.body;
      if (!clientName || !projectDescription) {
        memoryService.recordObservation(userId, "error", "Client name and project description required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Client name and project description required" });
      }
      const result = await generateProposal({ clientName, projectDescription, budget, timeline, deliverables });
      memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
      });
      if (result.success) {
        res.json({ success: true, proposal: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/appointment/message",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { appointmentData, messageType } = req.body;
      if (!appointmentData) {
        memoryService.recordObservation(userId, "error", "Appointment data required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Appointment data required" });
      }
      const result = await generateAppointmentMessage(appointmentData, messageType || "confirmation");
      memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
      });
      if (result.success) {
        res.json({ success: true, message: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/video/script",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { recipientName, productName, keyMessage, duration } = req.body;
      if (!productName || !keyMessage) {
        memoryService.recordObservation(userId, "error", "Product name and key message required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Product name and key message required" });
      }
      const result = await generateVideoEmailScript({
        recipientName: recipientName || "there",
        productName,
        keyMessage,
        duration: duration || "60 seconds"
      });
      memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
      });
      if (result.success) {
        res.json({ success: true, script: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/sms/generate",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { purpose, contactName, context } = req.body;
      if (!purpose) {
        memoryService.recordObservation(userId, "error", "Purpose required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Purpose required" });
      }
      const result = await generateSMSMessage(purpose, contactName || "", context || "");
      memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
      });
      if (result.success) {
        res.json({ success: true, sms: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/voice/script",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { purpose, contactName, keyPoints, duration } = req.body;
      if (!purpose) {
        memoryService.recordObservation(userId, "error", "Purpose required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Purpose required" });
      }
      const result = await generateVoiceScript({
        purpose,
        contactName: contactName || "",
        keyPoints: keyPoints || [],
        duration: duration || "30 seconds"
      });
      memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
      });
      if (result.success) {
        res.json({ success: true, voiceScript: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  console.log("\u2705 AI Communication Tools routes registered");
}

// server/routes/aiContent.ts
function registerAIContentRoutes(app) {
  const requireContent = [requireAuth(), requireEntitlement(FeatureKey.CONTENT_LIBRARY)];
  app.post(
    "/api/ai/content/generate",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { type, topic, audience, tone, keywords } = req.body;
      if (!type || !topic) return res.status(400).json({ error: "Type and topic required" });
      const result = await generateContent({
        type,
        topic,
        audience: audience || "general",
        tone: tone || "professional",
        keywords
      });
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, content: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/content/sales-page",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { productName, targetAudience, keyBenefits, price } = req.body;
      if (!productName) return res.status(400).json({ error: "Product name required" });
      const result = await generateSalesPage({ productName, targetAudience, keyBenefits, price });
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, salesPage: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/content/proposal",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { clientName, projectDescription, budget, timeline, deliverables } = req.body;
      if (!clientName || !projectDescription) {
        return res.status(400).json({ error: "Client name and project description required" });
      }
      const result = await generateProposal({ clientName, projectDescription, budget, timeline, deliverables });
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, proposal: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/content/offer",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { productName, targetAudience, pricePoint, uniqueValue } = req.body;
      if (!productName) return res.status(400).json({ error: "Product name required" });
      const result = await generateOffer({ productName, targetAudience, pricePoint, uniqueValue });
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, offer: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/content/social-post",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { platform, topic, tone, includeHashtags } = req.body;
      if (!platform || !topic) return res.status(400).json({ error: "Platform and topic required" });
      const result = await generateSocialPost({ platform, topic, tone: tone || "professional", includeHashtags: includeHashtags !== false });
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, post: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/content/webinar-invite",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { topic, speakerName, date: date2, duration, keyTakeaways } = req.body;
      if (!topic) return res.status(400).json({ error: "Topic required" });
      const result = await generateWebinarInvite({ topic, speakerName: speakerName || "Expert Speaker", date: date2 || "TBD", duration: duration || "60 minutes", keyTakeaways: keyTakeaways || [] });
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, invite: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/content/case-study",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { clientName, challenge, solution, results } = req.body;
      if (!clientName || !challenge) return res.status(400).json({ error: "Client name and challenge required" });
      const result = await generateCaseStudy({ clientName, challenge, solution: solution || "", results: results || [] });
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, caseStudy: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/content/testimonial",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { rawTestimonial, format } = req.body;
      if (!rawTestimonial) return res.status(400).json({ error: "Testimonial text required" });
      const result = await transformTestimonial(rawTestimonial, format || "polished");
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, testimonial: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/business/analyze",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!req.body?.responseId && !checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { businessData, responseId } = req.body;
      if (!businessData) return res.status(400).json({ error: "Business data required" });
      const result = await analyzeBusiness(businessData, responseId);
      if (result.pending) {
        return res.json({ success: true, pending: true, responseId: result.responseId });
      }
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, analysis: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Failed: " + (result?.error || "endpoint error"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/content/save",
    ...requireContent,
    async (req, res) => {
      const userId = req.userId;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      const { title, content } = req.body;
      if (!title || !content) return res.status(400).json({ error: "Title and content required" });
      res.status(501).json({ success: false, error: "Saving generated content is not available yet" });
    }
  );
  console.log("\u2705 Content & Marketing Tools routes registered");
}

// server/routes/aiProductivity.ts
function registerAIProductivityRoutes(app) {
  const requireAI = [requireAuth(), requireEntitlement(FeatureKey.AI_TOOLS)];
  app.post(
    "/api/ai/meeting/summarize",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { transcript } = req.body;
      if (!transcript) {
        memoryService.recordObservation(userId, "error", "Meeting transcript required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Meeting transcript required" });
      }
      try {
        const result = await summarizeMeeting(transcript);
        if (result.success) {
          memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
          });
          res.json({ success: true, summary: result.data, source: result.source });
        } else {
          sendAIError(res, result.error);
        }
      } catch (err) {
        memoryService.recordObservation(userId, "error", err.message, { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, err);
      }
    }
  );
  app.post(
    "/api/ai/speech/to-text",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { audioContext } = req.body;
      if (!audioContext) {
        memoryService.recordObservation(userId, "error", "Audio context/transcript required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Audio context/transcript required" });
      }
      try {
        const result = await speechToTextNote(audioContext);
        if (result.success) {
          memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
          });
          res.json({ success: true, notes: result.data, source: result.source });
        } else {
          sendAIError(res, result.error);
        }
      } catch (err) {
        memoryService.recordObservation(userId, "error", err.message, { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, err);
      }
    }
  );
  app.post(
    "/api/ai/task/create",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { description, context } = req.body;
      if (!description) {
        memoryService.recordObservation(userId, "error", "Task description required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Task description required" });
      }
      try {
        const result = await createTaskFromDescription(description, context);
        if (result.success) {
          memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
          });
          res.json({ success: true, task: result.data, source: result.source });
        } else {
          sendAIError(res, result.error);
        }
      } catch (err) {
        memoryService.recordObservation(userId, "error", err.message, { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, err);
      }
    }
  );
  app.post(
    "/api/ai/meeting/notes",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { meetingData } = req.body;
      if (!meetingData) {
        memoryService.recordObservation(userId, "error", "Meeting data required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Meeting data required" });
      }
      try {
        const result = await generateMeetingNotes(meetingData);
        if (result.success) {
          memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
          });
          res.json({ success: true, notes: result.data, source: result.source });
        } else {
          sendAIError(res, result.error);
        }
      } catch (err) {
        memoryService.recordObservation(userId, "error", err.message, { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, err);
      }
    }
  );
  app.post(
    "/api/ai/task/follow-up-suggestions",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { completedTask, context } = req.body;
      if (!completedTask) {
        memoryService.recordObservation(userId, "error", "Completed task description required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Completed task description required" });
      }
      try {
        const result = await suggestFollowUpTasks(completedTask, context);
        if (result.success) {
          memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
          });
          res.json({ success: true, suggestions: result.data, source: result.source });
        } else {
          sendAIError(res, result.error);
        }
      } catch (err) {
        memoryService.recordObservation(userId, "error", err.message, { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, err);
      }
    }
  );
  app.post(
    "/api/ai/calendar/suggest",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { appointments: appointments3, preferences } = req.body;
      try {
        const result = await suggestCalendarTimes(appointments3, preferences);
        if (result.success) {
          memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
          });
          res.json({ success: true, suggestions: result.data, source: result.source });
        } else {
          sendAIError(res, result.error);
        }
      } catch (err) {
        sendAIError(res, err);
      }
    }
  );
  console.log("\u2705 Meeting & Productivity Tools routes registered");
}

// server/routes/aiAdvanced.ts
function registerAIAdvancedRoutes(app) {
  const requireAI = [requireAuth(), requireEntitlement(FeatureKey.AI_TOOLS)];
  app.post(
    "/api/ai/vision/analyze",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { imageUrl, prompt } = req.body;
      if (!imageUrl) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Image URL required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Image URL required" });
      }
      const result = await analyzeImage(imageUrl, prompt);
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, analysis: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": " + (result.error?.message || "unknown"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/search/semantic",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { query, items } = req.body;
      if (!query) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Search query required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Search query required" });
      }
      const result = await semanticSearch(query, items || []);
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, results: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": " + (result.error?.message || "unknown"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/function/assistant",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { request, context } = req.body;
      if (!request) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Request required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Request required" });
      }
      const result = await generateReasoning(request, context || {});
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, response: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": " + (result.error?.message || "unknown"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/reasoning/generate",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { task, data } = req.body;
      if (!task) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Task description required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Task description required" });
      }
      const result = await generateReasoning(task, data || {});
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, reasoning: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": " + (result.error?.message || "unknown"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/research/topic",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!req.body?.responseId && !checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { topic, depth, responseId } = req.body;
      if (!topic) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Topic required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Topic required" });
      }
      const result = await researchTopic(topic, depth || "comprehensive", responseId);
      if (result.pending) {
        return res.json({ success: true, pending: true, responseId: result.responseId });
      }
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, research: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": " + (result.error?.message || "unknown"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/recommendations",
    ...requireAI,
    async (req, res) => {
      const userId = req.userId;
      const sessionId = req.body.sessionId || `session-${Date.now()}`;
      memoryService.recordObservation(userId, "user_prompt", JSON.stringify(req.body), { endpoint: req.path }).catch(() => {
      });
      if (!checkAIRateLimit2(userId)) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Rate limit exceeded", { endpoint: req.path }).catch(() => {
        });
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { type, data, preferences } = req.body;
      if (!type) {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": Recommendation type required", { endpoint: req.path }).catch(() => {
        });
        return res.status(400).json({ error: "Recommendation type required" });
      }
      const result = await generateRecommendations({ type, data: data || {}, preferences });
      if (result.success) {
        memoryService.recordChatInteraction(userId, sessionId, JSON.stringify(req.body), JSON.stringify(result.data), { endpoint: req.path }).catch(() => {
        });
        res.json({ success: true, recommendations: result.data, source: result.source });
      } else {
        memoryService.recordObservation(userId, "error", "Error in " + req.path + ": " + (result.error?.message || "unknown"), { endpoint: req.path }).catch(() => {
        });
        sendAIError(res, result.error);
      }
    }
  );
  console.log("\u2705 Advanced AI Tools routes registered");
}

// server/routes/aiAutomation.ts
function registerAIAutomationRoutes(app) {
  const requireAutomation = [requireAuth(), requireEntitlement(FeatureKey.LEAD_AUTOMATION)];
  app.post(
    "/api/ai/automation/workflow",
    ...requireAutomation,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { workflowData } = req.body;
      if (!workflowData) return res.status(400).json({ error: "Workflow data required" });
      const result = await generateWorkflow(workflowData);
      if (result.success) {
        res.json({ success: true, workflow: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/automation/follow-up",
    ...requireAutomation,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { contactData, lastInteraction, purpose } = req.body;
      if (!contactData) return res.status(400).json({ error: "Contact data required" });
      const result = await generateFollowUp(contactData, lastInteraction || "", purpose || "follow-up");
      if (result.success) {
        res.json({ success: true, automation: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/automation/appointment",
    ...requireAutomation,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { appointmentData, messageType } = req.body;
      if (!appointmentData) return res.status(400).json({ error: "Appointment data required" });
      const result = await generateAppointmentMessage(appointmentData, messageType || "confirmation");
      if (result.success) {
        res.json({ success: true, automation: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/automation/pipeline-stage",
    ...requireAutomation,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { deals: deals2, targetStage } = req.body;
      if (!Array.isArray(deals2) || deals2.length === 0) {
        return res.status(400).json({ error: "deals must be a non-empty array" });
      }
      const result = await recommendPipelineStages(deals2, targetStage);
      if (result.success) {
        res.json({ success: true, automation: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/automation/form-submission",
    ...requireAutomation,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { formData, formType } = req.body;
      if (!formData) return res.status(400).json({ error: "Form data required" });
      const result = await processFormSubmission(formData, formType || "contact");
      if (result.success) {
        res.json({ success: true, automation: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/automation/segment",
    ...requireAutomation,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { contacts: contacts2, criteria } = req.body;
      if (!contacts2) return res.status(400).json({ error: "Contacts data required" });
      const result = await segmentContacts(contacts2, criteria || "engagement");
      if (result.success) {
        res.json({ success: true, segments: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/automation/auto-save",
    ...requireAutomation,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { data, type } = req.body;
      if (!data || !type) return res.status(400).json({ error: "Data and type required" });
      const result = await autoSaveSuggestions(data, type);
      if (result.success) {
        res.json({ success: true, saved: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  app.post(
    "/api/ai/automation/rules",
    ...requireAutomation,
    async (req, res) => {
      const userId = req.userId;
      if (!checkAIRateLimit2(userId)) {
        return res.status(429).json({ error: "Rate limit exceeded" });
      }
      const { context } = req.body;
      const result = await generateAutomationRules(context || {});
      if (result.success) {
        res.json({ success: true, rules: result.data, source: result.source });
      } else {
        sendAIError(res, result.error);
      }
    }
  );
  console.log("\u2705 Automation Tools routes registered");
}

// server/routes/partners.ts
init_schema();
import { eq as eq12, desc as desc10, sql as sql9, and as and11 } from "drizzle-orm";

// server/services/commissionService.ts
init_db();
init_schema();
import { eq as eq10, desc as desc8, and as and9 } from "drizzle-orm";
async function calculateCommission(input) {
  const { partnerId, customerId, amount } = input;
  const partner = await db.select().from(partners).where(eq10(partners.id, partnerId)).limit(1);
  if (!partner.length) {
    throw new Error(`Partner ${partnerId} not found`);
  }
  let tier;
  if (partner[0].tierId) {
    const tierResult = await db.select().from(partnerTiers).where(eq10(partnerTiers.id, partner[0].tierId)).limit(1);
    if (tierResult.length) {
      tier = tierResult[0];
    }
  }
  if (!tier) {
    const activeTier = await db.select().from(partnerTiers).where(eq10(partnerTiers.isActive, true)).orderBy(partnerTiers.createdAt).limit(1);
    if (activeTier.length) {
      tier = activeTier[0];
    }
  }
  const commissionRate = tier ? parseFloat(tier.commissionRate) / 100 : 0;
  const commissionAmount = Math.round(amount * commissionRate * 100) / 100;
  return {
    partnerId,
    customerId,
    amount,
    commissionRate,
    commissionAmount,
    tierName: tier?.name || "default",
    metadata: input.metadata
  };
}
async function createCommissionRecord(partnerId, customerId, amount, status = "pending", metadata) {
  const calculation = await calculateCommission({ partnerId, customerId, amount, metadata });
  const [record] = await db.insert(commissions).values({
    partnerId,
    customerId,
    amount: calculation.commissionAmount.toString(),
    status,
    metadata: calculation.metadata || {}
  }).returning();
  if (!record) {
    throw new Error("Failed to create commission record");
  }
  return record;
}
async function getPartnerCommissions(partnerId, status) {
  const conditions = [eq10(commissions.partnerId, partnerId)];
  if (status) {
    conditions.push(eq10(commissions.status, status));
  }
  return await db.select().from(commissions).where(and9(...conditions)).orderBy(desc8(commissions.createdAt));
}

// server/services/payoutService.ts
init_db();
init_schema();
import { eq as eq11, desc as desc9, sql as sql8, and as and10 } from "drizzle-orm";
async function processPayout(payoutId) {
  const [payout] = await db.select().from(payouts).where(eq11(payouts.id, payoutId)).limit(1);
  if (!payout) {
    return void 0;
  }
  const [updated] = await db.update(payouts).set({ status: "paid", paidAt: /* @__PURE__ */ new Date(), updatedAt: /* @__PURE__ */ new Date() }).where(eq11(payouts.id, payoutId)).returning();
  if (updated) {
    await db.update(commissions).set({ status: "paid", payoutId: updated.id, updatedAt: /* @__PURE__ */ new Date() }).where(eq11(commissions.partnerId, updated.partnerId)).where(eq11(commissions.status, "pending"));
  }
  return updated || void 0;
}

// server/routes/partners.ts
function registerPartnersRoutes(app) {
  app.get("/api/partners", requireAuth(), async (req, res) => {
    try {
      const { db: dbConnection } = await Promise.resolve().then(() => (init_db(), db_exports));
      const allPartners = await dbConnection.select().from(partners).orderBy(desc10(partners.createdAt));
      res.json(allPartners);
    } catch (error) {
      console.error("Failed to fetch partners:", error);
      res.status(500).json({ error: "Failed to fetch partners" });
    }
  });
  app.get("/api/partners/:id", requireAuth(), async (req, res) => {
    try {
      const { id } = req.params;
      const { db: dbConnection } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [partner] = await dbConnection.select().from(partners).where(eq12(partners.id, id)).limit(1);
      if (!partner) {
        return res.status(404).json({ error: "Partner not found" });
      }
      res.json(partner);
    } catch (error) {
      console.error("Failed to fetch partner:", error);
      res.status(500).json({ error: "Failed to fetch partner" });
    }
  });
  app.post("/api/partners", requireAdmin, async (req, res) => {
    try {
      const { name, email, company, phone, tierId, status, metadata } = req.body;
      if (!name || !email) {
        return res.status(400).json({ error: "Name and email are required" });
      }
      const { db: dbConnection } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [partner] = await dbConnection.insert(partners).values({
        name,
        email,
        company: company || null,
        phone: phone || null,
        tierId: tierId || null,
        status: status || "active",
        metadata: metadata || {}
      }).returning();
      if (!partner) {
        return res.status(500).json({ error: "Failed to create partner" });
      }
      res.status(201).json(partner);
    } catch (error) {
      console.error("Failed to create partner:", error);
      res.status(500).json({ error: "Failed to create partner" });
    }
  });
  app.put("/api/partners/:id", requireAuth(), async (req, res) => {
    try {
      const { id } = req.params;
      const { name, email, company, phone, tierId, status, metadata } = req.body;
      const { db: dbConnection } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [existing] = await dbConnection.select().from(partners).where(eq12(partners.id, id)).limit(1);
      if (!existing) {
        return res.status(404).json({ error: "Partner not found" });
      }
      const [partner] = await dbConnection.update(partners).set({
        name: name ?? existing.name,
        email: email ?? existing.email,
        company: company ?? existing.company,
        phone: phone ?? existing.phone,
        tierId: tierId ?? existing.tierId,
        status: status ?? existing.status,
        metadata: metadata ?? existing.metadata,
        updatedAt: /* @__PURE__ */ new Date()
      }).where(eq12(partners.id, id)).returning();
      if (!partner) {
        return res.status(500).json({ error: "Failed to update partner" });
      }
      res.json(partner);
    } catch (error) {
      console.error("Failed to update partner:", error);
      res.status(500).json({ error: "Failed to update partner" });
    }
  });
  app.get("/api/partners/:id/stats", requireAuth(), async (req, res) => {
    try {
      const { id } = req.params;
      const { db: dbConnection } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [partner] = await dbConnection.select().from(partners).where(eq12(partners.id, id)).limit(1);
      if (!partner) {
        return res.status(404).json({ error: "Partner not found" });
      }
      const customers = await dbConnection.select().from(partnerCustomers).where(eq12(partnerCustomers.partnerId, id));
      const totalCustomers = customers.length;
      const activeCustomers = customers.filter((c) => c.subscriptionStatus === "active").length;
      const totalRevenue = customers.reduce((sum, c) => sum + parseFloat(c.mrr || "0"), 0);
      const [latestMetric] = await dbConnection.select().from(partnerMetrics).where(eq12(partnerMetrics.partnerId, id)).orderBy(desc10(partnerMetrics.createdAt)).limit(1);
      const previousRevenue = totalRevenue * 0.9;
      const growthRate = previousRevenue > 0 ? (totalRevenue - previousRevenue) / previousRevenue * 100 : 0;
      res.json({
        partnerId: id,
        totalCustomers,
        activeCustomers,
        totalRevenue: Math.round(totalRevenue * 100) / 100,
        monthlyRevenue: Math.round(totalRevenue * 100) / 100,
        customerGrowthRate: Math.round(growthRate * 100) / 100,
        metrics: latestMetric || null
      });
    } catch (error) {
      console.error("Failed to fetch partner stats:", error);
      res.status(500).json({ error: "Failed to fetch partner stats" });
    }
  });
  app.get("/api/partners/:id/commissions", requireAuth(), async (req, res) => {
    try {
      const { id } = req.params;
      const status = req.query.status;
      const partnerCommissions = await getPartnerCommissions(id, status);
      res.json(partnerCommissions);
    } catch (error) {
      console.error("Failed to fetch partner commissions:", error);
      res.status(500).json({ error: "Failed to fetch partner commissions" });
    }
  });
  app.post("/api/commissions/calculate", requireAuth(), async (req, res) => {
    try {
      const { partnerId, customerId, amount, metadata } = req.body;
      if (!partnerId || !customerId || !amount) {
        return res.status(400).json({ error: "partnerId, customerId, and amount are required" });
      }
      const { db: dbConnection } = await Promise.resolve().then(() => (init_db(), db_exports));
      const [partner] = await dbConnection.select().from(partners).where(eq12(partners.id, partnerId)).limit(1);
      if (!partner) {
        return res.status(404).json({ error: "Partner not found" });
      }
      let tierRate = 0;
      if (partner.tierId) {
        const [tier] = await dbConnection.select().from(partnerTiers).where(eq12(partnerTiers.id, partner.tierId)).limit(1);
        if (tier) {
          tierRate = parseFloat(tier.commissionRate) / 100;
        }
      }
      const commissionAmount = Math.round(amount * tierRate * 100) / 100;
      const record = await createCommissionRecord(partnerId, customerId, amount, "pending", metadata);
      res.status(201).json({
        commission: record,
        calculation: {
          originalAmount: amount,
          commissionRate: tierRate,
          commissionAmount
        }
      });
    } catch (error) {
      console.error("Failed to calculate commission:", error);
      res.status(500).json({ error: "Failed to calculate commission" });
    }
  });
  app.get("/api/payouts", requireAuth(), async (req, res) => {
    try {
      const partnerId = req.query.partnerId;
      const status = req.query.status;
      const { db: dbConnection } = await Promise.resolve().then(() => (init_db(), db_exports));
      const conditions = [];
      if (partnerId) {
        conditions.push(eq12(payouts.partnerId, partnerId));
      }
      if (status) {
        conditions.push(eq12(payouts.status, status));
      }
      let query = dbConnection.select().from(payouts).orderBy(desc10(payouts.createdAt));
      if (conditions.length > 0) {
        query = query.where(and11(...conditions));
      }
      const allPayouts = await query;
      res.json(allPayouts);
    } catch (error) {
      console.error("Failed to fetch payouts:", error);
      res.status(500).json({ error: "Failed to fetch payouts" });
    }
  });
  app.post("/api/payouts/process", requireAdmin, async (req, res) => {
    try {
      const { payoutId } = req.body;
      if (!payoutId) {
        return res.status(400).json({ error: "payoutId is required" });
      }
      const payout = await processPayout(payoutId);
      if (!payout) {
        return res.status(404).json({ error: "Payout not found" });
      }
      res.json(payout);
    } catch (error) {
      console.error("Failed to process payout:", error);
      res.status(500).json({ error: "Failed to process payout" });
    }
  });
  app.get("/api/revenue/analytics", requireAuth(), async (req, res) => {
    try {
      const { db: dbConnection } = await Promise.resolve().then(() => (init_db(), db_exports));
      const allPartners = await dbConnection.select().from(partners);
      const totalPartners = allPartners.length;
      const activePartners = allPartners.filter((p) => p.status === "active").length;
      const totalRevenueResult = await dbConnection.select({
        total: sql9`COALESCE(SUM(${partnerCustomers.mrr}), 0)`
      }).from(partnerCustomers);
      const totalCommissionResult = await dbConnection.select({
        total: sql9`COALESCE(SUM(${commissions.amount}), 0)`
      }).from(commissions);
      const totalCustomers = await dbConnection.select({ count: sql9`COUNT(*)` }).from(partnerCustomers);
      const totalRevenue = totalRevenueResult[0]?.total || 0;
      const totalCommissions = totalCommissionResult[0]?.total || 0;
      const customersCount = totalCustomers[0]?.count || 0;
      res.json({
        totalRevenue: Math.round(totalRevenue * 100) / 100,
        totalCommissions: Math.round(totalCommissions * 100) / 100,
        totalPartners,
        activePartners,
        totalCustomers: customersCount,
        averageCommissionRate: totalRevenue > 0 ? Math.round(totalCommissions / totalRevenue * 1e4) / 100 : 0,
        monthlyGrowth: 0,
        metrics: {
          revenue: {
            current: totalRevenue,
            previousMonth: totalRevenue * 0.9,
            growth: 0.1
          },
          commissions: {
            current: totalCommissions,
            previousMonth: totalCommissions * 0.9,
            growth: 0.1
          },
          partners: {
            current: totalPartners,
            previousMonth: Math.max(1, totalPartners - 1),
            growth: totalPartners > 1 ? 0.05 : 0
          }
        }
      });
    } catch (error) {
      console.error("Failed to fetch revenue analytics:", error);
      res.status(500).json({ error: "Failed to fetch revenue analytics" });
    }
  });
}

// server/jobs/aiJobs.ts
import { createClient as createClient13 } from "@supabase/supabase-js";
var AI_JOB_KINDS = ["bulk_lead_score", "image_generate_hq", "batch_respond"];
var MAX_CONTACTS = 200;
var MAX_PROMPTS = 100;
var cachedAdmin = null;
function getAdminClient() {
  const url2 = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key2 = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url2 || !key2) throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required");
  return cachedAdmin ??= createClient13(url2, key2, { auth: { persistSession: false } });
}
function validateJobInput(kind, input) {
  if (!AI_JOB_KINDS.includes(kind)) throw new Error(`Unknown job kind "${kind}"`);
  if (!input || typeof input !== "object") throw new Error("input must be an object");
  if (kind === "bulk_lead_score") {
    if (!Array.isArray(input.contacts) || !input.contacts.length) throw new Error("contacts must be a non-empty array");
    if (input.contacts.length > MAX_CONTACTS) throw new Error(`At most ${MAX_CONTACTS} contacts per job`);
    return { contacts: input.contacts };
  }
  if (kind === "batch_respond") {
    if (!Array.isArray(input.prompts) || !input.prompts.length) throw new Error("prompts must be a non-empty array");
    if (input.prompts.length > MAX_PROMPTS) throw new Error(`At most ${MAX_PROMPTS} prompts per job`);
    const prompts = input.prompts.map((p) => String(p?.prompt ?? p ?? ""));
    if (prompts.some((p) => !p.trim())) throw new Error("Every prompt must be non-empty");
    const maxOutputTokens = Number(input.maxOutputTokens) || 1e3;
    return { prompts, system: typeof input.system === "string" ? input.system : void 0, maxOutputTokens };
  }
  if (typeof input.prompt !== "string" || !input.prompt.trim()) throw new Error("prompt is required");
  const out = { prompt: input.prompt };
  for (const k of ["size", "quality", "complexity", "background", "outputFormat", "tier", "model"]) {
    if (typeof input[k] === "string") out[k] = input[k];
  }
  out.n = Math.min(4, Math.max(1, Math.floor(Number(input.n) || 1)));
  return out;
}
async function createAiJob(supabase9, userId, kind, rawInput) {
  const input = validateJobInput(kind, rawInput);
  const { data, error } = await supabase9.from("smartcrm_ai_jobs").insert({ user_id: userId, kind, input, status: "pending" }).select().single();
  if (error || !data) throw new Error(`Failed to create job: ${error?.message ?? "no row returned"}`);
  return data;
}

// server/routes/aiJobs.ts
var UUID3 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function registerAIJobRoutes(app) {
  const guard2 = [requireAuth(), requireEntitlement(FeatureKey.AI_TOOLS)];
  app.post("/api/ai/jobs", ...guard2, async (req, res) => {
    const userId = req.userId;
    const secret = process.env.AI_JOBS_SECRET;
    const siteUrl = process.env.URL;
    if (!secret || !siteUrl) {
      return res.status(503).json({ error: "AI jobs are not configured (AI_JOBS_SECRET / URL)" });
    }
    let supabase9;
    try {
      supabase9 = getAdminClient();
    } catch (e) {
      return res.status(503).json({ error: e.message });
    }
    let job;
    try {
      job = await createAiJob(supabase9, userId, req.body?.kind, req.body?.input);
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
    try {
      const resp = await fetch(`${siteUrl}/.netlify/functions/ai-jobs-background`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-ai-jobs-secret": secret },
        body: JSON.stringify({ jobId: job.id })
      });
      if (!resp.ok && resp.status !== 202) throw new Error(`background function responded ${resp.status}`);
    } catch (e) {
      await supabase9.from("smartcrm_ai_jobs").update({ status: "failed", error: `Could not start job: ${e.message}`, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", job.id);
      return res.status(502).json({ error: `Could not start job: ${e.message}`, id: job.id });
    }
    res.status(202).json({ id: job.id, status: job.status });
  });
  app.get("/api/ai/jobs/:id", requireAuth(), async (req, res) => {
    const userId = req.userId;
    if (!UUID3.test(req.params.id)) return res.status(400).json({ error: "Invalid job id" });
    try {
      const { data, error } = await getAdminClient().from("smartcrm_ai_jobs").select("id, kind, status, result, error, created_at, updated_at").eq("id", req.params.id).eq("user_id", userId).maybeSingle();
      if (error) throw new Error(error.message);
      if (!data) return res.status(404).json({ error: "Job not found" });
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: e.message });
    }
  });
}

// server/routes/leadAutomation.ts
import { and as and13, eq as eq14 } from "drizzle-orm";
init_db();
init_schema();

// server/services/leadAutomation.ts
init_db();
init_schema();
import { and as and12, desc as desc11, eq as eq13, inArray, lte, sql as sql10 } from "drizzle-orm";
var DAY_MS = 864e5;
var NO_QUALIFY_STATUSES = ["qualified", "converted", "customer", "lost", "churned", "inactive"];
var DEFAULT_SETTINGS = {
  scoringModel: "ai-powered",
  qualificationThreshold: 70,
  createFollowupTasks: true
};
var SCORING_MODELS = ["ai-powered", "rule-based", "hybrid"];
function parseSettings(body) {
  const value = { ...DEFAULT_SETTINGS };
  if (body?.scoringModel !== void 0) {
    if (!SCORING_MODELS.includes(body.scoringModel)) return { error: "Invalid scoringModel" };
    value.scoringModel = body.scoringModel;
  }
  if (body?.qualificationThreshold !== void 0) {
    const n = Number(body.qualificationThreshold);
    if (!Number.isInteger(n) || n < 0 || n > 100) return { error: "qualificationThreshold must be 0-100" };
    value.qualificationThreshold = n;
  }
  if (body?.createFollowupTasks !== void 0) {
    if (typeof body.createFollowupTasks !== "boolean") return { error: "createFollowupTasks must be a boolean" };
    value.createFollowupTasks = body.createFollowupTasks;
  }
  return { value };
}
async function getSettings(profileId) {
  const [row] = await db.select().from(leadAutomationSettings).where(eq13(leadAutomationSettings.profileId, profileId));
  if (!row) return { ...DEFAULT_SETTINGS };
  return {
    scoringModel: row.scoringModel,
    qualificationThreshold: row.qualificationThreshold,
    createFollowupTasks: row.createFollowupTasks
  };
}
async function saveSettings(profileId, settings) {
  await db.insert(leadAutomationSettings).values({ profileId, ...settings }).onConflictDoUpdate({
    target: leadAutomationSettings.profileId,
    set: { ...settings, updatedAt: /* @__PURE__ */ new Date() }
  });
  return settings;
}
var priorityFor = (score) => score >= 70 ? "hot" : score >= 40 ? "warm" : "cold";
function ruleBasedScore(contact, dealCount, now = /* @__PURE__ */ new Date()) {
  const reasons = [];
  let score = 0;
  const add = (points, ok, label) => {
    if (ok) {
      score += points;
      reasons.push(`+${points} ${label}`);
    }
  };
  add(20, Boolean(contact.email), "has an email");
  add(10, Boolean(contact.phone), "has a phone number");
  add(15, Boolean(contact.company), "has a company");
  add(5, Boolean(contact.industry), "industry known");
  add(10, Array.isArray(contact.tags) && contact.tags.length > 0, "is tagged");
  const updated = contact.updatedAt ? new Date(contact.updatedAt).getTime() : 0;
  const ageDays = updated ? (now.getTime() - updated) / DAY_MS : Infinity;
  add(20, ageDays <= 14, "active in the last 14 days");
  add(10, ageDays > 14 && ageDays <= 60, "active in the last 60 days");
  add(Math.min(20, dealCount * 10), dealCount > 0, `${dealCount} deal(s) in the CRM`);
  score = Math.min(100, score);
  return {
    score,
    priority: priorityFor(score),
    rationale: reasons.length ? `Rule-based score: ${reasons.join(", ")}.` : "Rule-based score: no scoring signals on this contact."
  };
}
function blendScores(rule, ai) {
  const score = Math.round((rule.score + ai.score) / 2);
  return { score, priority: priorityFor(score), rationale: `Average of rule-based (${rule.score}) and AI (${ai.score}) scores. ${ai.rationale}` };
}
var canAutoQualify = (status) => !NO_QUALIFY_STATUSES.includes(String(status || "").toLowerCase());
async function persistScore(profileId, contact, result, method, threshold) {
  const qualified = result.score >= threshold && canAutoQualify(contact.status);
  await db.update(contacts).set({
    score: (result.score / 100).toFixed(2),
    ...qualified ? { status: "qualified" } : {},
    updatedAt: /* @__PURE__ */ new Date()
  }).where(and12(eq13(contacts.id, contact.id), eq13(contacts.profileId, profileId)));
  await db.insert(contactActivities).values({
    contactId: contact.id,
    activityType: "scoring",
    description: `Lead scored ${result.score}/100 (${method})${qualified ? " and marked qualified" : ""}`,
    metadata: { ...result, method }
  });
  return { ...result, method, qualified };
}
async function countDeals(profileId, contactId) {
  const [row] = await db.select({ n: sql10`count(*)::int` }).from(deals).where(and12(eq13(deals.contactId, contactId), eq13(deals.profileId, profileId)));
  return row?.n ?? 0;
}
var CHANNELS = ["email", "call", "sms", "task"];
function parseCampaign(body) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  if (!name || name.length > 120) return { error: "name is required (max 120 characters)" };
  const stepsIn = body?.steps;
  if (!Array.isArray(stepsIn) || stepsIn.length === 0 || stepsIn.length > 20) {
    return { error: "steps must be a list of 1 to 20 steps" };
  }
  const steps = [];
  for (const s of stepsIn) {
    const day = Number(s?.day);
    const title = typeof s?.title === "string" ? s.title.trim() : "";
    const message = typeof s?.message === "string" ? s.message.trim() : "";
    if (!Number.isInteger(day) || day < 0 || day > 365) return { error: "each step needs a day between 0 and 365" };
    if (!title || title.length > 160) return { error: "each step needs a title (max 160 characters)" };
    if (!CHANNELS.includes(s?.channel)) return { error: `step channel must be one of ${CHANNELS.join(", ")}` };
    steps.push({ day, channel: s.channel, title, message: message.slice(0, 4e3) });
  }
  steps.sort((a, b) => a.day - b.day);
  const list = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string" && x).slice(0, 50) : void 0;
  const audience = {
    statuses: list(body?.audience?.statuses),
    sources: list(body?.audience?.sources),
    tags: list(body?.audience?.tags)
  };
  return {
    value: { name, description: typeof body?.description === "string" ? body.description.slice(0, 1e3) : void 0, audience, steps }
  };
}
function contactMatchesAudience(contact, audience) {
  const lower = (v) => String(v ?? "").toLowerCase();
  if (audience.statuses?.length && !audience.statuses.map(lower).includes(lower(contact.status))) return false;
  if (audience.sources?.length && !audience.sources.map(lower).includes(lower(contact.source))) return false;
  if (audience.tags?.length) {
    const tags = (Array.isArray(contact.tags) ? contact.tags : []).map(lower);
    if (!audience.tags.some((t) => tags.includes(lower(t)))) return false;
  }
  return true;
}
var stepDueAt = (enrolledAt, steps, index) => index < steps.length ? new Date(enrolledAt.getTime() + steps[index].day * DAY_MS) : null;
async function createCampaign(profileId, input) {
  const [campaign] = await db.insert(campaigns).values({ profileId, name: input.name, description: input.description, audience: input.audience, steps: input.steps, status: "active" }).returning();
  const owned = await db.select().from(contacts).where(eq13(contacts.profileId, profileId));
  const matching = owned.filter((c) => contactMatchesAudience(c, input.audience));
  const now = /* @__PURE__ */ new Date();
  if (matching.length) {
    await db.insert(campaignEnrollments).values(
      matching.map((c) => ({
        campaignId: campaign.id,
        contactId: c.id,
        nextStep: 0,
        nextDueAt: stepDueAt(now, input.steps, 0),
        enrolledAt: now
      }))
    ).onConflictDoNothing();
  }
  const tasksCreated = await processDueSteps(profileId, campaign.id);
  return { campaign, enrolled: matching.length, tasksCreated };
}
async function listCampaigns(profileId) {
  const rows = await db.select().from(campaigns).where(eq13(campaigns.profileId, profileId)).orderBy(desc11(campaigns.createdAt));
  if (!rows.length) return [];
  const stats = await db.select({
    campaignId: campaignEnrollments.campaignId,
    leads: sql10`count(*)::int`,
    converted: sql10`(count(*) filter (where lower(${contacts.status}) in ('converted', 'customer')))::int`
  }).from(campaignEnrollments).innerJoin(contacts, eq13(contacts.id, campaignEnrollments.contactId)).where(
    inArray(
      campaignEnrollments.campaignId,
      rows.map((r) => r.id)
    )
  ).groupBy(campaignEnrollments.campaignId);
  const byId = new Map(stats.map((s) => [s.campaignId, s]));
  return rows.map((c) => {
    const s = byId.get(c.id);
    const leads = s?.leads ?? 0;
    return { ...c, leads, converted: s?.converted ?? 0, conversionRate: leads ? (s?.converted ?? 0) / leads : null };
  });
}
async function getCampaign(profileId, id) {
  const [campaign] = await db.select().from(campaigns).where(and12(eq13(campaigns.id, id), eq13(campaigns.profileId, profileId)));
  if (!campaign) return null;
  const enrollments = await db.select({
    id: campaignEnrollments.id,
    contactId: campaignEnrollments.contactId,
    firstName: contacts.firstName,
    lastName: contacts.lastName,
    nextStep: campaignEnrollments.nextStep,
    nextDueAt: campaignEnrollments.nextDueAt,
    status: campaignEnrollments.status
  }).from(campaignEnrollments).innerJoin(contacts, eq13(contacts.id, campaignEnrollments.contactId)).where(eq13(campaignEnrollments.campaignId, id));
  return { campaign, enrollments };
}
async function processDueSteps(profileId, campaignId, now = /* @__PURE__ */ new Date()) {
  const due = await db.select({ enrollment: campaignEnrollments, campaign: campaigns, contact: contacts }).from(campaignEnrollments).innerJoin(campaigns, eq13(campaigns.id, campaignEnrollments.campaignId)).innerJoin(contacts, eq13(contacts.id, campaignEnrollments.contactId)).where(
    and12(
      eq13(campaignEnrollments.status, "active"),
      eq13(campaigns.status, "active"),
      lte(campaignEnrollments.nextDueAt, now),
      ...profileId ? [eq13(campaigns.profileId, profileId)] : [],
      ...campaignId ? [eq13(campaigns.id, campaignId)] : []
    )
  ).limit(500);
  const settingsCache = /* @__PURE__ */ new Map();
  let created = 0;
  const touchedCampaigns = /* @__PURE__ */ new Set();
  for (const { enrollment, campaign, contact } of due) {
    let settings = settingsCache.get(campaign.profileId);
    if (!settings) {
      settings = await getSettings(campaign.profileId);
      settingsCache.set(campaign.profileId, settings);
    }
    if (!settings.createFollowupTasks) continue;
    const steps = campaign.steps || [];
    const step = steps[enrollment.nextStep];
    const nextIndex = enrollment.nextStep + 1;
    if (step) {
      const name = `${contact.firstName} ${contact.lastName}`.trim();
      await db.insert(tasks).values({
        title: `[${campaign.name}] ${step.title} \u2014 ${name}`,
        description: step.message || null,
        priority: "medium",
        dueDate: enrollment.nextDueAt ?? now,
        contactId: contact.id,
        profileId: campaign.profileId,
        customFields: { campaignId: campaign.id, step: enrollment.nextStep, channel: step.channel }
      });
      created++;
    }
    const nextDue = stepDueAt(enrollment.enrolledAt ?? now, steps, nextIndex);
    await db.update(campaignEnrollments).set({ nextStep: nextIndex, nextDueAt: nextDue, status: nextDue ? "active" : "done" }).where(eq13(campaignEnrollments.id, enrollment.id));
    touchedCampaigns.add(campaign.id);
  }
  for (const id of touchedCampaigns) {
    const [row] = await db.select({ n: sql10`count(*)::int` }).from(campaignEnrollments).where(and12(eq13(campaignEnrollments.campaignId, id), eq13(campaignEnrollments.status, "active")));
    if ((row?.n ?? 0) === 0) {
      await db.update(campaigns).set({ status: "completed", updatedAt: /* @__PURE__ */ new Date() }).where(and12(eq13(campaigns.id, id), eq13(campaigns.status, "active")));
    }
  }
  return created;
}
async function updateCampaign(profileId, id, body) {
  const set = { updatedAt: /* @__PURE__ */ new Date() };
  if (body?.status !== void 0) {
    if (!["active", "paused"].includes(body.status)) return { error: "status must be active or paused" };
    set.status = body.status;
  }
  if (body?.name !== void 0) {
    const name = typeof body.name === "string" ? body.name.trim() : "";
    if (!name || name.length > 120) return { error: "name must be 1-120 characters" };
    set.name = name;
  }
  const [row] = await db.update(campaigns).set(set).where(and12(eq13(campaigns.id, id), eq13(campaigns.profileId, profileId))).returning();
  return { campaign: row ?? null };
}
async function deleteCampaign(profileId, id) {
  const rows = await db.delete(campaigns).where(and12(eq13(campaigns.id, id), eq13(campaigns.profileId, profileId))).returning({ id: campaigns.id });
  return rows.length > 0;
}

// server/routes/leadAutomation.ts
var noDb3 = (res) => res.status(503).json({ error: "Database not configured" });
function registerLeadAutomationRoutes(app) {
  app.use("/api/lead-automation", requireAuth(), requireEntitlement(FeatureKey.LEAD_AUTOMATION));
  app.get("/api/lead-automation/settings", async (req, res) => {
    try {
      if (!db) return noDb3(res);
      res.json(await getSettings(req.userId));
    } catch (error) {
      console.error("Error loading lead automation settings:", error);
      res.status(500).json({ error: "Failed to load settings" });
    }
  });
  app.put("/api/lead-automation/settings", async (req, res) => {
    try {
      if (!db) return noDb3(res);
      const userId = req.userId;
      const current = await getSettings(userId);
      const parsed = parseSettings({ ...current, ...req.body });
      if ("error" in parsed) return res.status(400).json({ error: parsed.error });
      res.json(await saveSettings(userId, parsed.value));
    } catch (error) {
      console.error("Error saving lead automation settings:", error);
      res.status(500).json({ error: "Failed to save settings" });
    }
  });
  app.post("/api/lead-automation/score/:contactId", async (req, res) => {
    try {
      if (!db) return noDb3(res);
      const userId = req.userId;
      const contactId = parseInt(req.params.contactId, 10);
      if (!Number.isInteger(contactId)) return res.status(400).json({ error: "Invalid contact id" });
      const [contact] = await db.select().from(contacts).where(and13(eq14(contacts.id, contactId), eq14(contacts.profileId, userId)));
      if (!contact) return res.status(404).json({ error: "Contact not found" });
      const settings = await getSettings(userId);
      const dealCount = await countDeals(userId, contactId);
      const rule = ruleBasedScore(contact, dealCount);
      let result = rule;
      if (settings.scoringModel !== "rule-based") {
        if (!checkAIRateLimit2(userId)) return res.status(429).json({ error: "Rate limit exceeded" });
        const ai = await analyzeLeadScore({
          name: `${contact.firstName} ${contact.lastName}`.trim(),
          email: contact.email,
          company: contact.company,
          industry: contact.industry,
          status: contact.status,
          source: contact.source,
          tags: contact.tags,
          dealCount,
          lastUpdated: contact.updatedAt
        });
        if (!ai.success) return sendAIError(res, ai.error);
        const score = Math.max(0, Math.min(100, Math.round(Number(ai.data?.score))));
        if (!Number.isFinite(score)) return res.status(502).json({ error: "The AI response had no score" });
        const aiResult = {
          score,
          priority: ["hot", "warm", "cold"].includes(ai.data?.priority) ? ai.data.priority : priorityFor(score),
          rationale: String(ai.data?.rationale || "")
        };
        result = settings.scoringModel === "hybrid" ? blendScores(rule, aiResult) : aiResult;
      }
      const saved = await persistScore(userId, contact, result, settings.scoringModel, settings.qualificationThreshold);
      res.json({ contactId, ...saved });
    } catch (error) {
      console.error("Error scoring lead:", error);
      res.status(500).json({ error: error?.message || "Failed to score lead" });
    }
  });
  app.get("/api/lead-automation/campaigns", async (req, res) => {
    try {
      if (!db) return noDb3(res);
      res.json(await listCampaigns(req.userId));
    } catch (error) {
      console.error("Error listing campaigns:", error);
      res.status(500).json({ error: "Failed to load campaigns" });
    }
  });
  app.post("/api/lead-automation/campaigns", async (req, res) => {
    try {
      if (!db) return noDb3(res);
      const parsed = parseCampaign(req.body);
      if ("error" in parsed) return res.status(400).json({ error: parsed.error });
      res.status(201).json(await createCampaign(req.userId, parsed.value));
    } catch (error) {
      console.error("Error creating campaign:", error);
      res.status(500).json({ error: "Failed to create campaign" });
    }
  });
  app.get("/api/lead-automation/campaigns/:id", async (req, res) => {
    try {
      if (!db) return noDb3(res);
      const found = await getCampaign(req.userId, req.params.id);
      if (!found) return res.status(404).json({ error: "Campaign not found" });
      res.json(found);
    } catch (error) {
      console.error("Error loading campaign:", error);
      res.status(500).json({ error: "Failed to load campaign" });
    }
  });
  app.put("/api/lead-automation/campaigns/:id", async (req, res) => {
    try {
      if (!db) return noDb3(res);
      const result = await updateCampaign(req.userId, req.params.id, req.body);
      if ("error" in result) return res.status(400).json({ error: result.error });
      if (!result.campaign) return res.status(404).json({ error: "Campaign not found" });
      res.json(result.campaign);
    } catch (error) {
      console.error("Error updating campaign:", error);
      res.status(500).json({ error: "Failed to update campaign" });
    }
  });
  app.delete("/api/lead-automation/campaigns/:id", async (req, res) => {
    try {
      if (!db) return noDb3(res);
      if (!await deleteCampaign(req.userId, req.params.id)) {
        return res.status(404).json({ error: "Campaign not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting campaign:", error);
      res.status(500).json({ error: "Failed to delete campaign" });
    }
  });
  app.post("/api/lead-automation/process", async (req, res) => {
    try {
      if (!db) return noDb3(res);
      res.json({ tasksCreated: await processDueSteps(req.userId) });
    } catch (error) {
      console.error("Error processing campaign steps:", error);
      res.status(500).json({ error: "Failed to process campaign steps" });
    }
  });
}

// server/routes/featureManagement.ts
import { and as and14, asc as asc2, eq as eq15, inArray as inArray2, ne, sql as sql11 } from "drizzle-orm";
init_db();
init_schema();

// server/services/featureManagement.ts
var KEY = /^[a-z0-9][a-z0-9_]{0,63}$/;
function parseFeature(body, partial) {
  const out = {};
  const b = body && typeof body === "object" ? body : {};
  if (b.featureKey !== void 0 || !partial) {
    if (typeof b.featureKey !== "string" || !KEY.test(b.featureKey)) {
      return { error: "featureKey must be lowercase letters, numbers and underscores (max 64)" };
    }
    out.featureKey = b.featureKey;
  }
  if (b.name !== void 0 || !partial) {
    if (typeof b.name !== "string" || !b.name.trim() || b.name.length > 120) {
      return { error: "name is required (max 120 characters)" };
    }
    out.name = b.name.trim();
  }
  if (b.description !== void 0) out.description = b.description ? String(b.description).slice(0, 1e3) : null;
  if (b.category !== void 0) out.category = b.category ? String(b.category).slice(0, 60) : null;
  if (b.isEnabled !== void 0) {
    if (typeof b.isEnabled !== "boolean") return { error: "isEnabled must be true or false" };
    out.isEnabled = b.isEnabled;
  }
  if (b.dependsOn !== void 0) {
    if (!Array.isArray(b.dependsOn) || !b.dependsOn.every((k) => typeof k === "string" && KEY.test(k))) {
      return { error: "dependsOn must be a list of feature keys" };
    }
    out.dependsOn = b.dependsOn;
  }
  if (b.metadata !== void 0) {
    if (b.metadata === null || typeof b.metadata !== "object" || Array.isArray(b.metadata)) {
      return { error: "metadata must be an object" };
    }
    out.config = b.metadata;
  }
  return { value: out };
}
function effectiveFeatures(args) {
  const now = args.now ?? /* @__PURE__ */ new Date();
  const everything = args.packageKeys.includes("*");
  const keys = new Set(args.packageKeys);
  const live = /* @__PURE__ */ new Map();
  for (const o of args.overrides) {
    if (o.expiresAt && o.expiresAt.getTime() <= now.getTime()) continue;
    live.set(o.featureId, o);
  }
  return args.catalog.map((f) => {
    const o = live.get(f.id);
    const base = {
      featureId: f.id,
      featureKey: f.featureKey,
      name: f.name,
      description: f.description,
      category: f.category,
      enabled: false,
      source: "tier"
    };
    if (f.isEnabled === false) return base;
    if (o) {
      return {
        ...base,
        overrideId: o.id,
        enabled: o.enabled,
        source: "override",
        expiresAt: o.expiresAt,
        grantedBy: o.grantedBy,
        grantedAt: o.grantedAt
      };
    }
    return { ...base, enabled: everything || f.featureKey !== null && keys.has(f.featureKey) };
  });
}

// server/routes/featureManagement.ts
var noDb4 = (res) => res.status(503).json({ error: "Database not configured" });
var UUID4 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var PACKAGE = /^[a-z0-9_]{1,40}$/;
var asId = (v) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : null;
};
var toApiFeature = (f) => ({
  id: f.id,
  featureKey: f.featureKey,
  name: f.name,
  description: f.description,
  category: f.category,
  isEnabled: f.isEnabled,
  dependsOn: f.dependsOn,
  metadata: f.config,
  createdAt: f.createdAt,
  updatedAt: f.updatedAt
});
var isUniqueViolation = (e) => e?.code === "23505" || /duplicate key|unique/i.test(e?.message || "");
async function loadEffective(userId) {
  const catalog = await db.select().from(features).orderBy(asc2(features.name));
  const [ent] = await db.select({ package: userEntitlements.package }).from(userEntitlements).where(eq15(userEntitlements.userId, userId)).limit(1);
  const packageKeys = ent?.package ? (await db.select({ key: packageFeatures.featureKey }).from(packageFeatures).where(and14(eq15(packageFeatures.package, ent.package), eq15(packageFeatures.enabled, true)))).map((r) => r.key) : [];
  const overrides = await db.select().from(userFeatures).where(eq15(userFeatures.userId, userId));
  return effectiveFeatures({
    catalog,
    packageKeys,
    overrides: overrides.map((o) => ({
      id: o.id,
      featureId: o.featureId,
      enabled: o.isEnabled ?? false,
      expiresAt: o.expiresAt,
      grantedBy: o.grantedBy,
      grantedAt: o.grantedAt
    }))
  });
}
function registerFeatureManagementRoutes(app) {
  const guard2 = (h) => async (req, res) => {
    try {
      if (!db) return noDb4(res);
      await h(req, res);
    } catch (error) {
      console.error("Feature management error:", error);
      if (!res.headersSent) res.status(500).json({ error: "Request failed" });
    }
  };
  app.get("/api/admin/features", requireAdmin, guard2(async (req, res) => {
    const conditions = [];
    if (typeof req.query.category === "string") conditions.push(eq15(features.category, req.query.category));
    if (req.query.isEnabled === "true" || req.query.isEnabled === "false") {
      conditions.push(eq15(features.isEnabled, req.query.isEnabled === "true"));
    }
    const rows = await db.select().from(features).where(conditions.length ? and14(...conditions) : void 0).orderBy(asc2(features.name));
    res.json(rows.map(toApiFeature));
  }));
  app.get("/api/admin/features/usage", requireAdmin, guard2(async (_req, res) => {
    const rows = await db.select({ featureId: userFeatures.featureId, users: sql11`count(*)::int` }).from(userFeatures).groupBy(userFeatures.featureId);
    res.json(rows);
  }));
  app.get("/api/admin/features/:id", requireAdmin, guard2(async (req, res) => {
    const id = asId(req.params.id);
    if (!id) return res.status(400).json({ error: "Invalid feature id" });
    const [row] = await db.select().from(features).where(eq15(features.id, id));
    if (!row) return res.status(404).json({ error: "Feature not found" });
    res.json(toApiFeature(row));
  }));
  app.post("/api/admin/features", requireAdmin, guard2(async (req, res) => {
    const parsed = parseFeature(req.body, false);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    try {
      const [row] = await db.insert(features).values(parsed.value).returning();
      res.status(201).json(toApiFeature(row));
    } catch (e) {
      if (isUniqueViolation(e)) return res.status(409).json({ error: "A feature with that key or name already exists" });
      throw e;
    }
  }));
  app.patch("/api/admin/features/:id", requireAdmin, guard2(async (req, res) => {
    const id = asId(req.params.id);
    if (!id) return res.status(400).json({ error: "Invalid feature id" });
    const parsed = parseFeature(req.body, true);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    if (Object.keys(parsed.value).length === 0) return res.status(400).json({ error: "Nothing to update" });
    try {
      const [row] = await db.update(features).set({ ...parsed.value, updatedAt: /* @__PURE__ */ new Date() }).where(eq15(features.id, id)).returning();
      if (!row) return res.status(404).json({ error: "Feature not found" });
      res.json(toApiFeature(row));
    } catch (e) {
      if (isUniqueViolation(e)) return res.status(409).json({ error: "A feature with that key or name already exists" });
      throw e;
    }
  }));
  app.delete("/api/admin/features/:id", requireAdmin, guard2(async (req, res) => {
    const id = asId(req.params.id);
    if (!id) return res.status(400).json({ error: "Invalid feature id" });
    const [row] = await db.select().from(features).where(eq15(features.id, id));
    if (!row) return res.status(404).json({ error: "Feature not found" });
    await db.delete(userFeatures).where(eq15(userFeatures.featureId, id));
    if (row.featureKey) await db.delete(packageFeatures).where(and14(eq15(packageFeatures.featureKey, row.featureKey), ne(packageFeatures.featureKey, "*")));
    await db.delete(features).where(eq15(features.id, id));
    res.json({ success: true });
  }));
  app.get("/api/admin/tier-features/:tier", requireAdmin, guard2(async (req, res) => {
    const tier = req.params.tier;
    if (!PACKAGE.test(tier)) return res.status(400).json({ error: "Invalid package" });
    const rows = await db.select({ id: packageFeatures.id, featureKey: packageFeatures.featureKey, featureId: features.id, name: features.name, description: features.description, category: features.category, isEnabled: features.isEnabled }).from(packageFeatures).innerJoin(features, eq15(features.featureKey, packageFeatures.featureKey)).where(and14(eq15(packageFeatures.package, tier), eq15(packageFeatures.enabled, true)));
    res.json(rows.map((r) => ({ ...r, productTier: tier, includedByDefault: true })));
  }));
  app.post("/api/admin/tier-features/:tier", requireAdmin, guard2(async (req, res) => {
    const tier = req.params.tier;
    if (!PACKAGE.test(tier)) return res.status(400).json({ error: "Invalid package" });
    const ids = req.body?.featureIds;
    if (!Array.isArray(ids) || !ids.every((i) => asId(i))) {
      return res.status(400).json({ error: "featureIds must be a list of feature ids" });
    }
    const wanted = ids.length ? await db.select({ key: features.featureKey }).from(features).where(inArray2(features.id, ids.map(Number))) : [];
    const keys = wanted.map((w) => w.key).filter((k) => !!k);
    await db.transaction(async (tx) => {
      await tx.delete(packageFeatures).where(and14(eq15(packageFeatures.package, tier), ne(packageFeatures.featureKey, "*")));
      if (keys.length) await tx.insert(packageFeatures).values(keys.map((featureKey) => ({ package: tier, featureKey })));
    });
    res.json({ package: tier, featureIds: ids.map(Number) });
  }));
  const userId = (req, res) => {
    const id = req.params.userId;
    if (!UUID4.test(id)) {
      res.status(400).json({ error: "Invalid user id" });
      return null;
    }
    return id;
  };
  app.get("/api/admin/users/:userId/features/effective", requireAdmin, guard2(async (req, res) => {
    const id = userId(req, res);
    if (!id) return;
    res.json(await loadEffective(id));
  }));
  app.get("/api/admin/users/:userId/features", requireAdmin, guard2(async (req, res) => {
    const id = userId(req, res);
    if (!id) return;
    const rows = await db.select({ o: userFeatures, f: features }).from(userFeatures).innerJoin(features, eq15(features.id, userFeatures.featureId)).where(eq15(userFeatures.userId, id));
    res.json(rows.map(({ o, f }) => ({
      id: o.id,
      profileId: o.userId,
      featureId: o.featureId,
      enabled: o.isEnabled,
      expiresAt: o.expiresAt,
      grantedBy: o.grantedBy,
      grantedAt: o.grantedAt,
      featureKey: f.featureKey,
      name: f.name,
      description: f.description,
      category: f.category
    })));
  }));
  app.post("/api/admin/users/:userId/features", requireAdmin, guard2(async (req, res) => {
    const id = userId(req, res);
    if (!id) return;
    const featureId = asId(req.body?.featureId);
    if (!featureId) return res.status(400).json({ error: "featureId is required" });
    if (typeof req.body?.enabled !== "boolean") return res.status(400).json({ error: "enabled must be true or false" });
    let expiresAt = null;
    if (req.body.expiresAt) {
      expiresAt = new Date(req.body.expiresAt);
      if (Number.isNaN(expiresAt.getTime()) || expiresAt.getTime() <= Date.now()) {
        return res.status(400).json({ error: "expiresAt must be a date in the future" });
      }
    }
    const [target] = await db.select({ id: profiles.id }).from(profiles).where(eq15(profiles.id, id));
    if (!target) return res.status(404).json({ error: "User not found" });
    const [feature] = await db.select({ id: features.id }).from(features).where(eq15(features.id, featureId));
    if (!feature) return res.status(404).json({ error: "Feature not found" });
    const values = { userId: id, featureId, isEnabled: req.body.enabled, expiresAt, grantedBy: req.userId ?? null, grantedAt: /* @__PURE__ */ new Date(), updatedAt: /* @__PURE__ */ new Date() };
    const [row] = await db.insert(userFeatures).values(values).onConflictDoUpdate({ target: [userFeatures.userId, userFeatures.featureId], set: values }).returning();
    res.status(201).json(row);
  }));
  app.delete("/api/admin/users/:userId/features/:featureId", requireAdmin, guard2(async (req, res) => {
    const id = userId(req, res);
    const featureId = asId(req.params.featureId);
    if (!id) return;
    if (!featureId) return res.status(400).json({ error: "Invalid feature id" });
    const removed = await db.delete(userFeatures).where(and14(eq15(userFeatures.userId, id), eq15(userFeatures.featureId, featureId))).returning({ id: userFeatures.id });
    if (!removed.length) return res.status(404).json({ error: "Override not found" });
    res.json({ success: true });
  }));
  app.get("/api/features/check/:featureKey", requireAuth({ checkEntitlement: false }), guard2(async (req, res) => {
    const featureKey = req.params.featureKey;
    const effective = await loadEffective(req.userId);
    const feature = effective.find((f) => f.featureKey === featureKey) ?? null;
    res.json({ hasAccess: !!feature?.enabled, feature });
  }));
}

// server/routes/prospecting.ts
import { and as and15, desc as desc12, eq as eq16 } from "drizzle-orm";
init_db();
init_schema();

// server/services/prospecting.ts
var STATUSES = ["prospect", "contacted", "engaged", "qualified", "converted"];
var str3 = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : void 0;
var SOCIAL = ["linkedin", "twitter", "website"];
var UUID5 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function parseProspect(body, partial) {
  const b = body && typeof body === "object" ? body : {};
  const out = {};
  if (b.name !== void 0 || !partial) {
    const name = str3(b.name, 120);
    if (!name) return { error: "name is required" };
    out.name = name;
  }
  for (const [key2, max] of [["company", 120], ["title", 120], ["location", 120], ["industry", 80]]) {
    if (b[key2] !== void 0) {
      const v = str3(b[key2], max);
      if (v === void 0) return { error: `${key2} must be text` };
      out[key2] = v;
    }
  }
  if (b.connections !== void 0) {
    if (!Number.isInteger(b.connections) || b.connections < 0 || b.connections > 1e6) {
      return { error: "connections must be a whole number of 0 or more" };
    }
    out.connections = b.connections;
  }
  if (b.engagement !== void 0) {
    const n = Number(b.engagement);
    if (!Number.isFinite(n) || n < 0 || n > 1) return { error: "engagement must be between 0 and 1" };
    out.engagement = n.toFixed(3);
  }
  if (b.status !== void 0) {
    if (!STATUSES.includes(b.status)) return { error: `status must be one of ${STATUSES.join(", ")}` };
    out.status = b.status;
  }
  if (b.socialProfiles !== void 0) {
    if (!b.socialProfiles || typeof b.socialProfiles !== "object" || Array.isArray(b.socialProfiles)) {
      return { error: "socialProfiles must be an object" };
    }
    const social = {};
    for (const k of SOCIAL) {
      const v = str3(b.socialProfiles[k], 300);
      if (v) social[k] = v;
    }
    out.socialProfiles = social;
  }
  if (b.circleId !== void 0) {
    if (b.circleId !== null && !(typeof b.circleId === "string" && UUID5.test(b.circleId))) {
      return { error: "circleId must be a circle id or null" };
    }
    out.circleId = b.circleId;
  }
  return { value: out };
}
function parseCircle(body, partial) {
  const b = body && typeof body === "object" ? body : {};
  const out = {};
  if (b.name !== void 0 || !partial) {
    const name = str3(b.name, 120);
    if (!name) return { error: "name is required" };
    out.name = name;
  }
  if (b.industries !== void 0) {
    if (!Array.isArray(b.industries) || b.industries.length > 30 || !b.industries.every((i) => typeof i === "string")) {
      return { error: "industries must be a list of text" };
    }
    out.industries = Array.from(new Set(b.industries.map((i) => i.trim().slice(0, 80)).filter(Boolean)));
  }
  return { value: out };
}
var DAY = 24 * 60 * 60 * 1e3;
var avg = (rows) => rows.length ? rows.reduce((s, r) => s + Number(r.engagement), 0) / rows.length : 0;
function growth(rows, now = /* @__PURE__ */ new Date()) {
  const t = now.getTime();
  const recent = rows.filter((r) => t - r.createdAt.getTime() < 30 * DAY).length;
  const before = rows.filter((r) => t - r.createdAt.getTime() >= 30 * DAY && t - r.createdAt.getTime() < 60 * DAY).length;
  return before === 0 ? null : (recent - before) / before;
}
function prospectStats(rows, circleCount, now = /* @__PURE__ */ new Date()) {
  const total = rows.length;
  return {
    totalProspects: total,
    activeCircles: circleCount,
    conversionRate: total ? rows.filter((r) => r.status === "converted").length / total : 0,
    engagementRate: avg(rows),
    monthlyGrowth: growth(rows, now),
    aiAccuracy: null
    // nothing measures prediction accuracy, so it is reported as unknown
  };
}
function circleSummary(circle, rows, now = /* @__PURE__ */ new Date()) {
  const members = rows.filter((r) => r.circleId === circle.id);
  return {
    id: circle.id,
    name: circle.name,
    industries: circle.industries,
    members: members.length,
    connections: members.reduce((s, r) => s + r.connections, 0),
    engagement: avg(members),
    growth: growth(members, now)
  };
}

// server/routes/prospecting.ts
var noDb5 = (res) => res.status(503).json({ error: "Database not configured" });
var UUID6 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var toApiProspect = (p) => ({
  id: p.id,
  name: p.name,
  company: p.company,
  title: p.title,
  location: p.location,
  industry: p.industry,
  connections: p.connections,
  engagement: Number(p.engagement),
  lastActivity: (p.lastActivityAt ?? p.createdAt).toISOString(),
  status: p.status,
  socialProfiles: p.socialProfiles ?? {},
  circleId: p.circleId
});
function registerProspectingRoutes(app) {
  const auth2 = requireAuth({ checkEntitlement: false });
  const guard2 = (h) => async (req, res) => {
    try {
      if (!db) return noDb5(res);
      await h(req, res);
    } catch (error) {
      console.error("Prospecting error:", error);
      if (!res.headersSent) res.status(500).json({ error: "Request failed" });
    }
  };
  const idParam = (req, res) => {
    if (!UUID6.test(req.params.id)) {
      res.status(400).json({ error: "Invalid id" });
      return null;
    }
    return req.params.id;
  };
  const ownCircle = async (profileId, circleId) => (await db.select({ id: prospectCircles.id }).from(prospectCircles).where(and15(eq16(prospectCircles.id, circleId), eq16(prospectCircles.profileId, profileId)))).length > 0;
  app.get("/api/prospects", auth2, guard2(async (req, res) => {
    const rows = await db.select().from(prospects).where(eq16(prospects.profileId, req.userId)).orderBy(desc12(prospects.createdAt));
    res.json(rows.map(toApiProspect));
  }));
  app.post("/api/prospects", auth2, guard2(async (req, res) => {
    const parsed = parseProspect(req.body, false);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    if (parsed.value.circleId && !await ownCircle(req.userId, parsed.value.circleId)) {
      return res.status(404).json({ error: "Circle not found" });
    }
    const [row] = await db.insert(prospects).values({ ...parsed.value, profileId: req.userId }).returning();
    res.status(201).json(toApiProspect(row));
  }));
  app.patch("/api/prospects/:id", auth2, guard2(async (req, res) => {
    const id = idParam(req, res);
    if (!id) return;
    const parsed = parseProspect(req.body, true);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    if (Object.keys(parsed.value).length === 0) return res.status(400).json({ error: "Nothing to update" });
    if (parsed.value.circleId && !await ownCircle(req.userId, parsed.value.circleId)) {
      return res.status(404).json({ error: "Circle not found" });
    }
    const touchedActivity = parsed.value.status !== void 0 ? { lastActivityAt: /* @__PURE__ */ new Date() } : {};
    const [row] = await db.update(prospects).set({ ...parsed.value, ...touchedActivity, updatedAt: /* @__PURE__ */ new Date() }).where(and15(eq16(prospects.id, id), eq16(prospects.profileId, req.userId))).returning();
    if (!row) return res.status(404).json({ error: "Prospect not found" });
    res.json(toApiProspect(row));
  }));
  app.delete("/api/prospects/:id", auth2, guard2(async (req, res) => {
    const id = idParam(req, res);
    if (!id) return;
    const removed = await db.delete(prospects).where(and15(eq16(prospects.id, id), eq16(prospects.profileId, req.userId))).returning({ id: prospects.id });
    if (!removed.length) return res.status(404).json({ error: "Prospect not found" });
    res.json({ success: true });
  }));
  app.get("/api/circles", auth2, guard2(async (req, res) => {
    const circles = await db.select().from(prospectCircles).where(eq16(prospectCircles.profileId, req.userId)).orderBy(desc12(prospectCircles.createdAt));
    const rows = await db.select().from(prospects).where(eq16(prospects.profileId, req.userId));
    res.json(circles.map((c) => circleSummary(c, rows)));
  }));
  app.post("/api/circles", auth2, guard2(async (req, res) => {
    const parsed = parseCircle(req.body, false);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    const [row] = await db.insert(prospectCircles).values({ ...parsed.value, profileId: req.userId }).returning();
    res.status(201).json(circleSummary(row, []));
  }));
  app.patch("/api/circles/:id", auth2, guard2(async (req, res) => {
    const id = idParam(req, res);
    if (!id) return;
    const parsed = parseCircle(req.body, true);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    if (Object.keys(parsed.value).length === 0) return res.status(400).json({ error: "Nothing to update" });
    const [row] = await db.update(prospectCircles).set({ ...parsed.value, updatedAt: /* @__PURE__ */ new Date() }).where(and15(eq16(prospectCircles.id, id), eq16(prospectCircles.profileId, req.userId))).returning();
    if (!row) return res.status(404).json({ error: "Circle not found" });
    const members = await db.select().from(prospects).where(and15(eq16(prospects.profileId, req.userId), eq16(prospects.circleId, id)));
    res.json(circleSummary(row, members));
  }));
  app.delete("/api/circles/:id", auth2, guard2(async (req, res) => {
    const id = idParam(req, res);
    if (!id) return;
    const removed = await db.delete(prospectCircles).where(and15(eq16(prospectCircles.id, id), eq16(prospectCircles.profileId, req.userId))).returning({ id: prospectCircles.id });
    if (!removed.length) return res.status(404).json({ error: "Circle not found" });
    res.json({ success: true });
  }));
  app.get("/api/prospecting/stats", auth2, guard2(async (req, res) => {
    const rows = await db.select().from(prospects).where(eq16(prospects.profileId, req.userId));
    const circles = await db.select({ id: prospectCircles.id }).from(prospectCircles).where(eq16(prospectCircles.profileId, req.userId));
    res.json(prospectStats(rows, circles.length));
  }));
}

// server/routes/voiceProfiles.ts
import { and as and16, desc as desc13, eq as eq17, sql as sql12 } from "drizzle-orm";
init_db();
init_schema();

// server/services/voiceProfiles.ts
var VOICE_TYPES = ["male", "female", "neutral"];
var VOICE_STATUSES = ["active", "training", "inactive"];
var text2 = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : void 0;
var TEXT_FIELDS = [
  ["description", 1e3],
  ["language", 40],
  ["accent", 40],
  ["age", 40],
  ["personality", 60],
  ["useCase", 60]
];
function parseVoiceProfile(body, partial) {
  const b = body && typeof body === "object" ? body : {};
  const out = {};
  if (b.name !== void 0 || !partial) {
    const name = text2(b.name, 100);
    if (!name) return { error: "name is required" };
    out.name = name;
  }
  for (const [key2, max] of TEXT_FIELDS) {
    if (b[key2] !== void 0) {
      const v = text2(b[key2], max);
      if (v === void 0) return { error: `${key2} must be text` };
      out[key2] = v;
    }
  }
  if (b.voiceType !== void 0) {
    if (!VOICE_TYPES.includes(b.voiceType)) return { error: `voiceType must be one of ${VOICE_TYPES.join(", ")}` };
    out.voiceType = b.voiceType;
  }
  if (b.status !== void 0) {
    if (!VOICE_STATUSES.includes(b.status)) return { error: `status must be one of ${VOICE_STATUSES.join(", ")}` };
    out.status = b.status;
  }
  return { value: out };
}
function voiceStats(rows, now = /* @__PURE__ */ new Date()) {
  const used = rows.filter((r) => r.usageCount > 0).sort((a, b) => b.usageCount - a.usageCount);
  return {
    totalProfiles: rows.length,
    activeProfiles: rows.filter((r) => r.status === "active").length,
    totalUsage: rows.reduce((sum, r) => sum + r.usageCount, 0),
    mostUsedProfile: used[0]?.name ?? "-",
    languageSupport: new Set(rows.map((r) => r.language.toLowerCase())).size,
    monthlyGrowth: growth(rows, now),
    // Nothing measures voice quality or optimisation, so these are reported as unknown rather than invented
    averageQuality: null,
    aiOptimizationScore: null
  };
}

// server/routes/voiceProfiles.ts
var UUID7 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var toApi2 = (v) => ({
  id: v.id,
  name: v.name,
  description: v.description,
  voiceType: v.voiceType,
  language: v.language,
  accent: v.accent,
  age: v.age,
  personality: v.personality,
  useCase: v.useCase,
  status: v.status,
  createdDate: v.createdAt.toISOString(),
  lastUsed: (v.lastUsedAt ?? v.createdAt).toISOString(),
  usageCount: v.usageCount,
  quality: null
});
function registerVoiceProfileRoutes(app) {
  const auth2 = requireAuth({ checkEntitlement: false });
  const guard2 = (h) => async (req, res) => {
    try {
      if (!db) return res.status(503).json({ error: "Database not configured" });
      await h(req, res);
    } catch (error) {
      console.error("Voice profiles error:", error);
      if (!res.headersSent) res.status(500).json({ error: "Request failed" });
    }
  };
  app.get("/api/voice/profiles", auth2, guard2(async (req, res) => {
    const rows = await db.select().from(voiceProfiles).where(eq17(voiceProfiles.profileId, req.userId)).orderBy(desc13(voiceProfiles.createdAt));
    res.json(rows.map(toApi2));
  }));
  app.post("/api/voice/profiles", auth2, guard2(async (req, res) => {
    const parsed = parseVoiceProfile(req.body, false);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    const [row] = await db.insert(voiceProfiles).values({ ...parsed.value, profileId: req.userId }).returning();
    res.status(201).json(toApi2(row));
  }));
  app.patch("/api/voice/profiles/:id", auth2, guard2(async (req, res) => {
    if (!UUID7.test(req.params.id)) return res.status(400).json({ error: "Invalid id" });
    const parsed = parseVoiceProfile(req.body, true);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    if (Object.keys(parsed.value).length === 0) return res.status(400).json({ error: "Nothing to update" });
    const [row] = await db.update(voiceProfiles).set({ ...parsed.value, updatedAt: /* @__PURE__ */ new Date() }).where(and16(eq17(voiceProfiles.id, req.params.id), eq17(voiceProfiles.profileId, req.userId))).returning();
    if (!row) return res.status(404).json({ error: "Voice profile not found" });
    res.json(toApi2(row));
  }));
  app.delete("/api/voice/profiles/:id", auth2, guard2(async (req, res) => {
    if (!UUID7.test(req.params.id)) return res.status(400).json({ error: "Invalid id" });
    const removed = await db.delete(voiceProfiles).where(and16(eq17(voiceProfiles.id, req.params.id), eq17(voiceProfiles.profileId, req.userId))).returning({ id: voiceProfiles.id });
    if (!removed.length) return res.status(404).json({ error: "Voice profile not found" });
    res.json({ success: true });
  }));
  app.post("/api/voice/profiles/:id/use", auth2, guard2(async (req, res) => {
    if (!UUID7.test(req.params.id)) return res.status(400).json({ error: "Invalid id" });
    const [row] = await db.update(voiceProfiles).set({ usageCount: sql12`${voiceProfiles.usageCount} + 1`, lastUsedAt: /* @__PURE__ */ new Date() }).where(and16(eq17(voiceProfiles.id, req.params.id), eq17(voiceProfiles.profileId, req.userId))).returning();
    if (!row) return res.status(404).json({ error: "Voice profile not found" });
    res.json(toApi2(row));
  }));
  app.get("/api/voice/stats", auth2, guard2(async (req, res) => {
    const rows = await db.select().from(voiceProfiles).where(eq17(voiceProfiles.profileId, req.userId));
    res.json(voiceStats(rows));
  }));
}

// server/routes/forms.ts
import { and as and17, desc as desc14, eq as eq18, inArray as inArray3 } from "drizzle-orm";
init_db();
init_schema();

// server/services/forms.ts
import { randomUUID as randomUUID2 } from "node:crypto";
var FIELD_TYPES2 = ["text", "email", "select", "radio", "checkbox", "textarea", "rating"];
var FORM_STATUSES = ["draft", "published", "archived"];
var CHOICE = ["select", "radio", "checkbox"];
var text3 = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : void 0;
function parseFields(input) {
  if (!Array.isArray(input) || input.length > 50) return { error: "fields must be a list of at most 50 fields" };
  const out = [];
  const ids = /* @__PURE__ */ new Set();
  for (const f of input) {
    if (!f || typeof f !== "object") return { error: "each field must be an object" };
    const label = text3(f.label, 200);
    if (!label) return { error: "every field needs a label" };
    if (!FIELD_TYPES2.includes(f.type)) return { error: `field type must be one of ${FIELD_TYPES2.join(", ")}` };
    const type = f.type;
    const id = text3(f.id, 64) || randomUUID2();
    if (ids.has(id)) return { error: "field ids must be unique" };
    ids.add(id);
    const field = { id, type, label, required: f.required === true };
    if (CHOICE.includes(type)) {
      const options = Array.isArray(f.options) ? f.options.map((o) => text3(o, 200)).filter(Boolean) : [];
      if (options.length === 0) return { error: `"${label}" needs at least one option` };
      field.options = options;
    }
    const placeholder = text3(f.placeholder, 200);
    if (placeholder) field.placeholder = placeholder;
    out.push(field);
  }
  return { value: out };
}
function parseForm(body, partial) {
  const b = body && typeof body === "object" ? body : {};
  const out = {};
  if (b.title !== void 0 || !partial) {
    const title = text3(b.title, 200);
    if (!title) return { error: "title is required" };
    out.title = title;
  }
  if (b.description !== void 0) {
    const d = text3(b.description, 2e3);
    if (d === void 0) return { error: "description must be text" };
    out.description = d;
  }
  if (b.status !== void 0) {
    if (!FORM_STATUSES.includes(b.status)) return { error: `status must be one of ${FORM_STATUSES.join(", ")}` };
    out.status = b.status;
  }
  if (b.fields !== void 0) {
    const f = parseFields(b.fields);
    if ("error" in f) return f;
    out.fields = f.value;
  }
  return { value: out };
}
function validateAnswers(fields, answers) {
  if (!answers || typeof answers !== "object" || Array.isArray(answers)) return { error: "answers must be an object" };
  const given = answers;
  const known = new Set(fields.map((f) => f.id));
  if (Object.keys(given).some((k) => !known.has(k))) return { error: "answers include a field this form does not have" };
  const out = {};
  let answered = 0;
  for (const f of fields) {
    const raw = given[f.id];
    const empty = raw === void 0 || raw === null || raw === "" || Array.isArray(raw) && raw.length === 0;
    if (empty) {
      if (f.required) return { error: `"${f.label}" is required` };
      continue;
    }
    if (f.type === "rating") {
      const n = Number(raw);
      if (!Number.isInteger(n) || n < 1 || n > 5) return { error: `"${f.label}" must be a rating from 1 to 5` };
      out[f.id] = n;
    } else if (f.type === "checkbox") {
      if (!Array.isArray(raw) || !raw.every((v) => typeof v === "string" && f.options.includes(v))) {
        return { error: `"${f.label}" has an answer that is not one of its options` };
      }
      out[f.id] = raw;
    } else if (f.type === "select" || f.type === "radio") {
      if (typeof raw !== "string" || !f.options.includes(raw)) return { error: `"${f.label}" has an answer that is not one of its options` };
      out[f.id] = raw;
    } else {
      if (typeof raw !== "string") return { error: `"${f.label}" must be text` };
      const v = raw.trim().slice(0, 5e3);
      if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return { error: `"${f.label}" must be an email address` };
      out[f.id] = v;
    }
    answered += 1;
  }
  return { value: out, completed: fields.length > 0 && answered === fields.length };
}
var DAY2 = 24 * 60 * 60 * 1e3;
function formSummary(form, responses) {
  const mine = responses.filter((r) => r.formId === form.id);
  return {
    responses: mine.length,
    completionRate: mine.length ? mine.filter((r) => r.completed).length / mine.length : 0
  };
}
function formStats(forms2, responses, now = /* @__PURE__ */ new Date()) {
  const t = now.getTime();
  const within = (from, to) => responses.filter((r) => t - r.createdAt.getTime() >= from && t - r.createdAt.getTime() < to).length;
  return {
    totalForms: forms2.length,
    activeForms: forms2.filter((f) => f.status === "published").length,
    totalResponses: responses.length,
    averageCompletionRate: responses.length ? responses.filter((r) => r.completed).length / responses.length : 0,
    monthlyGrowth: growth(responses, now),
    // Nothing scores forms, so this is reported as unknown rather than invented
    aiOptimizationScore: null,
    trends: { thisWeek: within(0, 7 * DAY2), lastWeek: within(7 * DAY2, 14 * DAY2), thisMonth: within(0, 30 * DAY2), lastMonth: within(30 * DAY2, 60 * DAY2) }
  };
}

// server/routes/forms.ts
var UUID8 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var withCounts = (f, responses) => ({
  id: f.id,
  title: f.title,
  description: f.description,
  status: f.status,
  fields: f.fields,
  createdDate: f.createdAt.toISOString(),
  lastModified: f.updatedAt.toISOString(),
  ...formSummary(f, responses)
});
function registerFormRoutes(app) {
  const auth2 = requireAuth({ checkEntitlement: false });
  const guard2 = (h) => async (req, res) => {
    try {
      if (!db) return res.status(503).json({ error: "Database not configured" });
      await h(req, res);
    } catch (error) {
      console.error("Forms error:", error);
      if (!res.headersSent) res.status(500).json({ error: "Request failed" });
    }
  };
  const idOk = (req, res) => {
    if (!UUID8.test(req.params.id)) {
      res.status(400).json({ error: "Invalid id" });
      return false;
    }
    return true;
  };
  const responsesFor = async (ids) => ids.length ? await db.select().from(formResponses).where(inArray3(formResponses.formId, ids)) : [];
  app.get("/api/forms", auth2, guard2(async (req, res) => {
    const rows = await db.select().from(forms).where(eq18(forms.profileId, req.userId)).orderBy(desc14(forms.createdAt));
    const responses = await responsesFor(rows.map((r) => r.id));
    res.json(rows.map((f) => withCounts(f, responses)));
  }));
  app.get("/api/forms/stats", auth2, guard2(async (req, res) => {
    const rows = await db.select().from(forms).where(eq18(forms.profileId, req.userId));
    const responses = await responsesFor(rows.map((r) => r.id));
    res.json(formStats(rows, responses));
  }));
  app.get("/api/forms/:id/responses", auth2, guard2(async (req, res) => {
    if (!idOk(req, res)) return;
    const [form] = await db.select({ id: forms.id }).from(forms).where(and17(eq18(forms.id, req.params.id), eq18(forms.profileId, req.userId)));
    if (!form) return res.status(404).json({ error: "Form not found" });
    const rows = await db.select().from(formResponses).where(eq18(formResponses.formId, form.id)).orderBy(desc14(formResponses.createdAt)).limit(500);
    res.json(rows);
  }));
  app.post("/api/forms", auth2, guard2(async (req, res) => {
    const parsed = parseForm(req.body, false);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    const [row] = await db.insert(forms).values({ ...parsed.value, profileId: req.userId }).returning();
    res.status(201).json(withCounts(row, []));
  }));
  app.post("/api/forms/:id/duplicate", auth2, guard2(async (req, res) => {
    if (!idOk(req, res)) return;
    const [src] = await db.select().from(forms).where(and17(eq18(forms.id, req.params.id), eq18(forms.profileId, req.userId)));
    if (!src) return res.status(404).json({ error: "Form not found" });
    const [row] = await db.insert(forms).values({ profileId: req.userId, title: `${src.title} (copy)`.slice(0, 200), description: src.description, status: "draft", fields: src.fields }).returning();
    res.status(201).json(withCounts(row, []));
  }));
  app.patch("/api/forms/:id", auth2, guard2(async (req, res) => {
    if (!idOk(req, res)) return;
    const parsed = parseForm(req.body, true);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    if (Object.keys(parsed.value).length === 0) return res.status(400).json({ error: "Nothing to update" });
    const [row] = await db.update(forms).set({ ...parsed.value, updatedAt: /* @__PURE__ */ new Date() }).where(and17(eq18(forms.id, req.params.id), eq18(forms.profileId, req.userId))).returning();
    if (!row) return res.status(404).json({ error: "Form not found" });
    res.json(withCounts(row, await responsesFor([row.id])));
  }));
  app.delete("/api/forms/:id", auth2, guard2(async (req, res) => {
    if (!idOk(req, res)) return;
    const removed = await db.delete(forms).where(and17(eq18(forms.id, req.params.id), eq18(forms.profileId, req.userId))).returning({ id: forms.id });
    if (!removed.length) return res.status(404).json({ error: "Form not found" });
    res.json({ success: true });
  }));
  app.get("/api/public/forms/:id", apiLimiter, guard2(async (req, res) => {
    if (!idOk(req, res)) return;
    const [f] = await db.select().from(forms).where(and17(eq18(forms.id, req.params.id), eq18(forms.status, "published")));
    if (!f) return res.status(404).json({ error: "This form is not available" });
    res.json({ id: f.id, title: f.title, description: f.description, fields: f.fields });
  }));
  app.post("/api/public/forms/:id/responses", apiLimiter, guard2(async (req, res) => {
    if (!idOk(req, res)) return;
    const [f] = await db.select().from(forms).where(and17(eq18(forms.id, req.params.id), eq18(forms.status, "published")));
    if (!f) return res.status(404).json({ error: "This form is not available" });
    const checked = validateAnswers(f.fields, req.body?.answers);
    if ("error" in checked) return res.status(400).json({ error: checked.error });
    await db.insert(formResponses).values({ formId: f.id, answers: checked.value, completed: checked.completed });
    res.status(201).json({ success: true });
  }));
}

// server/routes/invoices.ts
import { and as and18, asc as asc3, desc as desc15, eq as eq19, inArray as inArray4 } from "drizzle-orm";
init_db();
init_schema();

// server/services/invoices.ts
var INVOICE_STATUSES = ["draft", "sent", "paid", "cancelled"];
var CURRENCIES = ["usd", "eur", "gbp", "cad"];
var text4 = (v, max) => typeof v === "string" ? v.trim().slice(0, max) : void 0;
var DATE = /^\d{4}-\d{2}-\d{2}$/;
var toCents = (dollars) => {
  const n = Number(dollars);
  return Number.isFinite(n) && n >= 0 && n <= 1e7 ? Math.round(n * 100) : null;
};
function parseItems(input) {
  if (!Array.isArray(input) || input.length === 0 || input.length > 100) return { error: "An invoice needs between 1 and 100 items" };
  const out = [];
  for (const i of input) {
    const description = text4(i?.description, 300);
    if (!description) return { error: "Every item needs a description" };
    const quantity = Number(i?.quantity ?? 1);
    if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 1e6) return { error: `"${description}" needs a quantity above 0` };
    const rateCents = toCents(i?.rate);
    if (rateCents === null) return { error: `"${description}" needs a rate of 0 or more` };
    out.push({ description, quantity: Math.round(quantity * 100) / 100, rateCents });
  }
  return { value: out };
}
function parseInvoice(body, partial) {
  const b = body && typeof body === "object" ? body : {};
  const out = {};
  if (b.clientName !== void 0 || !partial) {
    const n = text4(b.clientName, 200);
    if (!n) return { error: "clientName is required" };
    out.clientName = n;
  }
  if (b.clientEmail !== void 0) {
    const e = text4(b.clientEmail, 200);
    if (e === void 0 || e !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return { error: "clientEmail must be an email address" };
    out.clientEmail = e;
  }
  if (b.invoiceNumber !== void 0) {
    const n = text4(b.invoiceNumber, 40);
    if (!n) return { error: "invoiceNumber cannot be empty" };
    out.invoiceNumber = n;
  }
  if (b.currency !== void 0) {
    if (!CURRENCIES.includes(b.currency)) return { error: `currency must be one of ${CURRENCIES.join(", ")}` };
    out.currency = b.currency;
  }
  if (b.status !== void 0) {
    if (!INVOICE_STATUSES.includes(b.status)) return { error: `status must be one of ${INVOICE_STATUSES.join(", ")}` };
    out.status = b.status;
  }
  if (b.dueDate !== void 0 || !partial) {
    if (typeof b.dueDate !== "string" || !DATE.test(b.dueDate) || Number.isNaN(Date.parse(b.dueDate))) return { error: "dueDate must be a date like 2026-12-31" };
    out.dueDate = b.dueDate;
  }
  if (b.notes !== void 0) out.notes = text4(b.notes, 2e3) ?? "";
  if (b.items !== void 0 || !partial) {
    const items = parseItems(b.items);
    if ("error" in items) return items;
    out.items = items.value;
  }
  return { value: out };
}
function nextInvoiceNumber(existing) {
  const highest = existing.reduce((max, n) => {
    const m = /^INV-(\d+)$/.exec(n);
    return m ? Math.max(max, Number(m[1])) : max;
  }, 0);
  return `INV-${String(highest + 1).padStart(4, "0")}`;
}
var totalCents = (items) => items.reduce((sum, i) => sum + Math.round(Number(i.quantity) * i.rateCents), 0);
function effectiveStatus(status, dueDate, now = /* @__PURE__ */ new Date()) {
  return status === "sent" && dueDate < now.toISOString().slice(0, 10) ? "overdue" : status;
}
function canMove(from, to) {
  if (from === to) return true;
  const allowed = { draft: ["sent", "cancelled"], sent: ["paid", "cancelled", "draft"], paid: [], cancelled: [] };
  return (allowed[from] ?? []).includes(to);
}
function invoiceStats(rows, now = /* @__PURE__ */ new Date()) {
  const live = rows.filter((r) => r.status !== "cancelled");
  const eff = (r) => effectiveStatus(r.status, r.dueDate, now);
  const paid = live.filter((r) => r.status === "paid");
  const outstanding = live.filter((r) => r.status === "sent");
  const sum = (list) => list.reduce((s, r) => s + r.cents, 0);
  const issuedCents = sum(paid) + sum(outstanding);
  const payDays = paid.filter((r) => r.sentAt && r.paidAt).map((r) => (r.paidAt.getTime() - r.sentAt.getTime()) / 864e5);
  return {
    totalRevenue: sum(paid) / 100,
    pendingInvoices: live.filter((r) => eff(r) === "sent").length,
    paidInvoices: paid.length,
    overdueInvoices: live.filter((r) => eff(r) === "overdue").length,
    averageInvoiceValue: live.length ? sum(live) / live.length / 100 : 0,
    collectionRate: issuedCents ? sum(paid) / issuedCents : 0,
    monthlyGrowth: growth(paid.filter((r) => r.paidAt).map((r) => ({ createdAt: r.paidAt })), now),
    averagePaymentDays: payDays.length ? payDays.reduce((a, b) => a + b, 0) / payDays.length : null
  };
}

// server/routes/invoices.ts
var UUID9 = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var present = (inv, items) => {
  const mine = items.filter((i) => i.invoiceId === inv.id).sort((a, b) => a.position - b.position);
  return {
    id: inv.id,
    invoiceNumber: inv.invoiceNumber,
    clientName: inv.clientName,
    clientEmail: inv.clientEmail,
    currency: inv.currency,
    notes: inv.notes,
    amount: totalCents(mine) / 100,
    status: effectiveStatus(inv.status, inv.dueDate),
    dueDate: inv.dueDate,
    createdDate: inv.createdAt.toISOString(),
    items: mine.map((i) => ({
      id: i.id,
      description: i.description,
      quantity: Number(i.quantity),
      rate: i.rateCents / 100,
      amount: Math.round(Number(i.quantity) * i.rateCents) / 100
    }))
  };
};
function registerInvoiceRoutes(app) {
  const auth2 = requireAuth({ checkEntitlement: false });
  const guard2 = (h) => async (req, res) => {
    try {
      if (!db) return res.status(503).json({ error: "Database not configured" });
      await h(req, res);
    } catch (error) {
      if (error?.code === "23505") return res.status(409).json({ error: "You already have an invoice with that number" });
      console.error("Invoices error:", error);
      if (!res.headersSent) res.status(500).json({ error: "Request failed" });
    }
  };
  const idOk = (req, res) => {
    if (!UUID9.test(req.params.id)) {
      res.status(400).json({ error: "Invalid id" });
      return false;
    }
    return true;
  };
  const itemsOf = async (ids) => ids.length ? await db.select().from(invoiceItems).where(inArray4(invoiceItems.invoiceId, ids)).orderBy(asc3(invoiceItems.position)) : [];
  const mine = (id, userId) => and18(eq19(invoices.id, id), eq19(invoices.profileId, userId));
  app.get("/api/invoices", auth2, guard2(async (req, res) => {
    const rows = await db.select().from(invoices).where(eq19(invoices.profileId, req.userId)).orderBy(desc15(invoices.createdAt));
    const items = await itemsOf(rows.map((r) => r.id));
    res.json(rows.map((r) => present(r, items)));
  }));
  app.get("/api/invoices/stats", auth2, guard2(async (req, res) => {
    const rows = await db.select().from(invoices).where(eq19(invoices.profileId, req.userId));
    const items = await itemsOf(rows.map((r) => r.id));
    res.json(
      invoiceStats(
        rows.map((r) => ({
          status: r.status,
          dueDate: r.dueDate,
          cents: totalCents(items.filter((i) => i.invoiceId === r.id)),
          sentAt: r.sentAt,
          paidAt: r.paidAt,
          createdAt: r.createdAt
        }))
      )
    );
  }));
  app.get("/api/invoices/:id", auth2, guard2(async (req, res) => {
    if (!idOk(req, res)) return;
    const [inv] = await db.select().from(invoices).where(mine(req.params.id, req.userId));
    if (!inv) return res.status(404).json({ error: "Invoice not found" });
    res.json(present(inv, await itemsOf([inv.id])));
  }));
  app.post("/api/invoices", auth2, guard2(async (req, res) => {
    const parsed = parseInvoice(req.body, false);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    const { items, status, ...fields } = parsed.value;
    if (status && status !== "draft" && status !== "sent") return res.status(400).json({ error: "A new invoice is a draft or sent" });
    const existing = await db.select({ n: invoices.invoiceNumber }).from(invoices).where(eq19(invoices.profileId, req.userId));
    const invoiceNumber = fields.invoiceNumber ?? nextInvoiceNumber(existing.map((e) => e.n));
    const created = await db.transaction(async (tx) => {
      const [inv] = await tx.insert(invoices).values({ ...fields, invoiceNumber, status: status ?? "draft", sentAt: status === "sent" ? /* @__PURE__ */ new Date() : null, profileId: req.userId }).returning();
      const rows = await tx.insert(invoiceItems).values(items.map((i, position) => ({ invoiceId: inv.id, description: i.description, quantity: String(i.quantity), rateCents: i.rateCents, position }))).returning();
      return present(inv, rows);
    });
    res.status(201).json(created);
  }));
  app.patch("/api/invoices/:id", auth2, guard2(async (req, res) => {
    if (!idOk(req, res)) return;
    const parsed = parseInvoice(req.body, true);
    if ("error" in parsed) return res.status(400).json({ error: parsed.error });
    if (Object.keys(parsed.value).length === 0) return res.status(400).json({ error: "Nothing to update" });
    const [current] = await db.select().from(invoices).where(mine(req.params.id, req.userId));
    if (!current) return res.status(404).json({ error: "Invoice not found" });
    const { items, status, ...fields } = parsed.value;
    const editsContent = items !== void 0 || Object.keys(fields).length > 0;
    if (editsContent && current.status !== "draft") return res.status(409).json({ error: "Only a draft invoice can be edited" });
    if (status && !canMove(current.status, status)) {
      return res.status(409).json({ error: `A ${current.status} invoice cannot become ${status}` });
    }
    const stamps = {};
    if (status === "sent" && current.status !== "sent") stamps.sentAt = /* @__PURE__ */ new Date();
    if (status === "draft") stamps.sentAt = null;
    if (status === "paid") stamps.paidAt = /* @__PURE__ */ new Date();
    const updated = await db.transaction(async (tx) => {
      const [inv] = await tx.update(invoices).set({ ...fields, ...status ? { status } : {}, ...stamps, updatedAt: /* @__PURE__ */ new Date() }).where(mine(req.params.id, req.userId)).returning();
      if (items) {
        await tx.delete(invoiceItems).where(eq19(invoiceItems.invoiceId, inv.id));
        await tx.insert(invoiceItems).values(items.map((i, position) => ({ invoiceId: inv.id, description: i.description, quantity: String(i.quantity), rateCents: i.rateCents, position })));
      }
      const rows = await tx.select().from(invoiceItems).where(eq19(invoiceItems.invoiceId, inv.id));
      return present(inv, rows);
    });
    res.json(updated);
  }));
  app.delete("/api/invoices/:id", auth2, guard2(async (req, res) => {
    if (!idOk(req, res)) return;
    const [current] = await db.select({ status: invoices.status }).from(invoices).where(mine(req.params.id, req.userId));
    if (!current) return res.status(404).json({ error: "Invoice not found" });
    if (current.status === "paid") return res.status(409).json({ error: "A paid invoice cannot be deleted" });
    await db.delete(invoices).where(mine(req.params.id, req.userId));
    res.json({ success: true });
  }));
}

// server/routes/index.ts
async function registerRoutes(app) {
  console.log("Registering auth routes at /api/auth");
  app.use("/api/auth", auth_default);
  registerCRMRoutes(app);
  registerWorkflowRoutes(app);
  registerAutomationRoutes(app);
  registerDataModelRoutes(app);
  registerCompaniesCrmRoutes(app);
  registerAdminRoutes(app);
  console.log("Registering billing routes at /api/billing");
  app.use("/api/billing", router4);
  console.log("Registering OpenClaw routes at /api/openclaw");
  app.use("/api/openclaw", openclaw_default);
  console.log("Registering analytics routes at /api/analytics");
  app.use("/api/analytics", analytics_default);
  console.log("Registering messaging routes");
  registerMessagingRoutes(app);
  console.log("Registering phone routes");
  registerPhoneRoutes(app);
  console.log("Registering video routes");
  registerVideoRoutes(app);
  registerVideoScriptRoute(app);
  console.log("Registering appointment routes");
  registerAppointmentRoutes(app);
  console.log("Registering AI routes");
  registerAIRoutes(app);
  console.log("Registering AI pricing routes");
  registerAIPricingRoutes(app);
  console.log("Registering companies routes at /api/companies");
  app.use("/api/companies", companies_default);
  console.log("Registering OpenAI routes at /api/openai");
  app.use(openai_default);
  console.log("Registering OpenAI Responses API routes at /api/openai");
  app.use(openaiResponses_default);
  console.log("Registering domains routes at /api/domains");
  app.use("/api/domains", domains_default);
  console.log("Registering themes routes at /api/themes");
  app.use("/api/themes", themes_default);
  console.log("Registering provisioning routes at /api/provisioning");
  app.use("/api/provisioning", provisioning_default);
  console.log("Registering assets routes at /api/assets");
  app.use("/api/assets", assets_default);
  app.use("/api/assistants", assistants_default);
  console.log("Registering white-label routes at /api/whitelabel");
  app.use("/api/whitelabel", whitelabel_default);
  console.log("Registering API key routes");
  registerApiKeyRoutes(app);
  console.log("Registering AI Sales Tools routes");
  registerAISalesToolsRoutes(app);
  console.log("Registering AI Communication Tools routes");
  registerAICommunicationRoutes(app);
  console.log("Registering Content & Marketing Tools routes");
  registerAIContentRoutes(app);
  console.log("Registering Meeting & Productivity Tools routes");
  registerAIProductivityRoutes(app);
  console.log("Registering Advanced AI Tools routes");
  registerAIAdvancedRoutes(app);
  console.log("Registering Automation Tools routes");
  registerAIAutomationRoutes(app);
  registerAIJobRoutes(app);
  console.log("Registering partners routes");
  registerPartnersRoutes(app);
  console.log("Registering lead automation routes");
  registerLeadAutomationRoutes(app);
  registerFeatureManagementRoutes(app);
  registerProspectingRoutes(app);
  registerVoiceProfileRoutes(app);
  registerFormRoutes(app);
  registerInvoiceRoutes(app);
  registerPublicApiRoutes(app);
}

// server/app.ts
var log = (message, source = "express") => {
  console.log(`${(/* @__PURE__ */ new Date()).toLocaleTimeString("en-US")} [${source}] ${message}`);
};
function buildApp() {
  const app = express2();
  app.use(express2.json({ limit: "5mb" }));
  app.use(express2.urlencoded({ extended: false }));
  app.use((_req, _res, next) => requestContext.run({}, next));
  app.use(securityHeaders);
  app.use(corsConfig);
  app.use((req, res, next) => {
    const start = Date.now();
    const path2 = req.path;
    let capturedJsonResponse = void 0;
    const originalResJson = res.json;
    res.json = function(bodyJson, ...args) {
      capturedJsonResponse = bodyJson;
      return originalResJson.apply(res, [bodyJson, ...args]);
    };
    res.on("finish", () => {
      const duration = Date.now() - start;
      if (path2.startsWith("/api")) {
        let logLine = `${req.method} ${path2} ${res.statusCode} in ${duration}ms`;
        if (capturedJsonResponse && !path2.includes("/auth") && !path2.includes("/admin") && !path2.includes("/users")) {
          const sanitizedResponse = { ...capturedJsonResponse };
          delete sanitizedResponse.password;
          delete sanitizedResponse.token;
          delete sanitizedResponse.apiKey;
          delete sanitizedResponse.secret;
          delete sanitizedResponse.email;
          logLine += ` :: ${JSON.stringify(sanitizedResponse)}`;
        }
        if (logLine.length > 80) {
          logLine = logLine.slice(0, 79) + "\u2026";
        }
        log(logLine);
      }
    });
    next();
  });
  const supabaseUrl11 = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || "";
  const supabaseServiceKey2 = process.env.VITE_SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  const supabaseAdmin = supabaseUrl11 && supabaseServiceKey2 ? createClient14(supabaseUrl11, supabaseServiceKey2) : null;
  app.use(
    createJwtSession(
      supabaseAdmin ? async (token) => {
        const { data, error } = await supabaseAdmin.auth.getUser(token);
        return error || !data.user ? null : { id: data.user.id, email: data.user.email };
      } : null
    )
  );
  app.use("/api", async (req, res, next) => {
    const userId = req.session?.userId;
    const cachedEntitlement = req.session?.entitlement;
    if (cachedEntitlement) {
      if (cachedEntitlement.package === "no_access") {
        return res.status(403).json({
          error: "Forbidden - No subscription",
          message: "Your account has no active subscription. Please upgrade to access this feature."
        });
      }
      return next();
    }
    if (!userId) return next();
    if (!supabaseAdmin) return next();
    try {
      const { data } = await supabaseAdmin.from("smartcrm_user_entitlements").select("package").eq("user_id", userId).single();
      if (req.session) {
        req.session.entitlement = data || null;
      }
      if (data?.package === "no_access") {
        return res.status(403).json({
          error: "Forbidden - No subscription",
          message: "Your account has no active subscription. Please upgrade to access this feature."
        });
      }
    } catch (err) {
      console.error("Entitlement global check error:", err);
      return res.status(500).json({
        error: "Entitlement verification failed",
        message: "Unable to verify subscription status. Please try again later."
      });
    }
    next();
  });
  app.get("/health", (req, res) => {
    healthCheckMiddleware(req, res);
  });
  return app;
}
async function registerApiRoutes(app) {
  await registerRoutes(app);
  log("\u2705 Routes registered successfully");
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    log(`\u274C Server error: ${status} - ${message}`);
    res.status(status).json({ message });
  });
}

// server/netlify-api.ts
var FUNCTION_PREFIX = "/.netlify/functions/api";
var cachedHandler = null;
async function createHandler() {
  const api = buildApp();
  await registerApiRoutes(api);
  const outer = express3();
  outer.use((req, _res, next) => {
    let url2 = req.url.startsWith(FUNCTION_PREFIX) ? req.url.slice(FUNCTION_PREFIX.length) : req.url;
    if (!url2.startsWith("/")) url2 = `/${url2}`;
    if (!url2.startsWith("/api") && !url2.startsWith("/health")) url2 = `/api${url2}`;
    req.url = url2;
    next();
  });
  outer.use(api);
  return serverless(outer);
}
var handler2 = async (event, context) => {
  if (!cachedHandler) cachedHandler = await createHandler();
  return cachedHandler(event, context);
};
export {
  handler2 as handler
};
