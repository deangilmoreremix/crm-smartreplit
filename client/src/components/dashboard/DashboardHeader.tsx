import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useDemoData } from '../../contexts/DemoDataContext';
import {
  BarChart3,
  TrendingUp,
  Calendar,
  Search,
  Bell,
  User,
  Sparkles,
  Brain,
  Zap,
  Trash2,
  PlayCircle,
} from 'lucide-react';
import { gpt5Service } from '../../services/gpt5Service';
import { useDealStore } from '../../store/dealStore';
import { useContactStore } from '../../store/contactStore';
import { Deal } from '../../types/deal';
import ClearDemoDataModal from '../ClearDemoDataModal';
import { openVideo } from '../../lib/videoEvents';

interface DashboardHeaderProps {
  title?: string;
  subtitle?: string;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  title = 'Dashboard Overview',
  subtitle = "Welcome back! Here's an overview of your sales performance",
}) => {
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const { deals } = useDealStore();
  const { contacts } = useContactStore();
  const { showDemoData } = useDemoData();

  // GPT-5 Enhanced State
  const [smartGreeting, setSmartGreeting] = useState<string>('');
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);

  // Get current date and time context
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const timeOfDay =
    currentDate.getHours() < 12 ? 'morning' : currentDate.getHours() < 18 ? 'afternoon' : 'evening';

  // CRITICAL FIX (2026-05-22): Use primitive counts instead of full object/array references.
  // Using `[deals, contacts]` from Zustand caused "Maximum update depth exceeded" because
  // every store mutation produced a new reference, re-triggering the effect + setState in a loop.
  // These stable primitives + the isGeneratingRef guard below permanently prevent the loop.
  const dealsCount = deals?.length ?? 0;
  const contactsCount = Object.keys(contacts || {}).length;

  // Guard to prevent overlapping async generations during rapid re-renders
  const isGeneratingRef = useRef(false);

  // GPT-5 Smart Greeting Generation
  useEffect(() => {
    const generateSmartGreeting = async () => {
      if (!deals || deals.length === 0) return;
      if (isGeneratingRef.current) return; // prevent re-entrancy

      isGeneratingRef.current = true;
      setIsLoadingAI(true);
      try {
        // Prepare metrics for GPT-5 analysis
        const userMetrics = {
          totalDeals: deals.length,
          totalValue: deals.reduce((sum: number, deal: Deal) => sum + deal.value, 0),
          activeDeals: deals.filter(
            (d: Deal) => d.stage.id !== 'closed-won' && d.stage.id !== 'closed-lost'
          ).length,
          wonDeals: deals.filter((d: Deal) => d.stage.id === 'closed-won').length,
          totalContacts: Object.keys(contacts).length,
        };

        const recentActivity = {
          recentDeals: deals.slice(0, 3).map((d: Deal) => ({
            title: d.title,
            value: d.value,
            stage: d.stage.id,
          })),
        };

        // Call GPT-5 Expert Greeting Service
        const greetingResult = await gpt5Service.generateSmartGreeting(
          userMetrics,
          timeOfDay,
          recentActivity
        );

        if (greetingResult.greeting) {
          setSmartGreeting(greetingResult.greeting);
        }
      } catch (error) {
        console.error('GPT-5 Smart Greeting Error:', error);
        setSmartGreeting(`Good ${timeOfDay}! You have ${deals.length} deals.`);
      } finally {
        isGeneratingRef.current = false;
        setIsLoadingAI(false);
      }
    };

    // Generate smart greeting immediately when data is available
    generateSmartGreeting();
  }, [dealsCount, contactsCount, timeOfDay]);

  return (
    <div className="mb-8">
      {/* GPT-5 Enhanced Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
              {title}
            </h1>
            {(smartGreeting || isLoadingAI) && (
              <div
                className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs ${
                  isDark ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400'
                }`}
              >
                <Sparkles size={12} />
                GPT-5 Enhanced
              </div>
            )}
          </div>

          {/* GPT-5 Smart Greeting */}
          {smartGreeting ? (
            <div className={`flex items-start gap-2 ${isDark ? 'text-blue-300' : 'text-blue-600 dark:text-blue-400'}`}>
              <Brain size={16} className="mt-0.5 flex-shrink-0" />
              <p className="text-sm font-medium">{smartGreeting}</p>
            </div>
          ) : isLoadingAI ? (
            <div
              className={`flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}
            >
              <div className="animate-spin">
                <Zap size={14} />
              </div>
              <p className="text-sm">Generating personalized insights...</p>
            </div>
          ) : (
            <p className={`mt-1 ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => openVideo('main', 'dashboard_button')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isDark
                ? 'bg-violet-500/20 hover:bg-violet-500/30 text-violet-300 border border-violet-500/30'
                : 'bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200'
            }`}
            data-testid="button-watch-tour"
          >
            <PlayCircle size={16} />
            Watch the tour
          </button>
          {showDemoData && (
            <button
              onClick={() => setShowClearModal(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isDark
                  ? 'bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30'
                  : 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-900'
              }`}
              data-testid="button-clear-demo-data"
            >
              <Trash2 size={16} />
              Clear Demo Data
            </button>
          )}
          <div
            className={`${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'} text-sm flex items-center`}
          >
            <Calendar size={16} className="mr-2" />
            {formattedDate}
          </div>
        </div>
      </div>

      <ClearDemoDataModal isOpen={showClearModal} onClose={() => setShowClearModal(false)} />

      {/* GPT-5 Enhanced KPI Summary */}
      <div
        className={`mt-6 p-4 rounded-xl ${
          isDark
            ? 'bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10'
            : 'bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/50 dark:via-purple-950/50 dark:to-pink-950/50'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center">
            <div
              className={`p-3 rounded-lg ${
                isDark ? 'bg-blue-500/20' : 'bg-blue-100 dark:bg-blue-950/50'
              } mr-3 relative`}
            >
              <BarChart3 className={`h-6 w-6 ${isDark ? 'text-blue-300' : 'text-blue-600 dark:text-blue-400'}`} />
              <Sparkles
                className={`absolute -top-1 -right-1 h-3 w-3 ${isDark ? 'text-yellow-400' : 'text-yellow-500'}`}
              />
            </div>
            <div>
              <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
                Pipeline Value (GPT-5 Analyzed)
              </div>
              <div className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                ${deals.reduce((sum: number, deal: Deal) => sum + deal.value, 0).toLocaleString()}
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div
              className={`p-3 rounded-lg ${
                isDark ? 'bg-purple-500/20' : 'bg-purple-100 dark:bg-purple-950/50'
              } mr-3 relative`}
            >
              <TrendingUp className={`h-6 w-6 ${isDark ? 'text-purple-300' : 'text-purple-600 dark:text-purple-400'}`} />
              <Brain
                className={`absolute -top-1 -right-1 h-3 w-3 ${isDark ? 'text-blue-300' : 'text-blue-500'}`}
              />
            </div>
            <div>
              <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
                AI Win Probability
              </div>
              <div className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {deals.length > 0
                  ? Math.round(
                      (deals.filter((d: Deal) => d.stage.id === 'closed-won').length /
                        deals.length) *
                        100
                    )
                  : 0}
                %
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${isDark ? 'bg-green-500/20' : 'bg-green-100 dark:bg-green-950/50'} mr-3`}>
              <User className={`h-6 w-6 ${isDark ? 'text-green-400' : 'text-green-600 dark:text-green-400'}`} />
            </div>
            <div>
              <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
                New Customers
              </div>
              <div className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {Object.keys(contacts).length || 34}
              </div>
            </div>
          </div>

          <div
            onClick={() => navigate('/analytics-dashboard')}
            className={`px-4 py-2 rounded-lg ${
              isDark ? 'bg-white/10 hover:bg-white/20' : 'bg-white hover:bg-gray-50 dark:bg-gray-900'
            } flex items-center space-x-2 cursor-pointer transition-colors`}
          >
            <Search size={16} className={isDark ? 'text-gray-300' : 'text-gray-600'} />
            <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
              Search analytics...
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
