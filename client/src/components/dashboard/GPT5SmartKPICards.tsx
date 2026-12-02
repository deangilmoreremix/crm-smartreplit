import React, { useState, useEffect, useMemo } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import {
  Brain,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Award,
  BarChart3,
  Sparkles,
  Zap,
  RefreshCw,
} from 'lucide-react';
import { hashInput } from '../../lib/aiResultCache';
import { gpt5Service } from '../../services/gpt5Service';
import { useDealStore } from '../../store/dealStore';
import { useContactStore } from '../../store/contactStore';

interface SmartKPIMetric {
  title: string;
  value: string;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  aiInsight?: string;
  confidence?: number;
  prediction?: string;
}

const GPT5SmartKPICards: React.FC = () => {
  const { isDark } = useTheme();
  const { deals } = useDealStore();
  const { contacts } = useContactStore();

  const [metrics, setMetrics] = useState<SmartKPIMetric[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<string>('');

  // Calculate enhanced metrics with GPT-5 insights
  const baseMetrics = useMemo(() => {
    const dealsArray = deals;
    const contactsArray = Object.values(contacts);

    // Base calculations
    const activeDeals = dealsArray.filter(
      (d) => d.stage.id !== 'closed-won' && d.stage.id !== 'closed-lost'
    );
    // Pipeline value counts open deals only (closed deals are not pipeline), as the deal store does
    const totalPipelineValue = activeDeals.reduce((sum: number, deal) => sum + Number(deal.value || 0), 0);
    const wonDeals = dealsArray.filter((d) => d.stage.id === 'closed-won');
    const winRate = dealsArray.length > 0 ? (wonDeals.length / dealsArray.length) * 100 : 0;
    const avgDealSize = activeDeals.length > 0 ? totalPipelineValue / activeDeals.length : 0;

    return {
      dealsArray,
      contactsArray,
      totalPipelineValue,
      activeDeals,
      wonDeals,
      winRate,
      avgDealSize,
    };
  }, [deals, contacts]);

  const calculateSmartMetrics = async (refresh = false) => {
    const {
      dealsArray,
      contactsArray,
      totalPipelineValue,
      activeDeals,
      wonDeals,
      winRate,
      avgDealSize,
    } = baseMetrics;

    setIsAnalyzing(true);

    // Real comparison point: the deals that already existed 30 days ago (no invented history)
    const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
    const pastDeals = dealsArray.filter((d: any) => d.createdAt && new Date(d.createdAt).getTime() < cutoff);
    const pastWon = pastDeals.filter((d: any) => d.stage?.id === 'closed-won').length;
    const pastWinRate = pastDeals.length > 0 ? (pastWon / pastDeals.length) * 100 : 0;
    const pastActive = pastDeals.filter(
      (d: any) => d.stage?.id !== 'closed-won' && d.stage?.id !== 'closed-lost'
    );
    const pastPipelineValue = pastActive.reduce((sum: number, d: any) => sum + Number(d.value || 0), 0);
    const pastAvgDealSize = pastActive.length > 0 ? pastPipelineValue / pastActive.length : 0;
    const pctChange = (current: number, past: number) =>
      past > 0 ? Math.round(((current - past) / past) * 1000) / 10 : 0;
    const changeOf = (current: number, past: number) => {
      const change = pctChange(current, past);
      return { change: Math.abs(change), changeType: (change < 0 ? 'decrease' : 'increase') as 'increase' | 'decrease' };
    };

    const buildMetrics = (insights: (string | undefined)[]): SmartKPIMetric[] => [
      {
        title: 'Pipeline Value',
        value: `$${totalPipelineValue.toLocaleString()}`,
        ...changeOf(totalPipelineValue, pastPipelineValue),
        icon: DollarSign,
        description: 'Open deals value (change vs 30 days ago)',
        aiInsight: insights[0],
      },
      {
        title: 'Win Rate',
        value: `${winRate.toFixed(1)}%`,
        ...changeOf(winRate, pastWinRate),
        icon: Target,
        description: 'Won deals / all deals',
        aiInsight: insights[1],
      },
      {
        title: 'Avg Deal Size',
        value: `$${avgDealSize.toLocaleString()}`,
        ...changeOf(avgDealSize, pastAvgDealSize),
        icon: BarChart3,
        description: 'Open pipeline value / open deals',
        aiInsight: insights[2],
      },
      {
        title: 'Active Deals',
        value: activeDeals.length.toString(),
        ...changeOf(activeDeals.length, pastActive.length),
        icon: Award,
        description: 'Deals in active stages',
        aiInsight: insights[3],
      },
    ];

    try {
      const kpiAnalysis: any = await gpt5Service.analyzeKPITrends(
        {
          pipeline_value_30_days_ago: pastPipelineValue,
          win_rate_30_days_ago: pastWinRate,
          deals_30_days_ago: pastDeals.length,
        },
        {
          current_pipeline_value: totalPipelineValue,
          current_win_rate: winRate,
          current_deals: dealsArray.length,
          active_contacts: contactsArray.length,
        },
        [],
        [],
        { refresh } // results for the same numbers are cached for 30 minutes
      );

      // Insights come only from the AI response (none are made up)
      const recommendations: string[] = Array.isArray(kpiAnalysis?.recommendations)
        ? kpiAnalysis.recommendations.map((r: any) => (typeof r === 'string' ? r : JSON.stringify(r)))
        : [];
      const summary = typeof kpiAnalysis?.summary === 'string' ? kpiAnalysis.summary : undefined;
      setMetrics(buildMetrics([summary, recommendations[0], recommendations[1], recommendations[2]]));
      setLastUpdate(new Date().toLocaleTimeString());
    } catch (error) {
      console.error('GPT-5 KPI Analysis Error:', error);
      const message = error instanceof Error ? error.message : 'unknown error';
      // Metrics are still real; only the AI insight is missing
      setMetrics(buildMetrics([`AI insights unavailable: ${message}`]));
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Re-run only when the numbers change, not on every store update
  const metricsSignature = hashInput([
    baseMetrics.totalPipelineValue,
    baseMetrics.winRate,
    baseMetrics.dealsArray.length,
    baseMetrics.contactsArray.length,
  ]);
  useEffect(() => {
    if (Object.keys(deals).length > 0) {
      const timer = setTimeout(() => calculateSmartMetrics(), 1500);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metricsSignature]);

  if (metrics.length === 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className={`p-4 rounded-xl animate-pulse ${isDark ? 'bg-white/5' : 'bg-gray-50'}`}
          >
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className={`w-20 h-4 rounded ${isDark ? 'bg-white/20' : 'bg-gray-300'}`}></div>
                <div className={`w-16 h-6 rounded ${isDark ? 'bg-white/20' : 'bg-gray-300'}`}></div>
              </div>
              <div className={`w-8 h-8 rounded ${isDark ? 'bg-white/20' : 'bg-gray-300'}`}></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-500/20' : 'bg-blue-100'}`}>
            <Brain className={`h-4 w-4 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
          </div>
          <div>
            <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              GPT-5 Smart KPI Analysis
            </h3>
            <div className="flex items-center gap-2">
              <Sparkles className={`h-3 w-3 ${isDark ? 'text-yellow-400' : 'text-yellow-500'}`} />
              <span className={`text-xs ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>
                Expert-level insights
              </span>
            </div>
          </div>
        </div>

        {isAnalyzing && (
          <div className="flex items-center gap-2">
            <div className="animate-spin">
              <Zap className={`h-4 w-4 ${isDark ? 'text-yellow-400' : 'text-yellow-500'}`} />
            </div>
            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Analyzing...
            </span>
          </div>
        )}

        {lastUpdate && (
          <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            Updated: {lastUpdate}
          </span>
        )}

        <button
          type="button"
          onClick={() => calculateSmartMetrics(true)}
          disabled={isAnalyzing || Object.keys(deals).length === 0}
          className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium disabled:opacity-50 ${
            isDark ? 'bg-white/10 text-gray-200 hover:bg-white/20' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          aria-label="Refresh KPI insights"
        >
          <RefreshCw className="h-3 w-3" />
          Refresh
        </button>
      </div>

      {/* Smart KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className={`group p-4 rounded-xl transition-all duration-200 hover:shadow-lg ${
              isDark ? 'bg-white/5 hover:bg-white/10' : 'bg-white hover:shadow-xl'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                  >
                    {metric.title}
                  </span>
                  {metric.confidence && (
                    <div
                      className={`px-1.5 py-0.5 rounded text-xs ${
                        isDark ? 'bg-green-500/20 text-green-300' : 'bg-green-100 text-green-600'
                      }`}
                    >
                      {Math.round(metric.confidence * 100)}%
                    </div>
                  )}
                </div>

                <div
                  className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}
                >
                  {metric.value}
                </div>

                <div className="flex items-center gap-1">
                  {metric.changeType === 'increase' ? (
                    <TrendingUp size={12} className="text-green-500" />
                  ) : (
                    <TrendingDown size={12} className="text-red-500" />
                  )}
                  <span
                    className={`text-xs font-medium ${
                      metric.changeType === 'increase' ? 'text-green-500' : 'text-red-500'
                    }`}
                  >
                    {metric.changeType === 'increase' ? '+' : '-'}
                    {metric.change}%
                  </span>
                </div>
              </div>

              <div
                className={`p-2 rounded-lg ${
                  isDark
                    ? 'bg-blue-500/20 group-hover:bg-blue-500/30'
                    : 'bg-blue-100 group-hover:bg-blue-200'
                } transition-colors relative`}
              >
                <metric.icon className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                {metric.aiInsight && (
                  <Sparkles
                    className={`absolute -top-1 -right-1 h-3 w-3 ${
                      isDark ? 'text-yellow-400' : 'text-yellow-500'
                    }`}
                  />
                )}
              </div>
            </div>

            <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>
              {metric.description}
            </p>

            {/* GPT-5 AI Insight */}
            {metric.aiInsight && (
              <div
                className={`p-2 rounded-lg text-xs ${
                  isDark
                    ? 'bg-gradient-to-r from-blue-500/10 to-purple-500/10'
                    : 'bg-gradient-to-r from-blue-50 to-purple-50'
                }`}
              >
                <div className="flex items-center gap-1 mb-1">
                  <Brain className={`h-3 w-3 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                  <span className={`font-medium ${isDark ? 'text-blue-300' : 'text-blue-700'}`}>
                    AI Insight
                  </span>
                </div>
                <p className={`${isDark ? 'text-blue-200' : 'text-blue-600'}`}>
                  {metric.aiInsight}
                </p>

                {metric.prediction && (
                  <div className={`mt-1 pt-1 ${isDark ? '' : ''}`}>
                    <p className={`${isDark ? 'text-purple-200' : 'text-purple-600'} font-medium`}>
                      {metric.prediction}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GPT5SmartKPICards;
