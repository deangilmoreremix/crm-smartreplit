import React, { createContext, useContext, useState, ReactNode, Suspense, lazy } from 'react';
import AIToolModal from './shared/AIToolModal';
import { useAuth } from '../contexts/AuthContext';
import {
  Brain,
  Mail,
  MessageSquare,
  FileText,
  Phone,
  Target,
  FileSearch,
  TrendingUp,
  BarChart3,
  PieChart,
  Users,
  Eye,
  Image,
  Mic,
  Search,
  Zap,
  MessagesSquare,
  CheckCircle,
  Sparkles,
  Shield,
  Volume2,
  Reply,
  Calendar,
  FileJson,
  Hash,
} from 'lucide-react';
const StreamingChat = lazy(() => import('../components/aiTools/StreamingChat'));
const RealTimeFormValidation = lazy(() => import('../components/aiTools/RealTimeFormValidation'));
const LiveDealAnalysis = lazy(() => import('../components/aiTools/LiveDealAnalysis'));
const InstantAIResponseGenerator = lazy(() => import('../components/aiTools/InstantAIResponseGenerator'));
const DocumentAnalyzerRealtime = lazy(() => import('../components/aiTools/DocumentAnalyzerRealtime'));
const RealTimeEmailComposer = lazy(() => import('../components/aiTools/RealTimeEmailComposer'));
const SmartSearchRealtime = lazy(() => import('../components/aiTools/SmartSearchRealtime'));
const AutoFormCompleter = lazy(() => import('../components/aiTools/AutoFormCompleter'));

// Import AI tool components
const EmailAnalysisContent = lazy(() => import('./aiTools/EmailAnalysisContent'));
const MeetingSummaryContent = lazy(() => import('./aiTools/MeetingSummaryContent'));
const CallScriptContent = lazy(() => import('./aiTools/CallScriptContent'));
const SubjectLineContent = lazy(() => import('./aiTools/SubjectLineContent'));
const CompetitorAnalysisContent = lazy(() => import('./aiTools/CompetitorAnalysisContent'));
const MarketTrendContent = lazy(() => import('./aiTools/MarketTrendContent'));
const SalesInsightsContent = lazy(() => import('./aiTools/SalesInsightsContent'));
const SalesForecastContent = lazy(() => import('./aiTools/SalesForecastContent'));
const EmailComposerContent = lazy(() => import('./aiTools/EmailComposerContent'));
const ObjectionHandlerContent = lazy(() => import('./aiTools/ObjectionHandlerContent'));
const CustomerPersonaContent = lazy(() => import('./aiTools/CustomerPersonaContent'));
const VoiceToneOptimizerContent = lazy(() => import('./aiTools/VoiceToneOptimizerContent'));
const EmailResponseContent = lazy(() => import('./aiTools/EmailResponseContent'));
const VisualContentGeneratorContent = lazy(() => import('./aiTools/VisualContentGeneratorContent'));
const MeetingAgendaContent = lazy(() => import('./aiTools/MeetingAgendaContent'));

// Feature Components
const AIAssistantChat = lazy(() => import('./aiTools/AIAssistantChat'));
const VisionAnalyzerContent = lazy(() => import('./aiTools/VisionAnalyzerContent'));
const ImageGeneratorContent = lazy(() => import('./aiTools/ImageGeneratorContent'));
const SemanticSearchContent = lazy(() => import('./aiTools/SemanticSearchContent'));
const FunctionAssistantContent = lazy(() => import('./aiTools/FunctionAssistantContent'));

// Reasoning-based content generators
const ReasoningEmailGenerator = lazy(() => import('./aiTools/ReasoningEmailGenerator'));
const ReasoningProposalGenerator = lazy(() => import('./aiTools/ReasoningProposalGenerator'));
const ReasoningScriptGenerator = lazy(() => import('./aiTools/ReasoningScriptGenerator'));
const ReasoningObjectionHandler = lazy(() => import('./aiTools/ReasoningObjectionHandler'));
const ReasoningSocialContent = lazy(() => import('./aiTools/ReasoningSocialContent'));

// Placeholder for AgentWorkflowChat - assuming it exists or will be created
const AgentWorkflowChat = lazy(() => import('./aiTools/AgentWorkflowChat'));
// Placeholder for ReasoningContentGenerator - assuming it exists or will be created
const ReasoningContentGenerator = lazy(() => import('./aiTools/ReasoningContentGenerator'));
const ImageGallery = lazy(() => import('./ImageGallery'));
const SpeechToTextContent = lazy(() => import('./aiTools/SpeechToTextContent'));
const ProposalGenerator = lazy(() => import('./aiTools/ProposalGenerator'));
const StructuredDataExtraction = lazy(() => import('./aiTools/StructuredDataExtraction'));

export type AIToolType =
  | 'email-analysis'
  | 'meeting-summary'
  | 'proposal-generator'
  | 'call-script'
  | 'subject-optimizer'
  | 'competitor-analysis'
  | 'market-trends'
  | 'sales-insights'
  | 'sales-forecast'
  | 'email-composer'
  | 'objection-handler'
  | 'customer-persona'
  | 'voice-tone-optimizer'
  | 'email-response'
  | 'visual-content-generator'
  | 'meeting-agenda'
  // Advanced features
  | 'ai-assistant'
  | 'vision-analyzer'
  | 'image-generator'
  | 'speech-to-text'
  | 'semantic-search'
  | 'json-tools'
  | 'streaming-chat'
  | 'function-assistant'
  // New real-time features
  | 'form-validation'
  | 'live-deal-analysis'
  | 'instant-response'
  | 'document-analyzer-realtime'
  | 'realtime-email-composer'
  | 'voice-analysis-realtime'
  | 'smart-search-realtime'
  | 'auto-form-completer'
  // Reasoning-based content generators
  | 'reasoning-email'
  | 'reasoning-proposal'
  | 'reasoning-script'
  | 'reasoning-objection'
  | 'reasoning-social'
  // New tool types
  | 'agent-workflow'
  | 'auto-form'
  | 'realtime-email'
  | 'realtime-form-validation'
  | 'smart-search'
  | 'reasoning-content'
  | 'subject-line'
  | 'voice-tone'
  | 'visual-content'
  | 'image-gallery';

interface AIToolsContextProps {
  openTool: (tool: AIToolType) => void;
  closeTool: () => void;
  isToolOpen: boolean;
  currentTool: AIToolType | null;
}

const AIToolsContext = createContext<AIToolsContextProps | null>(null);

export const useAITools = () => {
  const context = useContext(AIToolsContext);
  if (!context) {
    console.error('AITools context not found - checking provider hierarchy');
    throw new Error('useAITools must be used within an AIToolsProvider');
  }
  return context;
};

interface AIToolsProviderProps {
  children: ReactNode;
}

// Tool IDs used by the Navbar and dashboard panels that map to an existing tool
// (without this they opened an empty "AI Tool" modal).
const TOOL_ALIASES: Record<string, AIToolType> = {
  'call-script-generator': 'call-script',
  'email-composer-content': 'email-composer',
  'ai-assistant-chat': 'ai-assistant',
  'voice-analysis-realtime': 'speech-to-text',
  'pipeline-analysis': 'live-deal-analysis',
  'deal-alerts': 'live-deal-analysis',
  'smart-insights': 'sales-insights',
  'ai-insights': 'sales-insights',
};

export const AIToolsProvider: React.FC<AIToolsProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const [isToolOpen, setIsToolOpen] = useState(false);
  const [currentTool, setCurrentTool] = useState<AIToolType | null>(null);

  const openTool = (tool: AIToolType) => {
    setCurrentTool(tool);
    setIsToolOpen(true);
  };

  const closeTool = () => {
    setIsToolOpen(false);
    // Optional: Reset currentTool after modal is closed
    // setTimeout(() => setCurrentTool(null), 300);
  };

  // Get tool information based on type
  const getToolInfo = (requestedTool: AIToolType | null) => {
    const tool = requestedTool ? TOOL_ALIASES[requestedTool] || requestedTool : null;
    switch (tool) {
      case 'email-analysis':
        return {
          title: 'Email Analysis',
          icon: <Mail size={24} />,
          component: <EmailAnalysisContent />,
        };
      case 'meeting-summary':
        return {
          title: 'Meeting Summarizer',
          icon: <MessageSquare size={24} />,
          component: <MeetingSummaryContent />,
        };
      case 'proposal-generator':
        return {
          title: 'Proposal Generator',
          icon: <FileText size={24} />,
          component: <ProposalGenerator />,
        };
      case 'call-script':
        return {
          title: 'Call Script Generator',
          icon: <Phone size={24} />,
          component: <CallScriptContent />,
        };
      case 'subject-optimizer':
        return {
          title: 'Email Subject Line Optimizer',
          icon: <Target size={24} />,
          component: <SubjectLineContent />,
        };
      case 'competitor-analysis':
        return {
          title: 'Competitor Analysis',
          icon: <FileSearch size={24} />,
          component: <CompetitorAnalysisContent />,
        };
      case 'market-trends':
        return {
          title: 'Market Trend Analysis',
          icon: <TrendingUp size={24} />,
          component: <MarketTrendContent />,
        };
      case 'sales-insights':
        return {
          title: 'Sales Insights',
          icon: <Brain size={24} />,
          component: <SalesInsightsContent />,
        };
      case 'sales-forecast':
        return {
          title: 'Sales Forecasting',
          icon: <PieChart size={24} />,
          component: <SalesForecastContent />,
        };
      case 'email-composer':
        return {
          title: 'Smart Email Composer',
          icon: <Mail size={24} />,
          component: <EmailComposerContent />,
        };
      case 'objection-handler':
        return {
          title: 'Objection Handler',
          icon: <Shield size={24} />,
          component: <ObjectionHandlerContent />,
        };
      case 'customer-persona':
        return {
          title: 'Customer Persona Generator',
          icon: <Users size={24} />,
          component: <CustomerPersonaContent />,
        };
      case 'voice-tone-optimizer':
        return {
          title: 'Voice Tone Optimizer',
          icon: <Volume2 size={24} />,
          component: <VoiceToneOptimizerContent />,
        };
      case 'email-response':
        return {
          title: 'Email Response Generator',
          icon: <Reply size={24} />,
          component: <EmailResponseContent />,
        };
      case 'visual-content-generator':
        return {
          title: 'Visual Content Generator',
          icon: <Image size={24} />,
          component: <VisualContentGeneratorContent />,
        };
      case 'meeting-agenda':
        return {
          title: 'Meeting Agenda Generator',
          icon: <Calendar size={24} />,
          component: <MeetingAgendaContent />,
        };
      // Advanced features
      case 'ai-assistant':
        return {
          title: 'AI Assistant',
          icon: <Brain size={24} />,
          component: <AIAssistantChat />,
        };
      case 'vision-analyzer':
        return {
          title: 'Vision Analyzer',
          icon: <Eye size={24} />,
          component: <VisionAnalyzerContent />,
        };
      case 'image-generator':
        return {
          title: 'Image Generator',
          icon: <Image size={24} />,
          component: <ImageGeneratorContent />,
        };
      case 'speech-to-text':
        return {
          title: 'Speech to Text',
          icon: <Mic size={24} />,
          component: <SpeechToTextContent />,
        };
      case 'semantic-search':
        return {
          title: 'Semantic Search',
          icon: <Search size={24} />,
          component: <SemanticSearchContent />,
        };
      case 'json-tools':
        return {
          title: 'Structured Data Extraction',
          icon: <FileJson size={24} />,
          component: <StructuredDataExtraction />,
        };
      case 'streaming-chat':
        return {
          title: 'Real-time Chat',
          icon: <MessagesSquare size={24} />,
          component: <StreamingChat />,
        };
      case 'function-assistant':
        return {
          title: 'CRM Function Assistant',
          icon: <Zap size={24} />,
          component: <FunctionAssistantContent />,
        };
      // New real-time tools
      case 'form-validation':
        return {
          title: 'Real-time Form Validation',
          icon: <CheckCircle size={24} />,
          component: <RealTimeFormValidation />,
        };
      case 'live-deal-analysis':
        return {
          title: 'Live Deal Analysis',
          icon: <BarChart3 size={24} />,
          component: <LiveDealAnalysis />,
        };
      case 'instant-response':
        return {
          title: 'Instant Response Generator',
          icon: <Sparkles size={24} />,
          component: <InstantAIResponseGenerator />,
        };
      case 'document-analyzer-realtime':
        return {
          title: 'Real-time Document Analyzer',
          icon: <Eye size={24} />,
          component: <DocumentAnalyzerRealtime />,
        };
      case 'realtime-email-composer':
        return {
          title: 'Real-time Email Composer',
          icon: <Mail size={24} />,
          component: <RealTimeEmailComposer />,
        };
      case 'smart-search-realtime':
        return {
          title: 'Smart Search with Live Results',
          icon: <Search size={24} />,
          component: <SmartSearchRealtime />,
        };
      case 'auto-form-completer':
        return {
          title: 'AI-Powered Form Auto-completion',
          icon: <CheckCircle size={24} />,
          component: <AutoFormCompleter />,
        };
      // Reasoning-based content generators
      case 'reasoning-email':
        return {
          title: 'AI Reasoning Email Generator',
          icon: <Mail size={24} />,
          component: <ReasoningEmailGenerator />,
        };
      case 'reasoning-proposal':
        return {
          title: 'AI Reasoning Proposal Generator',
          icon: <FileText size={24} />,
          component: <ReasoningProposalGenerator />,
        };
      case 'reasoning-script':
        return {
          title: 'AI Reasoning Call Script Generator',
          icon: <Phone size={24} />,
          component: <ReasoningScriptGenerator />,
        };
      case 'reasoning-objection':
        return {
          title: 'AI Reasoning Objection Handler',
          icon: <Shield size={24} />,
          component: <ReasoningObjectionHandler />,
        };
      case 'reasoning-social':
        return {
          title: 'AI Reasoning Social Content Generator',
          icon: <Hash size={24} />,
          component: <ReasoningSocialContent />,
        };
      // Updated cases based on the provided changes
      case 'agent-workflow':
        return {
          title: 'AI Agent Workflow',
          icon: <Users size={24} />, // Using Users icon as a placeholder
          component: <AgentWorkflowChat />,
        };
      case 'auto-form':
        return {
          title: 'AI Auto Form',
          icon: <CheckCircle size={24} />,
          component: <AutoFormCompleter />,
        };
      case 'realtime-email':
        return {
          title: 'Real-time Email Composer',
          icon: <Mail size={24} />,
          component: <RealTimeEmailComposer />,
        };
      case 'realtime-form-validation':
        return {
          title: 'Real-time Form Validation',
          icon: <CheckCircle size={24} />,
          component: <RealTimeFormValidation />,
        };
      case 'smart-search':
        return {
          title: 'Smart Search',
          icon: <Search size={24} />,
          component: <SmartSearchRealtime />,
        };
      case 'reasoning-content':
        return {
          title: 'AI Reasoning Content Generator',
          icon: <FileText size={24} />, // Using FileText icon as a placeholder
          component: <ReasoningContentGenerator />,
        };
      case 'subject-line':
        return {
          title: 'Email Subject Line Optimizer',
          icon: <Target size={24} />,
          component: <SubjectLineContent />,
        };
      case 'voice-tone':
        return {
          title: 'Voice Tone Optimizer',
          icon: <Volume2 size={24} />,
          component: <VoiceToneOptimizerContent />,
        };
      case 'visual-content':
        return {
          title: 'Visual Content Generator',
          icon: <Image size={24} />,
          component: <VisualContentGeneratorContent />,
        };
      case 'image-gallery':
        return {
          title: 'My Image Gallery',
          icon: <Image size={24} />,
          // Each user's own gallery folder (was a shared 'demo-user' folder visible to everyone)
          component: user?.id ? (
            <ImageGallery key={user.id} userId={user.id} />
          ) : (
            <p>Sign in to see your images.</p>
          ),
        };

      default:
        return {
          title: '',
          icon: <Brain size={24} />,
          component: null, // Default case for unknown tool types
        };
    }
  };

  const toolInfo = getToolInfo(currentTool);

  return (
    <AIToolsContext.Provider value={{ openTool, closeTool, isToolOpen, currentTool }}>
      {children}

      {isToolOpen && currentTool && (
        <AIToolModal
          isOpen={isToolOpen}
          onClose={closeTool}
          title={toolInfo?.title || 'AI Tool'}
          icon={toolInfo?.icon}
        >
          <Suspense
            fallback={<div className="p-6 text-center text-sm text-gray-500">Loading tool...</div>}
          >
            {toolInfo?.component}
          </Suspense>
        </AIToolModal>
      )}
    </AIToolsContext.Provider>
  );
};
