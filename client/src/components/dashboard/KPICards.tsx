import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Award,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useNavigation } from '../../contexts/NavigationContext';
import { useDealStore } from '../../store/dealStore';
import { useContactStore } from '../../store/contactStore';
import Avatar from '../ui/Avatar';
import { getInitials } from '../../utils/avatars';
import { dealPeriodChanges, formatChange } from '../../utils/periodTrend';

interface KPIMetric {
  title: string;
  value: string;
  change: number;
  changeType: 'increase' | 'decrease';
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  relatedContacts?: Array<{ id: string; name: string; avatar?: string; avatarSrc?: string }>;
}

const KPICards: React.FC = () => {
  const { isDark } = useTheme();
  const { navigateToFeature } = useNavigation();
  const { deals } = useDealStore();
  const { contacts } = useContactStore();

  // Get active deals with their contacts
  const getActiveDealsWithContacts = () => {
    const activeDeals = Object.values(deals).filter(
      (deal) => deal.stage.id !== 'closed-won' && deal.stage.id !== 'closed-lost'
    );

    return activeDeals
      .map((deal) => ({
        ...deal,
        contact: contacts[deal.contactId],
      }))
      .filter((deal) => deal.contact); // Only include deals with valid contacts
  };

  // Get won deals with their contacts
  const getWonDealsWithContacts = () => {
    const wonDeals = Object.values(deals).filter((deal) => deal.stage.id === 'closed-won');

    return wonDeals
      .map((deal) => ({
        ...deal,
        contact: contacts[deal.contactId],
      }))
      .filter((deal) => deal.contact); // Only include deals with valid contacts
  };

  const activeDealsWithContacts = getActiveDealsWithContacts();
  const wonDealsWithContacts = getWonDealsWithContacts();

  // Calculate metrics
  const calculateMetrics = () => {
    const dealsArray = Object.values(deals);
    let totalActiveDeals = 0;
    let totalValue = 0;
    let wonValue = 0;

    dealsArray.forEach((deal) => {
      if (deal.stage.id !== 'closed-won' && deal.stage.id !== 'closed-lost') {
        totalActiveDeals++;
        totalValue += deal.value;
      }

      if (deal.stage.id === 'closed-won') {
        wonValue += deal.value;
      }
    });

    return {
      totalActiveDeals,
      totalValue,
      avgDealSize: totalActiveDeals > 0 ? totalValue / totalActiveDeals : 0,
      wonDeals: Object.values(deals).filter((d) => d.stage.id === 'closed-won').length,
    };
  };

  const metrics = calculateMetrics();
  // Last 30 days vs the previous 30, from real timestamps; null hides the badge
  const changes = dealPeriodChanges(Object.values(deals));

  // Format currency values
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Render avatar stack component
  const renderAvatarStack = (deals: any[], maxAvatars: number = 3) => {
    const displayDeals = deals.slice(0, maxAvatars);
    const extraCount = Math.max(0, deals.length - maxAvatars);

    return (
      <div className="flex items-center space-x-1">
        <div className="flex -space-x-2">
          {displayDeals.map((deal, index) => (
            <div key={deal.id} className="relative" style={{ zIndex: maxAvatars - index }}>
              <Avatar
                src={deal.contact.avatarSrc || deal.contact.avatar}
                alt={deal.contact.name}
                size="sm"
                fallback={getInitials(deal.contact.name)}
                className="shadow-sm"
              />
            </div>
          ))}
          {extraCount > 0 && (
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shadow-sm ${
                isDark ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
              }`}
            >
              +{extraCount}
            </div>
          )}
        </div>
        <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
          {deals.length}
        </span>
      </div>
    );
  };

  const kpis = [
    {
      title: 'Active Deals',
      value: metrics.totalActiveDeals.toString(),
      change: formatChange(changes.newDeals),
      icon: Target,
      color: 'from-blue-500 to-cyan-500',
      feature: 'pipeline-section',
      renderContent: () =>
        activeDealsWithContacts.length > 0 ? (
          renderAvatarStack(activeDealsWithContacts)
        ) : (
          <h3
            className={`text-2xl font-bold ${isDark ? 'text-white group-hover:text-green-400' : 'text-gray-900 group-hover:text-green-600 dark:text-white'} transition-colors`}
          >
            {metrics.totalActiveDeals}
          </h3>
        ),
    },
    {
      title: 'Pipeline Value',
      value: formatCurrency(metrics.totalValue),
      change: formatChange(changes.newPipelineValue),
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      feature: 'pipeline-section',
      renderContent: () => (
        <h3
          className={`text-2xl font-bold ${isDark ? 'text-white group-hover:text-green-400' : 'text-gray-900 group-hover:text-green-600 dark:text-white'} transition-colors`}
        >
          {formatCurrency(metrics.totalValue)}
        </h3>
      ),
    },
    {
      title: 'Won Deals',
      value: metrics.wonDeals.toString(),
      change: formatChange(changes.wonDeals),
      icon: Award,
      color: 'from-purple-500 to-pink-500',
      feature: 'pipeline-section',
      renderContent: () =>
        wonDealsWithContacts.length > 0 ? (
          renderAvatarStack(wonDealsWithContacts)
        ) : (
          <h3
            className={`text-2xl font-bold ${isDark ? 'text-white group-hover:text-green-400' : 'text-gray-900 group-hover:text-green-600 dark:text-white'} transition-colors`}
          >
            {metrics.wonDeals}
          </h3>
        ),
    },
    {
      title: 'Avg Deal Size',
      value: formatCurrency(metrics.avgDealSize),
      change: formatChange(changes.avgNewDealSize),
      icon: BarChart3,
      color: 'from-orange-500 to-red-500',
      feature: 'analytics-section',
      renderContent: () => (
        <h3
          className={`text-2xl font-bold ${isDark ? 'text-white group-hover:text-green-400' : 'text-gray-900 group-hover:text-green-600 dark:text-white'} transition-colors`}
        >
          {formatCurrency(metrics.avgDealSize)}
        </h3>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {kpis.map((kpi, index) => (
        <div
          key={index}
          onClick={() => navigateToFeature(kpi.feature)}
          className={`${isDark ? 'bg-white/5' : 'bg-white dark:bg-gray-900'} backdrop-blur-xl rounded-2xl p-6 hover:${isDark ? 'bg-white/10' : 'bg-gray-50 dark:bg-gray-950'} transition-all duration-300 group`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl bg-gradient-to-r ${kpi.color} shadow-lg`}>
              <kpi.icon className="h-6 w-6 text-white" />
            </div>
            {kpi.change && (
              <div
                title="Last 30 days vs the previous 30 days, by deal created / closed date"
                className={`flex items-center ${kpi.change.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}
              >
                {kpi.change.trend === 'up' ? (
                  <ArrowUpRight className="h-4 w-4 mr-1" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 mr-1" />
                )}
                <span className="text-sm font-medium">{kpi.change.text}</span>
              </div>
            )}
          </div>
          <div className="space-y-3">
            {kpi.renderContent && <div>{kpi.renderContent()}</div>}
            <p className={`${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'} text-sm`}>{kpi.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;
