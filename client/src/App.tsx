// src/App.tsx

import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { DragDropContext, DropResult } from '@hello-pangea/dnd';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import { ThemeProvider } from './contexts/ThemeContext';
import { TenantProvider } from './contexts/TenantProvider';
import { WhitelabelProvider, useWhitelabel } from './contexts/WhitelabelContext';
import { CompanyProvider } from './contexts/CompanyContext';
import { AIToolsProvider } from './components/AIToolsProvider';
import { ModalsProvider } from './components/ModalsProvider';
import { EnhancedHelpProvider } from './contexts/EnhancedHelpContext';
import { VideoCallProvider } from './contexts/VideoCallContext';
import { NavigationProvider } from './contexts/NavigationContext';
import { DashboardLayoutProvider } from './contexts/DashboardLayoutContext';
import { AIProvider } from './contexts/AIContext';
import { AIConfigurationProvider } from './contexts/AIConfigurationContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { useNotificationsHelpers } from './hooks/useNotifications';
import { EntitlementProvider } from './contexts/EntitlementContext';
import { RoleProvider } from './components/RoleBasedAccess';
import { FeatureKey } from './types/entitlements';
import { NavbarPositionProvider, useNavbarPosition } from './contexts/NavbarPositionContext';
import { DemoDataProvider } from './contexts/DemoDataContext';
import { useSharedModuleState } from './utils/moduleFederationOrchestrator';
import { FederationProvider, useWhitelabelFederation, useFederation } from './shared/federation';
import Navbar from './components/Navbar';
import { EdgeZones } from './components/EdgeZones';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import RemoteAppRefreshManager from './components/RemoteAppRefreshManager';
import { universalDataSync } from './services/universalDataSync';
import { Toaster } from './components/ui/toaster';
import ProtectedRoute from './components/ProtectedRoute';
import { RedirectWithParams } from './utils/RedirectWithParams';
import { recordRoutes } from './routes/recordRoutes';
import { dataModelRoutes } from './routes/dataModelRoutes';
import { automationRoutes } from './routes/automationRoutes';
import { useAIApiKeys } from './hooks/useAIApiKeys';
import AIApiKeySettings from './components/aiIntegration/AIApiKeySettings';
import { useCommandMenu, CommandMenu } from './components/CommandMenu';
import NotificationCenter from './components/NotificationCenter';
import { ShortcutProvider } from './contexts/ShortcutContext';
import GlobalShortcuts from './components/GlobalShortcuts';

// Eager pages
import Dashboard from './pages/Dashboard';
import SystemOverview from './pages/SystemOverview';
import AutomationConfig from './pages/AutomationConfig';

// Lazy pages
const TasksNew = lazy(() => import('./pages/TasksNew'));
const SettingsHub = lazy(() => import('./pages/SettingsHub'));
const Help = lazy(() => import('./pages/Help'));
const UserProfilePage = lazy(() => import('./pages/UserProfilePage'));
const Workflows = lazy(() => import('./pages/Workflows'));
const Communication = lazy(() => import('./pages/Communication'));
const ContactsWorking = lazy(() => import('./pages/ContactsWorking'));
const DuplicateContacts = lazy(() => import('./components/contacts/DuplicateContacts'));
const ContactRelationships = lazy(() => import('./components/contacts/ContactRelationships'));
const PipelinePage = lazy(() => import('./pages/PipelinePage'));
const AITools = lazy(() => import('./pages/AITools'));
const Analytics = lazy(() => import('./pages/AnalyticsDashboard'));
const AIIntegration = lazy(() => import('./pages/AIIntegration'));
const TextMessages = lazy(() => import('./pages/TextMessages'));

// Authentication
const Login = lazy(() => import('./pages/Auth/Login'));
const SignInPage = lazy(() => import('./pages/SignInPage'));
const PublicForm = lazy(() => import('./pages/PublicForm'));
const SignUpPage = lazy(() => import('./pages/SignUpPage'));
const ForgotPassword = lazy(() => import('./pages/Auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/Auth/ResetPassword'));
const AuthConfirm = lazy(() => import('./pages/Auth/AuthConfirm'));
const DevBypassPage = lazy(() => import('./pages/DevBypassPage'));

// Comprehensive implementations
const VoiceProfiles = lazy(() => import('./pages/VoiceProfiles'));
const Appointments = lazy(() => import('./pages/Appointments'));
const CommunicationHub = lazy(() => import('./pages/CommunicationHub'));
const DemoRecorder = lazy(() => import('./pages/DemoRecorder'));
const PhoneSystem = lazy(() => import('./pages/PhoneSystem'));

// Sales pages
import WinRateIntelligence from './pages/WinRateIntelligence';
import AISalesForecast from './pages/AISalesForecast';

// BI Analytics pages
const DealIntelligenceDashboard = lazy(
  () => import('./components/analytics/DealIntelligenceDashboard')
);
const ContactAnalyticsDashboard = lazy(
  () => import('./components/analytics/ContactAnalyticsDashboard')
);
import LiveDealAnalysis from './pages/LiveDealAnalysis';
import CompetitorInsights from './pages/CompetitorInsights';
import RevenueIntelligence from './pages/RevenueIntelligence';
import PipelineIntelligence from './pages/PipelineIntelligence';
import DealRiskMonitor from './pages/DealRiskMonitor';
import SmartConversionInsights from './pages/SmartConversionInsights';
import PipelineHealthDashboard from './pages/PipelineHealthDashboard';
import SalesCycleAnalytics from './pages/SalesCycleAnalytics';

// Communication pages - imported for future use
// These imports are kept for potential future routes

// Remote embed pages
const BusinessIntelPage = lazy(() => import('./pages/BusinessIntelPage'));
const IntelPage = lazy(() => import('./pages/IntelPage'));

// White-label management components
const WhiteLabelManagementDashboard = lazy(() => import('./pages/WhiteLabelManagementDashboard'));
const WhiteLabelPackageBuilder = lazy(() => import('./pages/WhiteLabelPackageBuilder'));
const RevenueSharingPage = lazy(() => import('./pages/RevenueSharingPage'));
const PartnerDashboard = lazy(() => import('./pages/PartnerDashboard'));
const PartnerOnboardingPage = lazy(() => import('./pages/PartnerOnboardingPage'));

// Communication Apps
const VideoEmailDashboard = lazy(() => import('./pages/VideoEmailDashboard'));
const TextMessagingDashboard = lazy(() => import('./pages/TextMessagingDashboard'));
const PhoneSystemDashboard = lazy(() => import('./pages/PhoneSystemDashboard'));
const VoiceProfilesDashboard = lazy(() => import('./pages/VoiceProfilesDashboard'));

// Business Tool Dashboards
const InvoicingDashboard = lazy(() => import('./pages/InvoicingDashboard'));
const LeadAutomationDashboard = lazy(() => import('./pages/LeadAutomationDashboard'));
const CircleProspectingDashboard = lazy(() => import('./pages/CircleProspectingDashboard'));
const FormsSurveysDashboard = lazy(() => import('./pages/FormsSurveysDashboard'));
const BusinessAnalyzerDashboard = lazy(() => import('./pages/BusinessAnalyzerDashboard'));
const ContentLibraryDashboard = lazy(() => import('./pages/ContentLibraryDashboard'));

// Connected Apps Remote Pages
const FunnelCraftPage = lazy(() => import('./pages/FunnelCraftPage'));
const SmartCRMPage = lazy(() => import('./pages/SmartCRMPage'));
const ContentAIPage = lazy(() => import('./pages/ContentAIPage'));
const AnalyticsRemotePage = lazy(() => import('./pages/AnalyticsRemotePage'));
const GTMPromptHub = lazy(() => import('./pages/GTMPromptHub'));

// OpenClaw AI CRM Integration
const OpenClawPage = lazy(() => import('./pages/OpenClawPage'));

// User Account Management - reserved for future routes

// Demo Pages for Sales
const ContactsDemo = lazy(() => import('./pages/demos/ContactsDemo'));
const PipelineDemo = lazy(() => import('./pages/demos/PipelineDemo'));
const CommunicationDemo = lazy(() => import('./pages/demos/CommunicationDemo'));
const CalendarDemo = lazy(() => import('./pages/demos/CalendarDemo'));
const AIGoalsDemo = lazy(() => import('./pages/demos/AIGoalsDemo'));
const AIToolsDemo = lazy(() => import('./pages/demos/AIToolsDemo'));
const PhoneSystemDemo = lazy(() => import('./pages/demos/PhoneSystemDemo'));
const VideoEmailDemo = lazy(() => import('./pages/demos/VideoEmailDemo'));
const InvoicingDemo = lazy(() => import('./pages/demos/InvoicingDemo'));
const ContentLibraryDemo = lazy(() => import('./pages/demos/ContentLibraryDemo'));
const FormsSurveysDemo = lazy(() => import('./pages/demos/FormsSurveysDemo'));
const AppointmentsDemo = lazy(() => import('./pages/demos/AppointmentsDemo'));
const AnalyticsDemo = lazy(() => import('./pages/demos/AnalyticsDemo'));

// Import AssistantsDashboard component
const AssistantsDashboard = lazy(() => import('./pages/AssistantsDashboard'));

// Authentication imports
import UserManagement from './pages/UserManagement';
import DemoDashboard from './pages/DemoDashboard';
const AIGoalsWithRemote = lazy(() => import('./pages/AIGoalsWithRemote'));

// Bulk import page
const BulkImportPage = lazy(() => import('./pages/BulkImportPage'));
// Admin Dashboard page
import AdminDashboard from './pages/AdminDashboard';
import AdminLayout from './components/AdminLayout';
const AdminAnalytics = lazy(() => import('./pages/AdminAnalytics'));
const AdminSettings = lazy(() => import('./pages/AdminSettings'));

// Feature Management page
import FeatureManagement from './pages/FeatureManagement';

// Upgrade page for paywall
import UpgradePage from './pages/UpgradePage';

// Credit purchase page
const CreditPurchasePage = lazy(() => import('./pages/CreditPurchasePage'));

// User API Key Settings page
const UserApiSettings = lazy(() => import('./pages/Settings'));

// Feature pages
import AiAssistantFeaturePage from './pages/landing/FeaturePage/AiAssistantFeaturePage';
import AiToolsFeaturePage from './pages/landing/FeaturePage/AiToolsFeaturePage';
import ContactsFeaturePage from './pages/landing/FeaturePage/ContactsFeaturePage';
import FunctionAssistantFeaturePage from './pages/landing/FeaturePage/FunctionAssistantFeaturePage';
import ImageGeneratorFeaturePage from './pages/landing/FeaturePage/ImageGeneratorFeaturePage';
import PipelineFeaturePage from './pages/landing/FeaturePage/PipelineFeaturePage';
import SemanticSearchFeaturePage from './pages/landing/FeaturePage/SemanticSearchFeaturePage';
import VisionAnalyzerFeaturePage from './pages/landing/FeaturePage/VisionAnalyzerFeaturePage';
import FeaturesIndexPage from './pages/landing/FeaturePage/FeaturesIndexPage';
import VideoFeaturePage from './pages/landing/FeaturePage/VideoFeaturePage';
import VideoPlayerModal from './components/video/VideoPlayerModal';
import { useWelcomeVideo } from './hooks/useWelcomeVideo';

// Additional whitelabel imports
import LinkRedirect from './components/shared/LinkRedirect';
const WhiteLabelCustomization = lazy(() => import('./pages/WhiteLabelCustomization'));
const WhiteLabelDomains = lazy(() => import('./pages/WhiteLabelDomains'));

// Landing page import
import LandingPage from './pages/LandingPage';

// Dashboard embed import
import DashboardEmbed from './pages/DashboardEmbed';

import './styles/design-system.css';
// ElevenLabs widgets removed to prevent performance issues
// import VoiceAgentWidget from './components/VoiceAgentWidget';
// import ElevenLabsIframeWidget from './components/ElevenLabsIframeWidget';

// Reusable placeholder
const PlaceholderPage = ({ title, description }: { title: string; description?: string }) => (
  <div className="min-h-screen bg-gray-50 p-8">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">{description || 'This page is coming soon...'}</p>
      </div>
    </div>
  </div>
);

// Loading screen component
const AuthLoadingScreen = () => {
  // Use whitelabel config for loading screen
  const { config } = useWhitelabel();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Loading {config.companyName || 'Smart CRM'}
        </h2>
        <p className="text-gray-600">Please wait while we initialize your session...</p>
      </div>
    </div>
  );
};

// Removed conflicting useDarkMode - now using unified ThemeContext

function App() {
  // Initialize universal data sync
  useEffect(() => {
    // Starting Universal Data Sync System
    universalDataSync.initialize();

    return () => {
      universalDataSync.destroy();
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <NotificationProvider>
          <EntitlementProvider>
            <ThemeProvider>
              <DemoDataProvider>
                <TenantProvider>
                  <WhitelabelProvider>
                    <FederationProvider>
                      <CompanyProvider>
                        <AIToolsProvider>
                          <ModalsProvider>
                            <EnhancedHelpProvider>
                              <VideoCallProvider>
                                <NavigationProvider>
                                  <DashboardLayoutProvider>
                                    <AIConfigurationProvider>
                                      <AIProvider>
                                        <RoleProvider>
                                          <NavbarPositionProvider>
                                            <AppContent />
                                          </NavbarPositionProvider>
                                        </RoleProvider>
                                      </AIProvider>
                                    </AIConfigurationProvider>
                                  </DashboardLayoutProvider>
                                </NavigationProvider>
                              </VideoCallProvider>
                            </EnhancedHelpProvider>
                          </ModalsProvider>
                        </AIToolsProvider>
                      </CompanyProvider>
                    </FederationProvider>
                  </WhitelabelProvider>
                </TenantProvider>
              </DemoDataProvider>
            </ThemeProvider>
          </EntitlementProvider>
        </NotificationProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

// Component to sync auth state with module federation remotes
const AuthStateSync = () => {
  const { user, session, isAuthenticated } = useAuth();
  const { updateSharedData } = useSharedModuleState();
  const { updateSharedState, broadcastToRemotes } = useFederation();

  useEffect(() => {
    // Sync to legacy shared module state (for iframe-based remotes)
    updateSharedData('user', user);
    updateSharedData('session', session);
    updateSharedData('isAuthenticated', isAuthenticated);

    // Sync to federation shared state
    updateSharedState({ user, session, isAuthenticated });

    // Broadcast auth to all registered remote iframes
    broadcastToRemotes('AUTH_STATE_CHANGED', {
      user,
      session,
      isAuthenticated,
    });
  }, [user, session, isAuthenticated, updateSharedData, updateSharedState, broadcastToRemotes]);

  return null;
};

// Component to sync whitelabel config with federation
const WhitelabelFederationSync = () => {
  const { config } = useWhitelabel();
  const { syncWhitelabelConfig } = useWhitelabelFederation();

  useEffect(() => {
    syncWhitelabelConfig(config);
  }, [config, syncWhitelabelConfig]);

  return null;
};

// AppContent component with all the routing logic
function AppContent() {
  const { loading, isAuthenticated } = useAuth();
  const { setPosition } = useNavbarPosition();
  const navigate = useNavigate();

  // OpenClaw setup trigger state - uses unified AIApiKeySettings with OpenClaw pre-selected
  const [showOpenClawSetup, setShowOpenClawSetup] = React.useState(false);
  const { apiConfig } = useAIApiKeys();
  const hasOpenClawKey = Boolean(apiConfig?.openclaw?.apiKey?.trim());
  const welcomeVideoActive = useWelcomeVideo(loading);
  const { CommandMenuComponent } = useCommandMenu();

  // Check for OpenClaw setup on app load - only for authenticated users
  // Uses the unified key system (Option A integration)
  React.useEffect(() => {
    if (isAuthenticated && !loading && !hasOpenClawKey && !welcomeVideoActive) {
      // Only show once per user (prevents nagging on every login)
      const hasSeenSetup = localStorage.getItem('openclaw-setup-seen');
      if (hasSeenSetup) return;

      // Delay showing modal to avoid interrupting initial app load
      const timer = setTimeout(() => {
        setShowOpenClawSetup(true);
        localStorage.setItem('openclaw-setup-seen', 'true');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, loading, hasOpenClawKey, welcomeVideoActive]);

  // Listen for OpenClaw setup requests from dashboard banner (only when logged in)
  // This opens the unified AIApiKeySettings with OpenClaw pre-selected
  React.useEffect(() => {
    if (!isAuthenticated) return;

    const handleOpenClawSetup = () => {
      setShowOpenClawSetup(true);
    };

    window.addEventListener('openclaw-setup-requested', handleOpenClawSetup);
    return () => window.removeEventListener('openclaw-setup-requested', handleOpenClawSetup);
  }, [isAuthenticated, hasOpenClawKey]);

  // Demo: Show a welcome notification once per session
  const { success: notifySuccess } = useNotificationsHelpers();
  React.useEffect(() => {
    if (!isAuthenticated || loading) return;
    const seen = sessionStorage.getItem('welcome-notification-seen');
    if (!seen) {
      const timer = setTimeout(() => {
        notifySuccess('Welcome back!', 'Your CRM dashboard is ready.', 6000);
        sessionStorage.setItem('welcome-notification-seen', 'true');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, loading, notifySuccess]);

  // Handle messages from MF apps (iframes)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from our own origin for security
      if (event.origin !== window.location.origin) return;

      if (event.data?.type === 'NAVIGATE_TO_SETTINGS' && event.data?.section === 'ai-providers') {
        navigate('/settings');
        // Could also scroll to the AI provider section or highlight it
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [navigate]);

  // Handle navbar drag end
  const handleNavbarDragEnd = (result: DropResult) => {
    const { destination } = result;

    if (!destination) return;

    // If dropped on an edge zone, snap to that position
    if (destination.droppableId.includes('-edge')) {
      const position = destination.droppableId.split('-')[0] as 'top' | 'left' | 'right' | 'bottom';
      setPosition(position);
    }
  };

  if (loading) {
    return <AuthLoadingScreen />;
  }

  return (
    <ShortcutProvider>
      <GlobalShortcuts>
        <DragDropContext onDragEnd={handleNavbarDragEnd}>
          <a href="#main-content" className="skip-nav">
            Skip to main content
          </a>
          <VideoPlayerModal />
          <div className="min-h-screen" role="banner">
            <AuthStateSync />
            <WhitelabelFederationSync />
            <EdgeZones />
            <LinkRedirect />
            <RemoteAppRefreshManager />
            <Suspense fallback={<LoadingSpinner message="Loading page..." size="lg" />}>
              <main id="main-content" role="main">
                <Routes>
                  {/* Landing page as root - no navbar */}
                  <Route path="/" element={<LandingPage />} />

                  {/* Dashboard embed - no navbar */}
                  <Route path="/dashboard-embed" element={<DashboardEmbed />} />

                  {/* Public form: anyone with the link can answer a published form */}
                  <Route path="/f/:formId" element={<PublicForm />} />

                  {/* Auth pages */}
                  <Route path="/auth/login" element={<Login />} />
                  <Route path="/auth/forgot-password" element={<ForgotPassword />} />
                  <Route path="/auth/reset-password" element={<ResetPassword />} />
                  <Route path="/auth/recovery" element={<ForgotPassword />} />
                  <Route path="/auth/confirm" element={<AuthConfirm />} />
                  <Route path="/auth/callback" element={<AuthConfirm />} />
                  <Route path="/dev-bypass" element={<DevBypassPage />} />
                  <Route path="/signin" element={<SignInPage />} />
                  <Route path="/signup" element={<SignUpPage />} />
                  <Route path="/voice-profiles" element={<VoiceProfiles />} />

                  {/* Automation Configuration */}
                  <Route
                    path="/automations/:id"
                    element={
                      <ProtectedRoute featureKey="lead_automation">
                        <Navbar />
                        <AutomationConfig />
                      </ProtectedRoute>
                    }
                  />

                  {/* Upgrade/Paywall Page */}
                  <Route path="/upgrade" element={<UpgradePage />} />

                  {/* Credit Purchase Page */}
                  <Route
                    path="/buy-credits"
                    element={
                      <ProtectedRoute featureKey="buy_credits">
                        <Navbar />
                        <CreditPurchasePage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Demo Dashboard - Public access for sales page embedding */}
                  <Route path="/demo-dashboard" element={<DemoDashboard />} />

                  {/* Demo Recorder - Record and generate GIFs/videos */}
                  <Route
                    path="/demo-recorder"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <DemoRecorder />
                      </ProtectedRoute>
                    }
                  />

                  {/* Public Demo Pages - No authentication required */}
                  <Route path="/demo/contacts" element={<ContactsDemo />} />
                  <Route path="/demo/pipeline" element={<PipelineDemo />} />
                  <Route path="/demo/communication" element={<CommunicationDemo />} />
                  <Route path="/demo/calendar" element={<CalendarDemo />} />
                  <Route path="/demo/ai-goals" element={<AIGoalsDemo />} />
                  <Route path="/demo/ai-tools" element={<AIToolsDemo />} />
                  <Route path="/demo/phone-system" element={<PhoneSystemDemo />} />
                  <Route path="/demo/video-email" element={<VideoEmailDemo />} />
                  <Route path="/demo/invoicing" element={<InvoicingDemo />} />
                  <Route path="/demo/content-library" element={<ContentLibraryDemo />} />
                  <Route path="/demo/forms-surveys" element={<FormsSurveysDemo />} />
                  <Route path="/demo/appointments" element={<AppointmentsDemo />} />
                  <Route path="/demo/analytics" element={<AnalyticsDemo />} />

                  {/* Core pages */}
                  <Route
                    path="/system-overview"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.SYSTEM_MONITORING}>
                        <Navbar />
                        <SystemOverview />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.DASHBOARD}>
                        <Navbar />
                        <Dashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/analytics"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.ANALYTICS}>
                        <Navbar />
                        <Analytics />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/analytics/deals"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.DEAL_INTELLIGENCE_DASHBOARD}>
                        <Navbar />
                        <DealIntelligenceDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/analytics/contacts"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.CONTACT_ANALYTICS_DASHBOARD}>
                        <Navbar />
                        <ContactAnalyticsDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/ai-integration"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <AIIntegration />
                      </ProtectedRoute>
                    }
                  />

                  {/* White Label Customization */}
                  <Route
                    path="/white-label"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.WHITE_LABEL_CUSTOMIZATION}>
                        <Navbar />
                        <WhiteLabelCustomization />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/white-label/domains"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.WHITE_LABEL_CUSTOMIZATION}>
                        <Navbar />
                        <WhiteLabelDomains />
                      </ProtectedRoute>
                    }
                  />

                  {/* White Label Management Routes */}
                  <Route
                    path="/white-label-management"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.WHITE_LABEL_MANAGEMENT}>
                        <Navbar />
                        <WhiteLabelManagementDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/package-builder"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.PACKAGE_BUILDER}>
                        <Navbar />
                        <WhiteLabelPackageBuilder />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/revenue-sharing"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.REVENUE_SHARING}>
                        <Navbar />
                        <RevenueSharingPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/partner-dashboard"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.PARTNER_DASHBOARD}>
                        <Navbar />
                        <PartnerDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/partner-onboarding"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.PARTNER_ONBOARDING}>
                        <Navbar />
                        <PartnerOnboardingPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* AI Goals - Requires Sales Maximizer or higher */}
                  <Route
                    path="/ai-goals"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.AI_GOALS}>
                        <Navbar />
                        <AIGoalsWithRemote />
                      </ProtectedRoute>
                    }
                  />

                  {/* AI Tools - Requires AI Boost Unlimited */}
                  <Route
                    path="/ai-tools"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.AI_TOOLS}>
                        <Navbar />
                        <AITools />
                      </ProtectedRoute>
                    }
                  />

                  {/* GTM Prompt Library Analytics */}
                  <Route
                    path="/gtm-prompt-hub"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.AI_TOOLS}>
                        <Navbar />
                        <GTMPromptHub />
                      </ProtectedRoute>
                    }
                  />

                  {/* AI Assistants */}
                  <Route
                    path="/assistants"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.AI_TOOLS}>
                        <Navbar />
                        <AssistantsDashboard />
                      </ProtectedRoute>
                    }
                  />

                  {/* Tasks */}
                  <Route
                    path="/tasks"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.TASK_MANAGEMENT}>
                        <Navbar />
                        <TasksNew />
                      </ProtectedRoute>
                    }
                  />

                  <Route path="/tasks/new" element={<RedirectWithParams to="/tasks?new=1" />} />
                  <Route path="/tasks/:id" element={<RedirectWithParams to="/tasks?id=:id" />} />

                  {/* Workflows */}
                  <Route
                    path="/workflows"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <Workflows />
                      </ProtectedRoute>
                    }
                  />

                  {/* Calendar - gated by FeatureKey.CALENDAR (the Navbar Calendar tab), renders the Appointments page */}
                  <Route
                    path="/calendar"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.CALENDAR}>
                        <Navbar />
                        <Appointments />
                      </ProtectedRoute>
                    }
                  />

                  {/* Communication Apps */}
                  <Route
                    path="/appointments"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.APPOINTMENTS}>
                        <Navbar />
                        <Appointments />
                      </ProtectedRoute>
                    }
                  />
                  {/* Deep links consumed by the Appointments page (?new=1 / ?id=) */}
                  <Route
                    path="/appointments/new"
                    element={<RedirectWithParams to="/appointments?new=1" />}
                  />
                  <Route
                    path="/appointments/:id"
                    element={<RedirectWithParams to="/appointments?id=:id" />}
                  />
                  {/* Appointments Dashboard - deprecated, redirect to appointments */}
                  <Route
                    path="/appointments-dashboard"
                    element={<Navigate to="/appointments" replace />}
                  />
                  <Route
                    path="/video-email"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.VIDEO_EMAIL}>
                        <Navbar />
                        <VideoEmailDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/text-messages"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.TEXT_MESSAGES}>
                        <Navbar />
                        <TextMessagingDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/phone-system"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.PHONE_SYSTEM}>
                        <Navbar />
                        <PhoneSystemDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/invoicing"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.INVOICING}>
                        <Navbar />
                        <InvoicingDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/lead-automation"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.LEAD_AUTOMATION}>
                        <Navbar />
                        <LeadAutomationDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/circle-prospecting"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.CIRCLE_PROSPECTING}>
                        <Navbar />
                        <CircleProspectingDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/forms"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.FORMS_SURVEYS}>
                        <Navbar />
                        <FormsSurveysDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/business-analysis"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.BUSINESS_ANALYZER}>
                        <Navbar />
                        <BusinessAnalyzerDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/content-library"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.CONTENT_LIBRARY}>
                        <Navbar />
                        <ContentLibraryDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/voice-profiles"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.VOICE_PROFILES}>
                        <Navbar />
                        <VoiceProfilesDashboard />
                      </ProtectedRoute>
                    }
                  />

                  {/* Communication */}
                  <Route
                    path="/communication"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.COMMUNICATION_HUB}>
                        <Navbar />
                        <Communication />
                      </ProtectedRoute>
                    }
                  />

                  {/* Analytics Remote Routes */}
                  <Route
                    path="/analytics-remote"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <AnalyticsRemotePage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Communication and CRM Tools */}
                  <Route
                    path="/appointments-basic"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.APPOINTMENTS}>
                        <Navbar />
                        <Appointments />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/video-email-basic"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.VIDEO_EMAIL}>
                        <Navbar />
                        <PlaceholderPage
                          title="Video Email"
                          description="Video email functionality coming soon..."
                        />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/text-messages"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.TEXT_MESSAGES}>
                        <Navbar />
                        <TextMessages />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/phone-system"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.PHONE_SYSTEM}>
                        <Navbar />
                        <PhoneSystem />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/voice-profiles"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.VOICE_PROFILES}>
                        <Navbar />
                        <VoiceProfiles />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/communication-hub"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.COMMUNICATION_HUB}>
                        <Navbar />
                        <CommunicationHub />
                      </ProtectedRoute>
                    }
                  />

                  {/* Business Intelligence and Remote Apps */}
                  <Route
                    path="/business-intel"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.BUSINESS_INTELLIGENCE}>
                        <Navbar />
                        <BusinessIntelPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/intel"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <IntelPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/wl"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <WhiteLabelManagementDashboard />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin Routes - Nested */}
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.ADMIN_PANEL}>
                        <AdminLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<AdminDashboard />} />
                    <Route path="users" element={<UserManagement />} />
                    <Route path="analytics" element={<AdminAnalytics />} />
                    <Route path="settings" element={<AdminSettings />} />
                    <Route path="feature-management" element={<FeatureManagement />} />
                    <Route path="bulk-import" element={<BulkImportPage />} />
                  </Route>

                  {/* Bulk Import Route - Protected alias for backwards compatibility */}
                  <Route
                    path="/bulk-import"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.ADMIN_PANEL}>
                        <Navigate to="/admin/bulk-import" replace />
                      </ProtectedRoute>
                    }
                  />

                  {/* Feature Management Route - Protected alias for backwards compatibility */}
                  <Route
                    path="/feature-management"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.FEATURE_MANAGEMENT}>
                        <Navigate to="/admin/feature-management" replace />
                      </ProtectedRoute>
                    }
                  />

                  {/* User API Key Settings */}
                  <Route
                    path="/settings/api-keys"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <UserApiSettings />
                      </ProtectedRoute>
                    }
                  />

                  {/* Sales Intelligence Routes */}
                  <Route
                    path="/pipeline-intelligence"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.PIPELINE_INTELLIGENCE}>
                        <Navbar />
                        <PipelineIntelligence />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/deal-risk-monitor"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.DEAL_RISK_MONITOR}>
                        <Navbar />
                        <DealRiskMonitor />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/smart-conversion-insights"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.SMART_CONVERSION_INSIGHTS}>
                        <Navbar />
                        <SmartConversionInsights />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/pipeline-health-dashboard"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.PIPELINE_HEALTH_DASHBOARD}>
                        <Navbar />
                        <PipelineHealthDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/sales-cycle-analytics"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.SALES_CYCLE_ANALYTICS}>
                        <Navbar />
                        <SalesCycleAnalytics />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/win-rate-intelligence"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.WIN_RATE_INTELLIGENCE}>
                        <Navbar />
                        <WinRateIntelligence />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/ai-sales-forecast"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.AI_SALES_FORECAST}>
                        <Navbar />
                        <AISalesForecast />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/live-deal-analysis"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.LIVE_DEAL_ANALYSIS}>
                        <Navbar />
                        <LiveDealAnalysis />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/competitor-insights"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.COMPETITOR_INSIGHTS}>
                        <Navbar />
                        <CompetitorInsights />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/revenue-intelligence"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.REVENUE_INTELLIGENCE}>
                        <Navbar />
                        <RevenueIntelligence />
                      </ProtectedRoute>
                    }
                  />

                  {/* Contacts and Pipeline Routes */}
                  <Route
                    path="/contacts"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.CONTACTS}>
                        <Navbar />
                        <ContactsWorking />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/contacts/new"
                    element={<RedirectWithParams to="/contacts?new=1" />}
                  />
                  <Route
                    path="/interactions/:id"
                    element={<RedirectWithParams to="/contacts/:id" />}
                  />
                  <Route
                    path="/contacts/duplicates"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.CONTACTS}>
                        <Navbar />
                        <DuplicateContacts />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/contacts/relationships"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.CONTACTS}>
                        <Navbar />
                        <ContactRelationships />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/pipeline"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.PIPELINE}>
                        <Navbar />
                        <PipelinePage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Legacy / link-target aliases */}
                  <Route path="/deals" element={<RedirectWithParams to="/pipeline" />} />
                  <Route
                    path="/analytics-dashboard"
                    element={<RedirectWithParams to="/analytics" />}
                  />

                  {/* Settings hub, help and profile */}
                  <Route
                    path="/settings"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <SettingsHub />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/help"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <Help />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <Navbar />
                        <UserProfilePage />
                      </ProtectedRoute>
                    }
                  />
                  {/* Agency remote app (same page and feature gate as AI Goals) */}
                  <Route
                    path="/agency"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.AI_GOALS}>
                        <Navbar />
                        <AIGoalsWithRemote />
                      </ProtectedRoute>
                    }
                  />

                  {/* Feature showcase routes */}
                  <Route path="/features" element={<FeaturesIndexPage />} />
                  <Route
                    path="/features/communication"
                    element={
                      <VideoFeaturePage
                        videoId="communication"
                        title="Every Conversation in One Place"
                        intro="Email, calls, messages and video meetings live in one hub, so nothing about a customer gets lost."
                        points={[
                          'Send and track email without leaving the CRM',
                          'Log calls and messages against the right contact automatically',
                          'Run video meetings and keep the history with the deal',
                        ]}
                        extraVideoIds={['S05', 'S25', 'S11', 'S08']}
                      />
                    }
                  />
                  <Route
                    path="/features/analytics"
                    element={
                      <VideoFeaturePage
                        videoId="analytics"
                        title="Analytics and Goals"
                        intro="See revenue, contacts and conversion in one dashboard and track progress against your goals."
                        points={[
                          'Live dashboards for revenue, pipeline and activity',
                          'Set goals and see how close the team is',
                          'Spot what is working and where deals stall',
                        ]}
                        extraVideoIds={['S09', 'S37', 'S38', 'S42']}
                      />
                    }
                  />
                  <Route
                    path="/features/white-label"
                    element={
                      <VideoFeaturePage
                        videoId="white-label"
                        title="White Label SmartCRM"
                        intro="Brand SmartCRM as your own platform and resell it to your clients as an agency."
                        points={[
                          'Your logo, colors and domain across the whole app',
                          'Manage client accounts from one agency view',
                          'Build a recurring revenue stream on top of SmartCRM',
                        ]}
                        extraVideoIds={['S48', 'S50']}
                      />
                    }
                  />
                  <Route path="/features/ai-tools" element={<AiToolsFeaturePage />} />
                  <Route path="/features/contacts" element={<ContactsFeaturePage />} />
                  <Route path="/features/pipeline" element={<PipelineFeaturePage />} />
                  <Route path="/features/ai-assistant" element={<AiAssistantFeaturePage />} />
                  <Route path="/features/vision-analyzer" element={<VisionAnalyzerFeaturePage />} />
                  <Route path="/features/image-generator" element={<ImageGeneratorFeaturePage />} />
                  <Route
                    path="/features/function-assistant"
                    element={<FunctionAssistantFeaturePage />}
                  />
                  <Route path="/features/speech-to-text" element={<SemanticSearchFeaturePage />} />

                  {/* Remote App Routes */}
                  <Route
                    path="/funnelcraft-ai"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.FUNNELCRAFT_AI}>
                        <Navbar />
                        <FunnelCraftPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/smartcrm-closer"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.SMARTCRM_CLOSER}>
                        <Navbar />
                        <SmartCRMPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/content-ai"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.CONTENT_AI}>
                        <Navbar />
                        <ContentAIPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* OpenClaw AI CRM */}
                  <Route
                    path="/openclaw"
                    element={
                      <ProtectedRoute featureKey={FeatureKey.OPENCLAW}>
                        <Navbar />
                        <OpenClawPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Fallback */}
                  {recordRoutes}
                  {dataModelRoutes}
                  {automationRoutes}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </Suspense>

            {/* Toaster for notifications */}
            <Toaster />

            {/* OpenClaw Setup - uses unified AIApiKeySettings with OpenClaw pre-selected */}
            {isAuthenticated && (
              <AIApiKeySettings
                open={showOpenClawSetup}
                onOpenChange={setShowOpenClawSetup}
                preferOpenClawOnOpen={true}
              />
            )}

            <CommandMenuComponent />

            {/* ElevenLabs widgets removed to prevent performance issues */}
          </div>
        </DragDropContext>
      </GlobalShortcuts>
    </ShortcutProvider>
  );
}

export default App;
