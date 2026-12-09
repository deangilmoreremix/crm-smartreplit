import React, { useEffect } from 'react';
import PageLayout from '../components/PageLayout';
import { useTheme } from '../contexts/ThemeContext';
import { useDealStore } from '../store/dealStore';
import { useContactStore } from '../hooks/useContactStore';
import { GlassCard } from '../components/ui/GlassCard';
import { ModernButton } from '../components/ui/ModernButton';
import Avatar from '../components/ui/Avatar';
import { useSalesForecast } from '../hooks/useAIAnalysis';
import {
  TrendingUp,
  Brain,
  DollarSign,
  Calendar,
  BarChart3,
  PieChart,
  Target,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Bot,
  Sparkles,
} from 'lucide-react';

const AISalesForecast: React.FC = () => {
  const { isDark } = useTheme();
  const { deals } = useDealStore();
  const { contacts } = useContactStore();
  const { loading, error, forecast, getForecast } = useSalesForecast();

  const dealsArray = Object.values(deals);
  const activeDeals = dealsArray.filter((d) => !['closed-won', 'closed-lost'].includes(d.stage.id));
  const totalPipelineValue = activeDeals.reduce((s, d) => s + d.value, 0);
  const weightedForecast = activeDeals.reduce((s, d) => s + d.value * (d.probability / 100), 0);

  useEffect(() => {
    if (activeDeals.length > 0) getForecast(activeDeals, 'quarter');
  }, []);

  const forecastData = forecast || {};
  // Only what the AI returned; without it, the weighted pipeline (probability x value) from the deals themselves
  const aiWeighted =
    typeof forecastData.weighted_forecast === 'number'
      ? forecastData.weighted_forecast
      : weightedForecast;
  const aiBest: number | null =
    typeof forecastData.best_case === 'number' ? forecastData.best_case : null;
  const aiWorst: number | null =
    typeof forecastData.worst_case === 'number' ? forecastData.worst_case : null;
  const rawConfidence =
    typeof forecastData.confidence_level === 'number' ? forecastData.confidence_level : null;
  // The AI may report 0-1 or 0-100
  const confidence: number | null =
    rawConfidence === null
      ? null
      : Math.round(rawConfidence <= 1 ? rawConfidence * 100 : rawConfidence);
  const monthlyBreakdown = forecastData.monthly_breakdown || [];
  const keyDrivers = forecastData.key_drivers || [];
  const riskFactors = forecastData.risk_factors || [];
  const recommendations = forecastData.recommendations || [];

  const topContacts = Object.values(contacts).slice(0, 6);

  const formatCurrency = (value: number | null) =>
    value === null
      ? '--'
      : new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(value);

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();

  const getConfidenceGrade = (confidence: number) => {
    if (confidence >= 90) return 'A+';
    if (confidence >= 80) return 'A';
    if (confidence >= 70) return 'B+';
    if (confidence >= 60) return 'B';
    return 'C';
  };

  const getRiskLevel = (riskFactors: string[]) => {
    if (!forecast) return '--';
    if (riskFactors.length === 0) return 'Low';
    if (riskFactors.length <= 2) return 'Medium';
    return 'High';
  };

  const computeTrend = () => {
    if (!monthlyBreakdown || monthlyBreakdown.length < 2) return '--';
    const first = monthlyBreakdown[0].forecast || 0;
    const last = monthlyBreakdown[monthlyBreakdown.length - 1].forecast || 0;
    if (first === 0) return '--';
    const pct = Math.round(((last - first) / first) * 100);
    return `${pct >= 0 ? '+' : ''}${pct}%`;
  };

  return (
    <PageLayout
      title="AI Sales Forecast"
      description="AI-powered revenue predictions and deal closure probability analysis"
      actions={
        forecast && (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
            <Sparkles className="h-3 w-3 mr-1" />
            AI-Powered
          </span>
        )
      }
    >
      <div className="space-y-8">
        {error && (
          <div
            role="alert"
            className={`p-4 rounded-xl text-sm ${isDark ? 'bg-red-900/20 text-red-300 border border-red-800' : 'bg-red-50 text-red-700 border border-red-200'}`}
          >
            AI forecast unavailable: {error}
          </div>
        )}
        {loading && (
          <p role="status" className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Generating AI forecast...
          </p>
        )}

        {/* Forecast KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-blue-400">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">{computeTrend()}</span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {formatCurrency(aiWeighted)}
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                {forecast ? 'AI Forecast' : 'Weighted Pipeline'}
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-green-400">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">Best Case</span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {formatCurrency(aiBest)}
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                {aiBest === null ? 'Needs the AI forecast' : 'Optimistic Scenario'}
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 shadow-lg">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-orange-400">
                <ArrowDownRight className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">Conservative</span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {formatCurrency(aiWorst)}
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                {aiWorst === null ? 'Needs the AI forecast' : 'Worst Case'}
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-purple-400">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">
                  {confidence === null ? '--' : `${confidence}%`}
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {confidence === null ? '--' : getConfidenceGrade(confidence)}
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                AI Confidence
              </p>
            </div>
          </GlassCard>
        </div>

        {/* AI Forecast Analysis */}
        <GlassCard className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2
              className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}
            >
              <Bot className="h-5 w-5 mr-2 text-blue-500" /> AI Revenue Prediction Model
            </h2>
            <ModernButton variant="glass" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Next 90 Days
            </ModernButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className={`p-6 rounded-xl ${isDark ? 'bg-blue-900/20 border border-blue-800' : 'bg-blue-50 border border-blue-200'}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Active Pipeline
                </h3>
                <PieChart className="h-5 w-5 text-blue-500" />
              </div>
              <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                {formatCurrency(totalPipelineValue)}
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {activeDeals.length} active deals
              </p>
            </div>

            <div
              className={`p-6 rounded-xl ${isDark ? 'bg-green-900/20 border border-green-800' : 'bg-green-50 border border-green-200'}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Trend Analysis
                </h3>
                <TrendingUp className="h-5 w-5 text-green-500" />
              </div>
              <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                {computeTrend()}
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                First to last forecast month
              </p>
            </div>

            <div
              className={`p-6 rounded-xl ${isDark ? 'bg-purple-900/20 border border-purple-800' : 'bg-purple-50 border border-purple-200'}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Risk Factor
                </h3>
                <Target className="h-5 w-5 text-purple-500" />
              </div>
              <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                {getRiskLevel(riskFactors)}
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {forecast
                  ? `${riskFactors.length} risk factor(s) flagged`
                  : 'Needs the AI forecast'}
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Monthly Breakdown */}
        {monthlyBreakdown.length > 0 && (
          <GlassCard className="p-8">
            <h2
              className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center mb-6`}
            >
              <BarChart3 className="h-5 w-5 mr-2 text-blue-500" /> Monthly Forecast Breakdown
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {monthlyBreakdown.map((month: any, i: number) => (
                <div
                  key={i}
                  className={`p-4 rounded-lg ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}
                >
                  <p
                    className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
                  >
                    {month.month}
                  </p>
                  <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {formatCurrency(month.forecast || 0)}
                  </p>
                  <p className="text-xs text-green-500">{month.probability || 0}% probability</p>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Key Drivers & Risk Factors */}
        {(keyDrivers.length > 0 || riskFactors.length > 0) && (
          <GlassCard className="p-8">
            <h2
              className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center mb-6`}
            >
              <Sparkles className="h-5 w-5 mr-2 text-purple-500" /> AI Forecast Insights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {keyDrivers.length > 0 && (
                <div
                  className={`p-4 rounded-lg ${isDark ? 'bg-green-900/20 border border-green-800' : 'bg-green-50 border border-green-200'}`}
                >
                  <h3 className={`font-medium mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    📈 Key Drivers
                  </h3>
                  <ul className="space-y-2">
                    {keyDrivers.map((d: string, i: number) => (
                      <li
                        key={i}
                        className={`text-sm flex items-start ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                      >
                        <ArrowUpRight className="h-3 w-3 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {riskFactors.length > 0 && (
                <div
                  className={`p-4 rounded-lg ${isDark ? 'bg-yellow-900/20 border border-yellow-800' : 'bg-yellow-50 border border-yellow-200'}`}
                >
                  <h3 className={`font-medium mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    ⚠️ Risk Factors
                  </h3>
                  <ul className="space-y-2">
                    {riskFactors.map((r: string, i: number) => (
                      <li
                        key={i}
                        className={`text-sm flex items-start ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                      >
                        <ArrowDownRight className="h-3 w-3 mr-2 mt-0.5 text-yellow-500 flex-shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </GlassCard>
        )}

        {/* Top Forecast Contributors */}
        <GlassCard className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2
              className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}
            >
              <DollarSign className="h-5 w-5 mr-2 text-green-500" /> Top Forecast Contributors
            </h2>
            <ModernButton variant="outline" size="sm">
              View Pipeline
            </ModernButton>
          </div>
          <div className="space-y-4">
            {activeDeals.slice(0, 5).map((deal) => (
              <div
                key={deal.id}
                className={`flex items-center justify-between p-4 rounded-xl ${isDark ? 'bg-white/5 hover:bg-white/10 border border-white/10' : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'} transition-all duration-200 cursor-pointer`}
              >
                <div className="flex items-center space-x-3">
                  <Avatar size="sm" fallback={getInitials(deal.title || 'UN')} />
                  <div>
                    <p className={`font-medium text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {deal.title}
                    </p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      Deal #{deal.id} • {deal.stage.id}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {formatCurrency(deal.value)}
                  </p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {deal.probability}% probability
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* AI Recommendations */}
        {recommendations.length > 0 && (
          <GlassCard className="p-8">
            <h2
              className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center mb-6`}
            >
              <Brain className="h-5 w-5 mr-2 text-purple-500" /> AI-Powered Recommendations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                className={`p-6 rounded-xl ${isDark ? 'bg-blue-900/20 border border-blue-800' : 'bg-blue-50 border border-blue-200'}`}
              >
                <h3 className={`font-medium mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  🎯 Key Opportunities
                </h3>
                <ul className={`space-y-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {recommendations
                    .filter((_: string, i: number) => i % 2 === 0)
                    .map((r: string, i: number) => (
                      <li key={i}>• {r}</li>
                    ))}
                  {recommendations.filter((_: string, i: number) => i % 2 === 0).length === 0 && (
                    <li className="text-gray-500">
                      Run AI analysis to get personalized recommendations
                    </li>
                  )}
                </ul>
              </div>
              <div
                className={`p-6 rounded-xl ${isDark ? 'bg-yellow-900/20 border border-yellow-800' : 'bg-yellow-50 border border-yellow-200'}`}
              >
                <h3 className={`font-medium mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ⚠️ Risk Mitigation
                </h3>
                <ul className={`space-y-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {recommendations
                    .filter((_: string, i: number) => i % 2 === 1)
                    .map((r: string, i: number) => (
                      <li key={i}>• {r}</li>
                    ))}
                  {recommendations.filter((_: string, i: number) => i % 2 === 1).length === 0 && (
                    <li className="text-gray-500">Run AI analysis to identify risks</li>
                  )}
                </ul>
              </div>
            </div>
          </GlassCard>
        )}
      </div>
    </PageLayout>
  );
};

export default AISalesForecast;
