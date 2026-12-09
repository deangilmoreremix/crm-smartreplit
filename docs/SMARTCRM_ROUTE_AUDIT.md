# SmartCRM Route Audit

Extracted mechanically from `client/src/App.tsx` (113 `<Route>` entries). "Visual status" is only filled in for routes actually rendered in headless Chromium without credentials.

Rendered and screenshotted (desktop/tablet/mobile, before and after): `/`, `/features`, `/features/contacts`, `/features/pipeline`, `/signin`, `/signup`, `/upgrade`, `/demo-dashboard`, `/demo/contacts`, `/demo/pipeline`, `/demo/analytics`. All: 0 console errors, no horizontal overflow, before and after.

All other routes: **not rendered** (authentication required or not in the sample). Every route path is unchanged by this work.

Known issues: duplicate paths `/voice-profiles` (×3), `/text-messages` (×2), `/phone-system` (×2).

| Route | Access | Feature gate | Notes |
|---|---|---|---|
| `/` | Public | — |  |
| `/dashboard-embed` | Public | — |  |
| `/f/:formId` | Public | — |  |
| `/auth/login` | Public | — |  |
| `/auth/forgot-password` | Public | — |  |
| `/auth/reset-password` | Public | — |  |
| `/auth/recovery` | Public | — |  |
| `/auth/confirm` | Public | — |  |
| `/auth/callback` | Public | — |  |
| `/dev-bypass` | Public | — |  |
| `/signin` | Public | — |  |
| `/signup` | Public | — |  |
| `/voice-profiles` | Public | — |  |
| `/automations/:id` | Authenticated (ProtectedRoute) | lead_automation |  |
| `/upgrade` | Public | — |  |
| `/buy-credits` | Authenticated (ProtectedRoute) | buy_credits |  |
| `/demo-dashboard` | Public | — |  |
| `/demo-recorder` | Authenticated (ProtectedRoute) | — |  |
| `/demo/contacts` | Public | — |  |
| `/demo/pipeline` | Public | — |  |
| `/demo/communication` | Public | — |  |
| `/demo/calendar` | Public | — |  |
| `/demo/ai-goals` | Public | — |  |
| `/demo/ai-tools` | Public | — |  |
| `/demo/phone-system` | Public | — |  |
| `/demo/video-email` | Public | — |  |
| `/demo/invoicing` | Public | — |  |
| `/demo/content-library` | Public | — |  |
| `/demo/forms-surveys` | Public | — |  |
| `/demo/appointments` | Public | — |  |
| `/demo/analytics` | Public | — |  |
| `/system-overview` | Authenticated (ProtectedRoute) | FeatureKey.SYSTEM_MONITORING |  |
| `/dashboard` | Authenticated (ProtectedRoute) | FeatureKey.DASHBOARD |  |
| `/analytics` | Authenticated (ProtectedRoute) | FeatureKey.ANALYTICS |  |
| `/analytics/deals` | Authenticated (ProtectedRoute) | FeatureKey.DEAL_INTELLIGENCE_DASHBOARD |  |
| `/analytics/contacts` | Authenticated (ProtectedRoute) | FeatureKey.CONTACT_ANALYTICS_DASHBOARD |  |
| `/ai-integration` | Authenticated (ProtectedRoute) | — |  |
| `/white-label` | Authenticated (ProtectedRoute) | FeatureKey.WHITE_LABEL_CUSTOMIZATION |  |
| `/white-label-management` | Authenticated (ProtectedRoute) | FeatureKey.WHITE_LABEL_MANAGEMENT |  |
| `/package-builder` | Authenticated (ProtectedRoute) | FeatureKey.PACKAGE_BUILDER |  |
| `/revenue-sharing` | Authenticated (ProtectedRoute) | FeatureKey.REVENUE_SHARING |  |
| `/partner-dashboard` | Authenticated (ProtectedRoute) | FeatureKey.PARTNER_DASHBOARD |  |
| `/partner-onboarding` | Authenticated (ProtectedRoute) | FeatureKey.PARTNER_ONBOARDING |  |
| `/ai-goals` | Authenticated (ProtectedRoute) | FeatureKey.AI_GOALS |  |
| `/ai-tools` | Authenticated (ProtectedRoute) | FeatureKey.AI_TOOLS |  |
| `/gtm-prompt-hub` | Authenticated (ProtectedRoute) | FeatureKey.AI_TOOLS |  |
| `/assistants` | Authenticated (ProtectedRoute) | FeatureKey.AI_TOOLS |  |
| `/tasks` | Authenticated (ProtectedRoute) | FeatureKey.TASK_MANAGEMENT |  |
| `/calendar` | Public | — | redirect |
| `/appointments` | Authenticated (ProtectedRoute) | FeatureKey.APPOINTMENTS |  |
| `/appointments-dashboard` | Public | — | redirect |
| `/video-email` | Authenticated (ProtectedRoute) | FeatureKey.VIDEO_EMAIL |  |
| `/text-messages` | Authenticated (ProtectedRoute) | FeatureKey.TEXT_MESSAGES |  |
| `/phone-system` | Authenticated (ProtectedRoute) | FeatureKey.PHONE_SYSTEM |  |
| `/invoicing` | Authenticated (ProtectedRoute) | FeatureKey.INVOICING |  |
| `/lead-automation` | Authenticated (ProtectedRoute) | FeatureKey.LEAD_AUTOMATION |  |
| `/circle-prospecting` | Authenticated (ProtectedRoute) | FeatureKey.CIRCLE_PROSPECTING |  |
| `/forms` | Authenticated (ProtectedRoute) | FeatureKey.FORMS_SURVEYS |  |
| `/business-analysis` | Authenticated (ProtectedRoute) | FeatureKey.BUSINESS_ANALYZER |  |
| `/content-library` | Authenticated (ProtectedRoute) | FeatureKey.CONTENT_LIBRARY |  |
| `/voice-profiles` | Authenticated (ProtectedRoute) | FeatureKey.VOICE_PROFILES |  |
| `/communication` | Authenticated (ProtectedRoute) | FeatureKey.COMMUNICATION_HUB |  |
| `/analytics-remote` | Authenticated (ProtectedRoute) | — |  |
| `/appointments-basic` | Authenticated (ProtectedRoute) | FeatureKey.APPOINTMENTS |  |
| `/video-email-basic` | Authenticated (ProtectedRoute) | FeatureKey.VIDEO_EMAIL |  |
| `/text-messages` | Authenticated (ProtectedRoute) | FeatureKey.TEXT_MESSAGES |  |
| `/phone-system` | Authenticated (ProtectedRoute) | FeatureKey.PHONE_SYSTEM |  |
| `/voice-profiles` | Authenticated (ProtectedRoute) | FeatureKey.VOICE_PROFILES |  |
| `/communication-hub` | Authenticated (ProtectedRoute) | FeatureKey.COMMUNICATION_HUB |  |
| `/business-intel` | Authenticated (ProtectedRoute) | FeatureKey.BUSINESS_INTELLIGENCE |  |
| `/intel` | Authenticated (ProtectedRoute) | — |  |
| `/wl` | Authenticated (ProtectedRoute) | — |  |
| `/admin` | Authenticated (ProtectedRoute) | FeatureKey.ADMIN_PANEL |  |
| `(index)` | Public | — |  |
| `users` | Public | — |  |
| `analytics` | Public | — |  |
| `settings` | Public | — |  |
| `feature-management` | Public | — |  |
| `bulk-import` | Public | — |  |
| `/bulk-import` | Authenticated (ProtectedRoute) | FeatureKey.ADMIN_PANEL | redirect |
| `/feature-management` | Authenticated (ProtectedRoute) | FeatureKey.FEATURE_MANAGEMENT | redirect |
| `/settings/api-keys` | Authenticated (ProtectedRoute) | — |  |
| `/pipeline-intelligence` | Authenticated (ProtectedRoute) | FeatureKey.PIPELINE_INTELLIGENCE |  |
| `/deal-risk-monitor` | Authenticated (ProtectedRoute) | FeatureKey.DEAL_RISK_MONITOR |  |
| `/smart-conversion-insights` | Authenticated (ProtectedRoute) | FeatureKey.SMART_CONVERSION_INSIGHTS |  |
| `/pipeline-health-dashboard` | Authenticated (ProtectedRoute) | FeatureKey.PIPELINE_HEALTH_DASHBOARD |  |
| `/sales-cycle-analytics` | Authenticated (ProtectedRoute) | FeatureKey.SALES_CYCLE_ANALYTICS |  |
| `/win-rate-intelligence` | Authenticated (ProtectedRoute) | FeatureKey.WIN_RATE_INTELLIGENCE |  |
| `/ai-sales-forecast` | Authenticated (ProtectedRoute) | FeatureKey.AI_SALES_FORECAST |  |
| `/live-deal-analysis` | Authenticated (ProtectedRoute) | FeatureKey.LIVE_DEAL_ANALYSIS |  |
| `/competitor-insights` | Authenticated (ProtectedRoute) | FeatureKey.COMPETITOR_INSIGHTS |  |
| `/revenue-intelligence` | Authenticated (ProtectedRoute) | FeatureKey.REVENUE_INTELLIGENCE |  |
| `/contacts` | Authenticated (ProtectedRoute) | FeatureKey.CONTACTS |  |
| `/contacts/duplicates` | Authenticated (ProtectedRoute) | FeatureKey.CONTACTS |  |
| `/contacts/relationships` | Authenticated (ProtectedRoute) | FeatureKey.CONTACTS |  |
| `/pipeline` | Authenticated (ProtectedRoute) | FeatureKey.PIPELINE |  |
| `/features` | Public | — |  |
| `/features/ai-tools` | Public | — |  |
| `/features/contacts` | Public | — |  |
| `/features/communication` | Public | — |  |
| `/features/analytics` | Public | — |  |
| `/features/white-label` | Public | — |  |
| `/features/pipeline` | Public | — |  |
| `/features/ai-assistant` | Public | — |  |
| `/features/vision-analyzer` | Public | — |  |
| `/features/image-generator` | Public | — |  |
| `/features/function-assistant` | Public | — |  |
| `/features/speech-to-text` | Public | — |  |
| `/funnelcraft-ai` | Authenticated (ProtectedRoute) | FeatureKey.FUNNELCRAFT_AI |  |
| `/smartcrm-closer` | Authenticated (ProtectedRoute) | FeatureKey.SMARTCRM_CLOSER |  |
| `/content-ai` | Authenticated (ProtectedRoute) | FeatureKey.CONTENT_AI |  |
| `/openclaw` | Authenticated (ProtectedRoute) | FeatureKey.OPENCLAW |  |
| `*` | Public | — | redirect |