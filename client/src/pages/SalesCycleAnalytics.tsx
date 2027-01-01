import React from 'react';
import PageLayout from '../components/PageLayout';
import { useTheme } from '../contexts/ThemeContext';
import { useDealStore } from '../store/dealStore';
import { useContactStore } from '../hooks/useContactStore';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import Avatar from '../components/ui/Avatar';
import {
  Clock,
  TrendingUp,
  BarChart3,
  Calendar,
  Target,
  Users,
  Activity,
  Timer,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

const SalesCycleAnalytics: React.FC = () => {
  const { isDark } = useTheme();
  const { deals } = useDealStore();
  const { contacts } = useContactStore();

  // Calculate sales cycle metrics
  const dealsArray = Object.values(deals);
  const closedDeals = dealsArray.filter((d) =>
    ['closed-won', 'closed-lost'].includes(d.stage.id)
  );
  const activeDeals = dealsArray.filter(
    (d) => !['closed-won', 'closed-lost'].includes(d.stage.id)
  );

  // Calculate average cycle times
  const avgCycleTime =
    closedDeals.length > 0
      ? closedDeals.reduce((sum, deal) => {
          const days = Math.floor(
            (new Date(deal.updatedAt).getTime() - new Date(deal.createdAt).getTime()) /
              (1000 * 60 * 60 * 24)
          );
          return sum + days;
        }, 0) / closedDeals.length
      : 0;

  const avgActiveAge =
    activeDeals.length > 0
      ? activeDeals.reduce((sum, deal) => {
          const days = Math.floor(
            (Date.now() - new Date(deal.createdAt).getTime()) / (1000 * 60 * 60 * 24)
          );
          return sum + days;
        }, 0) / activeDeals.length
      : 0;

  const DAY = 1000 * 60 * 60 * 24;
  const cycleDays = (deal: any) =>
    Math.max(0, (new Date(deal.actualCloseDate || deal.closedAt || deal.updatedAt).getTime() - new Date(deal.createdAt).getTime()) / DAY);

  // Deals created in the last 7 days
  const newThisWeek = dealsArray.filter((d) => Date.now() - new Date(d.createdAt).getTime() <= 7 * DAY).length;

  // Sales velocity = open deals × average won value × win rate ÷ average cycle length ($ per day)
  const wonDealsList = closedDeals.filter((d) => d.stage.id === 'closed-won');
  const winRate = closedDeals.length > 0 ? wonDealsList.length / closedDeals.length : 0;
  const avgWonValue = wonDealsList.length > 0 ? wonDealsList.reduce((s, d) => s + d.value, 0) / wonDealsList.length : 0;
  const salesVelocity = avgCycleTime > 0 ? (activeDeals.length * avgWonValue * winRate) / avgCycleTime : null;

  // Contacts with the shortest average cycle on their closed deals
  const topContacts = Object.values(contacts)
    .map((contact) => {
      const contactClosed = closedDeals.filter((d) => String(d.contactId) === String(contact.id));
      const avg = contactClosed.length > 0 ? contactClosed.reduce((s, d) => s + cycleDays(d), 0) / contactClosed.length : null;
      return { contact, avg };
    })
    .filter((c) => c.avg !== null)
    .sort((a, b) => (a.avg as number) - (b.avg as number))
    .slice(0, 6);

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Get contact info from contactId
  const getContactInfo = (contactId: number | string | null) => {
    if (!contactId) return { name: 'Unknown Contact', initials: 'UC' };
    const contact = contacts[contactId];
    if (!contact) return { name: 'Unknown Contact', initials: 'UC' };
    const name = `${contact.firstName} ${contact.lastName}`;
    const initials = `${contact.firstName?.[0] || ''}${contact.lastName?.[0] || ''}`.toUpperCase();
    return { name, initials };
  };

  // Get initials for avatar (for contacts)
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div
      className="min-h-screen w-full px-4 sm:px-6 lg:px-8 py-8 pt-24 bg-white dark:bg-gray-900"
      style={{ backgroundColor: isDark ? '#111827' : '#ffffff' }}
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
              Sales Cycle Analytics
            </h1>
            <p className={`mt-2 ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}>
              Analyze your sales cycle performance and identify optimization opportunities
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900">
              <Clock className="h-3 w-3 mr-1" />
              Cycle Analytics
            </Badge>
          </div>
        </div>

        {/* Cycle Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card
            className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700'}`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle
                className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}
              >
                Avg Cycle Time
              </CardTitle>
              <Timer className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {Math.round(avgCycleTime)} days
              </div>
              <p className="text-xs text-blue-600 flex items-center mt-1 dark:text-blue-400">
                <TrendingUp className="h-3 w-3 mr-1" />
                Across {closedDeals.length} closed deals
              </p>
            </CardContent>
          </Card>

          <Card
            className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700'}`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle
                className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}
              >
                Active Deal Age
              </CardTitle>
              <Calendar className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {Math.round(avgActiveAge)} days
              </div>
              <p className="text-xs text-green-600 flex items-center mt-1 dark:text-green-400">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                Across {activeDeals.length} open deals
              </p>
            </CardContent>
          </Card>

          <Card
            className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700'}`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle
                className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}
              >
                Deals in Motion
              </CardTitle>
              <Activity className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {activeDeals.length}
              </div>
              <p className="text-xs text-purple-600 flex items-center mt-1 dark:text-purple-400">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                {newThisWeek} new this week
              </p>
            </CardContent>
          </Card>

          <Card
            className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700'}`}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle
                className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}`}
              >
                Sales Velocity
              </CardTitle>
              <Target className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {salesVelocity !== null
                  ? `${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(salesVelocity)}/day`
                  : '—'}
              </div>
              <p className="text-xs text-orange-600 flex items-center mt-1 dark:text-orange-400">
                <TrendingUp className="h-3 w-3 mr-1" />
                {salesVelocity !== null ? 'Open deals × avg won value × win rate ÷ cycle' : 'Needs closed deals to calculate'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Cycle Stage Analysis */}
        <Card className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700'}`}>
          <CardHeader>
            <CardTitle className={`flex items-center ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
              <BarChart3 className="h-5 w-5 mr-2 text-blue-500" />
              Sales Cycle Stage Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {['Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'].map((stage, index) => {
                const stageDeals = dealsArray.filter((d) =>
                  d.stage.name.toLowerCase() === stage.toLowerCase()
                );
                // Days deals have spent in this stage (daysInStage, else days since last update)
                const stageAges = stageDeals.map((d) =>
                  typeof d.daysInStage === 'number'
                    ? d.daysInStage
                    : Math.max(0, (Date.now() - new Date(d.updatedAt).getTime()) / DAY)
                );
                const avgStageTime =
                  stageAges.length > 0 ? `${Math.round(stageAges.reduce((a, b) => a + b, 0) / stageAges.length)} days` : '—';

                return (
                  <div
                    key={stage}
                    className={`p-4 rounded-lg ${
                      isDark ? 'bg-gray-700' : 'bg-gray-50 dark:bg-gray-950'
                    } border ${isDark ? 'border-gray-600' : 'border-gray-200 dark:border-gray-700'}`}
                  >
                    <div
                      className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'} mb-2`}
                    >
                      {stage}
                    </div>
                    <div
                      className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'} mb-1`}
                    >
                      {stageDeals.length} deals
                    </div>
                    <div className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-500 dark:text-gray-300'}`}>
                      Avg in stage: {avgStageTime}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top Performing Contacts */}
        <Card className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700'}`}>
          <CardHeader>
            <CardTitle className={`flex items-center ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
              <Users className="h-5 w-5 mr-2 text-green-500" />
              Fastest Cycle Contacts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {topContacts.length === 0 && (
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-500 dark:text-gray-300'}`}>No contacts with closed deals yet.</p>
              )}
              {topContacts.map(({ contact, avg }) => (
                <div
                  key={contact.id}
                  className={`flex items-center space-x-3 p-4 rounded-lg ${
                    isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100 dark:bg-gray-950'
                  } transition-colors cursor-pointer`}
                >
                  <Avatar src={contact.avatarSrc} size="md" fallback={getInitials(contact.name)} />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`font-medium text-sm truncate ${
                        isDark ? 'text-white' : 'text-gray-900 dark:text-white'
                      }`}
                    >
                      {contact.name}
                    </p>
                    <p className={`text-sm truncate ${isDark ? 'text-gray-300' : 'text-gray-500 dark:text-gray-300'}`}>
                      {contact.company || 'No company'}
                    </p>
                    <div className="flex items-center mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {Math.round(avg as number)} day avg
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Deals Timeline */}
        <Card className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700'}`}>
          <CardHeader>
            <CardTitle className={`flex items-center ${isDark ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
              <Clock className="h-5 w-5 mr-2 text-purple-500" />
              Active Deals Timeline
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeDeals.slice(0, 5).map((deal) => {
              const daysActive = Math.floor(
                (Date.now() - new Date(deal.createdAt).getTime()) / (1000 * 60 * 60 * 24)
              );
              return (
                <div key={deal.id} className="flex items-center space-x-3">
                  <Avatar size="sm" fallback={getContactInfo(deal.contactId).initials} />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`font-medium text-sm truncate ${
                        isDark ? 'text-white' : 'text-gray-900 dark:text-white'
                      }`}
                    >
                      {deal.title}
                    </p>
                    <p className={`text-sm truncate ${isDark ? 'text-gray-300' : 'text-gray-500 dark:text-gray-300'}`}>
                      {getContactInfo(deal.contactId).name} • {formatCurrency(deal.value)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        daysActive < 30
                          ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-300 dark:border-green-900'
                          : daysActive < 60
                            ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/40 dark:text-yellow-300 dark:border-yellow-900'
                            : 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900'
                      }`}
                    >
                      {daysActive} days active
                    </Badge>
                    <span className={`text-xs ${isDark ? 'text-gray-300' : 'text-gray-500 dark:text-gray-300'}`}>
                      {deal.stage.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SalesCycleAnalytics;
