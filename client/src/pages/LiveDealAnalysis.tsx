import React, { useEffect, useState } from 'react';
import PageLayout from '../components/PageLayout';
import { useTheme } from '../contexts/ThemeContext';
import { useDealStore } from '../store/dealStore';
import { useContactStore } from '../hooks/useContactStore';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { ModernButton } from '../components/ui/ModernButton';
import Avatar from '../components/ui/Avatar';
import { useLiveDealAnalysis } from '../hooks/useAIAnalysis';
import {
  Activity,
  Eye,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  BarChart3,
  Users,
  Target,
  ArrowUpRight,
  Circle,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

const LiveDealAnalysis: React.FC = () => {
  const { isDark } = useTheme();
  const { deals } = useDealStore();
  const { contacts } = useContactStore();
  const { loading, analysis, analyze } = useLiveDealAnalysis();
  const [refreshing, setRefreshing] = useState(false);

  const dealsArray = Object.values(deals);
  const activeDeals = dealsArray.filter((d) => !['closed-won', 'closed-lost'].includes(d.stage.id));

  // Auto-analyze on mount
  useEffect(() => {
    if (activeDeals.length > 0) {
      analyze(activeDeals);
    }
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await analyze(activeDeals);
    setRefreshing(false);
  };

  // Use AI analysis if available, otherwise fall back to computed data
  const hotDeals = analysis?.hot_deals || activeDeals.filter((d) => d.probability > 70);
  const warmDeals =
    analysis?.warm_deals || activeDeals.filter((d) => d.probability >= 40 && d.probability <= 70);
  const coldDeals = analysis?.cold_deals || activeDeals.filter((d) => d.probability < 40);
  const immediateActions = analysis?.immediate_actions || [];
  // The AI's activity_feed invents timestamps (the CRM has no activity log), so the live list below
  // always shows the real open deals with their last-updated time instead.
  const activityFeed: any[] = [];

  // Engagement metrics computed from the deal records (the CRM has no email-open tracking)
  const DAY = 86400000;
  const now = Date.now();
  const sinceLabel = (date: any) => {
    if (!date) return 'unknown';
    const hours = Math.max(0, Math.floor((now - new Date(date).getTime()) / 3600000));
    return hours < 48 ? `${hours}h ago` : `${Math.floor(hours / 24)}d ago`;
  };
  const updatedThisWeek = activeDeals.filter(
    (d) => now - new Date(d.updatedAt).getTime() <= 7 * DAY
  ).length;
  const overdueFollowUps = activeDeals.filter(
    (d) => d.nextFollowUp && new Date(d.nextFollowUp).getTime() < now
  ).length;
  const avgProbability =
    activeDeals.length > 0
      ? Math.round(activeDeals.reduce((s, d) => s + (d.probability || 0), 0) / activeDeals.length)
      : 0;
  const engagementMetrics = [
    { metric: 'Deals Updated (7 days)', value: String(updatedThisWeek), icon: '🔄' },
    { metric: 'Overdue Follow-ups', value: String(overdueFollowUps), icon: '⏰' },
    { metric: 'Avg Win Probability', value: `${avgProbability}%`, icon: '🎯' },
    { metric: 'Open Deals', value: String(activeDeals.length), icon: '📄' },
  ];

  // Action items: open deals with a scheduled follow-up, soonest first
  const contactName = (deal: any) => {
    const contact: any = deal.contactId ? (contacts as any)[deal.contactId] : null;
    return (
      contact?.name ||
      (contact ? `${contact.firstName || ''} ${contact.lastName || ''}`.trim() : '') ||
      deal.contactName ||
      'Unknown'
    );
  };
  const actionItems = activeDeals
    .filter((d) => d.nextFollowUp)
    .sort(
      (a, b) =>
        new Date(a.nextFollowUp as any).getTime() - new Date(b.nextFollowUp as any).getTime()
    )
    .slice(0, 5)
    .map((d) => {
      const days = Math.floor((new Date(d.nextFollowUp as any).getTime() - now) / DAY);
      const urgency =
        days < 0
          ? `Overdue by ${-days} day${-days === 1 ? '' : 's'}`
          : days === 0
            ? 'Due today'
            : `Due in ${days} day${days === 1 ? '' : 's'}`;
      const priority = days < 0 ? 'High' : days <= 1 ? 'Medium' : 'Low';
      return { priority, action: `Follow up on ${d.title}`, contact: contactName(d), urgency };
    });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <main
      className="min-h-screen w-full px-4 sm:px-6 lg:px-8 py-8 pt-24 max-w-7xl mx-auto bg-white dark:bg-gray-900"
      style={{ backgroundColor: isDark ? '#111827' : '#ffffff' }}
    >
      <div className="space-y-8">
        <DashboardHeader
          title="Live Deal Analysis"
          subtitle="Real-time deal intelligence and opportunity insights"
          actions={
            <div className="flex items-center gap-2">
              {analysis && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                  <Sparkles className="h-3 w-3 mr-1" />
                  AI-Powered
                </span>
              )}
              <ModernButton
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={loading || refreshing}
              >
                <RefreshCw
                  className={`h-4 w-4 mr-2 ${loading || refreshing ? 'animate-spin' : ''}`}
                />
                Refresh
              </ModernButton>
            </div>
          }
        />

        {/* Live Deal KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 shadow-lg">
                <Circle className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-red-400">
                <Activity className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">Live</span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {activeDeals.length}
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                Active Deals
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-green-400">
                <ArrowUpRight className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">Hot</span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {Array.isArray(hotDeals) ? hotDeals.length : hotDeals}
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>Hot Deals</p>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 shadow-lg">
                <Eye className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-yellow-400">
                <Clock className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">Watch</span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {Array.isArray(warmDeals) ? warmDeals.length : warmDeals}
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>Warm Deals</p>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div className="flex items-center text-blue-400">
                <Zap className="h-4 w-4 mr-1" />
                <span className="text-sm font-medium">Action</span>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {Array.isArray(coldDeals) ? coldDeals.length : coldDeals}
              </h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                Needs Attention
              </p>
            </div>
          </GlassCard>
        </div>

        {/* AI Immediate Actions */}
        {immediateActions.length > 0 && (
          <GlassCard className="p-8 border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-6">
              <h2
                className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}
              >
                <Sparkles className="h-5 w-5 mr-2 text-purple-500" />
                AI-Recommended Immediate Actions
              </h2>
            </div>
            <div className="space-y-3">
              {immediateActions.map((action: string, index: number) => (
                <div
                  key={index}
                  className={`flex items-center p-3 rounded-lg ${isDark ? 'bg-purple-900/20 border border-purple-800' : 'bg-purple-50 border border-purple-200'}`}
                >
                  <Zap className="h-4 w-4 text-purple-500 mr-3 flex-shrink-0" />
                  <span className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                    {action}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Deal Temperature Analysis */}
        <GlassCard className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2
              className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}
            >
              <Activity className="h-5 w-5 mr-2 text-red-500" />
              Deal Temperature Analysis
            </h2>
            <ModernButton variant="glass" size="sm">
              <Circle className="h-4 w-4 mr-2" />
              Real-time
            </ModernButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
              className={`p-6 rounded-xl ${isDark ? 'bg-green-900/20 border border-green-800' : 'bg-green-50 border border-green-200'}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  🔥 Hot Deals
                </h3>
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                {Array.isArray(hotDeals) ? hotDeals.length : hotDeals} deals
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {formatCurrency(
                  Array.isArray(hotDeals)
                    ? hotDeals.reduce((sum: number, deal: any) => sum + (deal.value || 0), 0)
                    : 0
                )}{' '}
                value
              </p>
            </div>

            <div
              className={`p-6 rounded-xl ${isDark ? 'bg-yellow-900/20 border border-yellow-800' : 'bg-yellow-50 border border-yellow-200'}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  🌡️ Warm Deals
                </h3>
                <Eye className="h-5 w-5 text-yellow-500" />
              </div>
              <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                {Array.isArray(warmDeals) ? warmDeals.length : warmDeals} deals
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {formatCurrency(
                  Array.isArray(warmDeals)
                    ? warmDeals.reduce((sum: number, deal: any) => sum + (deal.value || 0), 0)
                    : 0
                )}{' '}
                value
              </p>
            </div>

            <div
              className={`p-6 rounded-xl ${isDark ? 'bg-blue-900/20 border border-blue-800' : 'bg-blue-50 border border-blue-200'}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  ❄️ Cold Deals
                </h3>
                <AlertTriangle className="h-5 w-5 text-blue-500" />
              </div>
              <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
                {Array.isArray(coldDeals) ? coldDeals.length : coldDeals} deals
              </p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {formatCurrency(
                  Array.isArray(coldDeals)
                    ? coldDeals.reduce((sum: number, deal: any) => sum + (deal.value || 0), 0)
                    : 0
                )}{' '}
                value
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Live Deal Activity Feed */}
        <GlassCard className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2
              className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}
            >
              <Circle className="h-5 w-5 mr-2 text-green-500" />
              Live Deal Activity Feed
            </h2>
            <ModernButton variant="outline" size="sm">
              View All Activity
            </ModernButton>
          </div>

          <div className="space-y-4">
            {activityFeed.length > 0
              ? activityFeed.slice(0, 6).map((item: any, index: number) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-4 rounded-xl ${isDark ? 'bg-white/5 hover:bg-white/10 border border-white/10' : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'} transition-all duration-200 cursor-pointer`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${item.priority === 'high' ? 'bg-red-500 animate-pulse' : item.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`}
                      />
                      <Avatar size="sm" fallback={getInitials(item.title || 'UN')} />
                      <div>
                        <p
                          className={`font-medium text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}
                        >
                          {item.title}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          {item.activity || item.timestamp || 'Recent activity'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              : activeDeals.slice(0, 6).map((deal) => (
                  <div
                    key={deal.id}
                    className={`flex items-center justify-between p-4 rounded-xl ${isDark ? 'bg-white/5 hover:bg-white/10 border border-white/10' : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'} transition-all duration-200 cursor-pointer`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${deal.probability > 70 ? 'bg-green-500 animate-pulse' : deal.probability >= 40 ? 'bg-yellow-500' : 'bg-blue-500'}`}
                      />
                      <Avatar size="sm" fallback={getInitials((deal as any).contactName || 'UN')} />
                      <div>
                        <p
                          className={`font-medium text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}
                        >
                          {deal.title}
                        </p>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          {contactName(deal)} • Last updated: {sinceLabel(deal.updatedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {formatCurrency(deal.value)}
                      </p>
                      <div className="flex items-center space-x-2">
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${deal.probability > 70 ? 'bg-green-100 text-green-800' : deal.probability >= 40 ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}
                        >
                          {deal.probability}% prob
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </GlassCard>

        {/* Real-time Engagement Insights */}
        <GlassCard className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2
              className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}
            >
              <BarChart3 className="h-5 w-5 mr-2 text-purple-500" />
              Pipeline Engagement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {engagementMetrics.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {item.value}
                </p>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.metric}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Action Items */}
        <GlassCard className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2
              className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} flex items-center`}
            >
              <Target className="h-5 w-5 mr-2 text-orange-500" />
              Immediate Action Items
            </h2>
          </div>

          <div className="space-y-4">
            {actionItems.length === 0 && (
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                No follow-ups scheduled on open deals.
              </p>
            )}
            {actionItems.map((item, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-xl ${isDark ? 'bg-white/5 border border-white/10' : 'bg-gray-50 border border-gray-200'}`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-2 h-8 rounded-full ${item.priority === 'High' ? 'bg-red-500' : item.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`}
                  />
                  <div>
                    <p className={`font-medium text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {item.action}
                    </p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      Contact: {item.contact}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${item.priority === 'High' ? 'bg-red-100 text-red-800' : item.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}
                  >
                    {item.urgency}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </main>
  );
};

export default LiveDealAnalysis;
