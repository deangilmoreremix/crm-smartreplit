import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { useTheme } from '../contexts/ThemeContext';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import CommunicationDashboard from '../components/CommunicationDashboard';
import GlassCard from '../components/GlassCard';
import { gpt5Communication } from '../services/gpt5CommunicationService';
import {
  DollarSign,
  FileText,
  Send,
  Download,
  Eye,
  Plus,
  TrendingUp,
  BarChart3,
  Settings,
  Sparkles,
  Calendar,
  Users,
  CreditCard,
  Receipt,
  AlertCircle,
  CheckCircle,
  Clock,
  Target,
} from 'lucide-react';

interface Invoice {
  id: string;
  invoiceNumber: string;
  clientName: string;
  clientEmail: string;
  amount: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  dueDate: string;
  createdDate: string;
  notes?: string;
  currency?: string;
  items: InvoiceItem[];
  gpt5Optimization?: {
    suggestedAmount: number;
    confidence: number;
    reasoning: string;
  };
}

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface BillingStats {
  totalRevenue: number;
  pendingInvoices: number;
  paidInvoices: number;
  overdueInvoices: number;
  averageInvoiceValue: number;
  collectionRate: number;
  monthlyGrowth: number | null;
  averagePaymentDays?: number | null;
}

export default function InvoicingDashboard() {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('invoices');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedAmount, setOptimizedAmount] = useState<number | null>(null);
  const [clientIndustry, setClientIndustry] = useState('technology');
  const [daysOverdue, setDaysOverdue] = useState('30');
  const [currency, setCurrency] = useState('usd');
  const [paymentTerms, setPaymentTerms] = useState('net30');
  const [autoReminders, setAutoReminders] = useState('enabled');
  const [lateFeePolicy, setLateFeePolicy] = useState('percentage');

  const { data: invoices = [], isLoading: invoicesLoading } = useQuery<Invoice[]>({
    queryKey: ['/api/invoices'],
    refetchInterval: 30000,
  });

  const { data: stats, isLoading: statsLoading } = useQuery<BillingStats>({
    queryKey: ['/api/invoices/stats'],
    refetchInterval: 30000,
  });

  const queryClient = useQueryClient();
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['/api/invoices'] });
    queryClient.invalidateQueries({ queryKey: ['/api/invoices/stats'] });
  };
  type Line = { description: string; quantity: string; rate: string };
  type Draft = {
    id?: string;
    clientName: string;
    clientEmail: string;
    dueDate: string;
    notes: string;
    lines: Line[];
  };
  const termsDays = (terms: string) => Number(/^net(\d+)$/.exec(terms)?.[1] ?? 30);
  const dueIn = (days: number) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);
  const blankDraft = (): Draft => ({
    clientName: '',
    clientEmail: '',
    dueDate: dueIn(termsDays(paymentTerms)),
    notes: '',
    lines: [{ description: '', quantity: '1', rate: '' }],
  });
  const [draft, setDraft] = useState<Draft>(blankDraft());
  const [formError, setFormError] = useState<string | null>(null);
  const failed = (e: unknown) =>
    setFormError(e instanceof Error ? e.message : 'Something went wrong');
  const openEditor = (d: Draft) => {
    setDraft(d);
    setFormError(null);
    setShowCreateModal(true);
  };
  const templates: Record<string, Line[]> = {
    professional: [{ description: 'Professional services', quantity: '1', rate: '' }],
    modern: [
      { description: 'Project work', quantity: '1', rate: '' },
      { description: 'Expenses', quantity: '1', rate: '' },
    ],
    creative: [
      { description: 'Design and concept', quantity: '1', rate: '' },
      { description: 'Revisions', quantity: '1', rate: '' },
    ],
  };
  const draftTotal = draft.lines.reduce(
    (sum, l) => sum + (Number(l.quantity) || 0) * (Number(l.rate) || 0),
    0
  );

  const saveInvoice = useMutation({
    mutationFn: () => {
      const body = JSON.stringify({
        clientName: draft.clientName,
        clientEmail: draft.clientEmail,
        dueDate: draft.dueDate,
        notes: draft.notes,
        currency,
        items: draft.lines.map((l) => ({
          description: l.description,
          quantity: Number(l.quantity),
          rate: Number(l.rate),
        })),
      });
      return draft.id
        ? apiRequest(`/api/invoices/${draft.id}`, { method: 'PATCH', body })
        : apiRequest('/api/invoices', { method: 'POST', body });
    },
    onSuccess: () => {
      setShowCreateModal(false);
      setSelectedInvoice(null);
      refresh();
    },
    onError: failed,
  });
  const changeStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      apiRequest(`/api/invoices/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    onSuccess: (updated: Invoice) => {
      setSelectedInvoice(updated);
      setFormError(null);
      refresh();
    },
    onError: failed,
  });
  const deleteInvoice = useMutation({
    mutationFn: (id: string) => apiRequest(`/api/invoices/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      setSelectedInvoice(null);
      refresh();
    },
    onError: failed,
  });

  const optimizeInvoiceAmount = async (baseAmount: number, clientInfo: any) => {
    setIsOptimizing(true);
    try {
      const result = await gpt5Communication.optimizeContent(
        `Base amount: $${baseAmount}, Client: ${JSON.stringify(clientInfo)}`,
        'pricing-optimization'
      );
      // Parse the result to extract suggested amount from optimizedContent
      const suggestedMatch = result.optimizedContent.match(/\$?(\d+(?:\.\d{2})?)/);
      if (suggestedMatch) {
        setOptimizedAmount(parseFloat(suggestedMatch[1]));
      }
    } catch (error) {
      console.error('Failed to optimize invoice amount:', error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200';
      case 'sent':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200';
      case 'draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200';
      case 'cancelled':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const actionButtons = [
    <Button
      key="create-invoice"
      onClick={() => openEditor(blankDraft())}
      className="bg-green-600 hover:bg-green-700"
    >
      <Plus className="h-4 w-4 mr-2" />
      Create Invoice
    </Button>,
    <Button
      key="ai-optimize"
      variant="outline"
      onClick={() => optimizeInvoiceAmount(2000, { industry: 'technology', size: 'enterprise' })}
      disabled={isOptimizing}
    >
      <Sparkles className="h-4 w-4 mr-2" />
      {isOptimizing ? 'Optimizing...' : 'AI Price Optimizer'}
    </Button>,
  ];

  const headerStats = stats ? (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
      <div className="text-center">
        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
          ${(stats.totalRevenue ?? 0).toLocaleString()}
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.paidInvoices}</div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Paid Invoices</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{stats.pendingInvoices}</div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Pending</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.overdueInvoices}</div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Overdue</div>
      </div>
    </div>
  ) : null;

  return (
    <CommunicationDashboard
      appName="Smart Billing Intelligence"
      appDescription="AI-powered invoicing with automated pricing optimization, payment tracking, and intelligent collection management"
      actionButtons={actionButtons}
      headerStats={headerStats}
    >
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="ai-tools">AI Tools</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="space-y-6">
          {/* Invoice List */}
          <GlassCard className="p-6">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Recent Invoices
              </CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="space-y-4">
                {invoices.map((invoice) => (
                  <GlassCard
                    key={invoice.id}
                    className="p-4 cursor-pointer hover:border-blue-300"
                    onClick={() => setSelectedInvoice(invoice)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-full ${
                            invoice.status === 'paid'
                              ? 'bg-green-100 dark:bg-green-950/50'
                              : invoice.status === 'sent'
                                ? 'bg-blue-100 dark:bg-blue-950/50'
                                : invoice.status === 'overdue'
                                  ? 'bg-red-100 dark:bg-red-950/50'
                                  : 'bg-yellow-100 dark:bg-yellow-950/50'
                          }`}
                        >
                          <FileText className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-medium">{invoice.invoiceNumber}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {invoice.clientName}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(invoice.status)}>{invoice.status}</Badge>
                        <div className="text-right">
                          <div className="font-semibold">${invoice.amount.toFixed(2)}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-300">
                            Due: {new Date(invoice.dueDate).toLocaleDateString()}
                          </div>
                        </div>
                        {invoice.gpt5Optimization && (
                          <div className="flex items-center gap-1">
                            <Sparkles className="h-4 w-4 text-purple-500" />
                            <span className="text-xs text-purple-600 dark:text-purple-400">AI</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </CardContent>
          </GlassCard>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard className="p-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Revenue Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Total Revenue</span>
                    <span className="font-semibold">
                      ${(stats?.totalRevenue ?? 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Invoice Value</span>
                    <span className="font-semibold">
                      ${(stats?.averageInvoiceValue ?? 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Collection Rate</span>
                    <span className="font-semibold">
                      {Math.round((stats?.collectionRate ?? 0) * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Monthly Growth</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      {stats?.monthlyGrowth == null
                        ? '—'
                        : `${(stats?.monthlyGrowth ?? 0) >= 0 ? '+' : ''}${Math.round((stats?.monthlyGrowth ?? 0) * 100)}%`}
                    </span>
                  </div>
                </div>
              </CardContent>
            </GlassCard>

            <GlassCard className="p-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Payment Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Paid This Month</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">{stats?.paidInvoices ?? 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Pending Payment</span>
                    <span className="font-semibold text-yellow-600 dark:text-yellow-400">
                      {stats?.pendingInvoices ?? 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Overdue</span>
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      {stats?.overdueInvoices ?? 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Payment Time</span>
                    <span className="font-semibold">
                      {stats?.averagePaymentDays == null
                        ? '—'
                        : `${stats.averagePaymentDays.toFixed(1)} days`}
                    </span>
                  </div>
                </div>
              </CardContent>
            </GlassCard>
          </div>
        </TabsContent>

        <TabsContent value="ai-tools" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard className="p-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Price Optimization
                </CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="base-amount">Base Amount</Label>
                    <Input
                      id="base-amount"
                      type="number"
                      placeholder="Enter base amount"
                      defaultValue="2000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="client-industry">Client Industry</Label>
                    <Select value={clientIndustry} onValueChange={setClientIndustry}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="consulting">Consulting</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => optimizeInvoiceAmount(2000, { industry: 'technology' })}
                    disabled={isOptimizing}
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    {isOptimizing ? 'Optimizing...' : 'Optimize Price'}
                  </Button>
                  {optimizedAmount && (
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="text-sm text-green-800 dark:text-green-200">
                        Suggested Amount:{' '}
                        <span className="font-bold">${optimizedAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </GlassCard>

            <GlassCard className="p-6">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Collection Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="overdue-amount">Overdue Amount</Label>
                    <Input id="overdue-amount" type="number" placeholder="Enter overdue amount" />
                  </div>
                  <div>
                    <Label htmlFor="days-overdue">Days Overdue</Label>
                    <Select value={daysOverdue} onValueChange={setDaysOverdue}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7">7 days</SelectItem>
                        <SelectItem value="15">15 days</SelectItem>
                        <SelectItem value="30">30 days</SelectItem>
                        <SelectItem value="60">60 days</SelectItem>
                        <SelectItem value="90">90+ days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full" variant="outline">
                    <Target className="h-4 w-4 mr-2" />
                    Generate Collection Strategy
                  </Button>
                </div>
              </CardContent>
            </GlassCard>
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <GlassCard className="p-6">
            <CardHeader className="px-0 pt-0">
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Invoice Templates
              </CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <GlassCard
                  variant="elevated"
                  className="p-4 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/40"
                  onClick={() => openEditor({ ...blankDraft(), lines: templates.professional })}
                >
                  <div className="text-center">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-medium">Professional</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Clean, corporate design</p>
                  </div>
                </GlassCard>

                <GlassCard
                  variant="elevated"
                  className="p-4 cursor-pointer hover:bg-green-50 dark:hover:bg-green-950/40"
                  onClick={() => openEditor({ ...blankDraft(), lines: templates.modern })}
                >
                  <div className="text-center">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-green-600 dark:text-green-400" />
                    <h3 className="font-medium">Modern</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Contemporary styling</p>
                  </div>
                </GlassCard>

                <GlassCard
                  variant="elevated"
                  className="p-4 cursor-pointer hover:bg-purple-50 dark:hover:bg-purple-950/40"
                  onClick={() => openEditor({ ...blankDraft(), lines: templates.creative })}
                >
                  <div className="text-center">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
                    <h3 className="font-medium">Creative</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Bold, artistic design</p>
                  </div>
                </GlassCard>
              </div>
            </CardContent>
          </GlassCard>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <GlassCard className="p-6">
            <CardHeader className="px-0 pt-0">
              <CardTitle>Invoicing Settings</CardTitle>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Default Currency</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usd">USD ($)</SelectItem>
                      <SelectItem value="eur">EUR (€)</SelectItem>
                      <SelectItem value="gbp">GBP (£)</SelectItem>
                      <SelectItem value="cad">CAD (C$)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Payment Terms</Label>
                  <Select value={paymentTerms} onValueChange={setPaymentTerms}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="net15">Net 15</SelectItem>
                      <SelectItem value="net30">Net 30</SelectItem>
                      <SelectItem value="net45">Net 45</SelectItem>
                      <SelectItem value="net60">Net 60</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Auto-reminders</Label>
                  <Select value={autoReminders} onValueChange={setAutoReminders}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="enabled">Enabled</SelectItem>
                      <SelectItem value="disabled">Disabled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Late Fee Policy</Label>
                  <Select value={lateFeePolicy} onValueChange={setLateFeePolicy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">1.5% per month</SelectItem>
                      <SelectItem value="fixed">$25 per month</SelectItem>
                      <SelectItem value="none">No late fees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </GlassCard>
        </TabsContent>
      </Tabs>

      {/* Invoice Details Modal */}
      {selectedInvoice && (
        <Dialog open={!!selectedInvoice} onOpenChange={() => setSelectedInvoice(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Invoice Details
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Invoice Number
                  </Label>
                  <div className="font-medium">{selectedInvoice.invoiceNumber}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Status
                  </Label>
                  <Badge className={getStatusColor(selectedInvoice.status)}>
                    {selectedInvoice.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Client
                  </Label>
                  <div className="font-medium">{selectedInvoice.clientName}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Amount
                  </Label>
                  <div className="font-medium">${selectedInvoice.amount.toFixed(2)}</div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  Items
                </Label>
                <div className="space-y-2">
                  {selectedInvoice.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded"
                    >
                      <span className="text-sm">{item.description}</span>
                      <span className="text-sm font-medium">${item.amount.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedInvoice.gpt5Optimization && (
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-500" />
                    AI Price Optimization
                  </Label>
                  <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="text-sm text-purple-800 dark:text-purple-200">
                      Suggested Amount:{' '}
                      <span className="font-bold">
                        ${selectedInvoice.gpt5Optimization.suggestedAmount.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-sm text-purple-700 dark:text-purple-300 mt-1">
                      Confidence: {Math.round(selectedInvoice.gpt5Optimization.confidence * 100)}%
                    </div>
                    <div className="text-sm text-purple-700 dark:text-purple-300 mt-1">
                      {selectedInvoice.gpt5Optimization.reasoning}
                    </div>
                  </div>
                </div>
              )}
            </div>
            {formError && (
              <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                {formError}
              </p>
            )}
            <DialogFooter>
              {selectedInvoice.status === 'draft' && (
                <>
                  <Button
                    variant="outline"
                    onClick={() =>
                      openEditor({
                        id: selectedInvoice.id,
                        clientName: selectedInvoice.clientName,
                        clientEmail: selectedInvoice.clientEmail,
                        dueDate: selectedInvoice.dueDate,
                        notes: selectedInvoice.notes ?? '',
                        lines: selectedInvoice.items.map((i) => ({
                          description: i.description,
                          quantity: String(i.quantity),
                          rate: String(i.rate),
                        })),
                      })
                    }
                  >
                    Edit invoice
                  </Button>
                  <Button
                    onClick={() => changeStatus.mutate({ id: selectedInvoice.id, status: 'sent' })}
                  >
                    Mark as sent
                  </Button>
                </>
              )}
              {(selectedInvoice.status === 'sent' || selectedInvoice.status === 'overdue') && (
                <Button
                  onClick={() => changeStatus.mutate({ id: selectedInvoice.id, status: 'paid' })}
                >
                  Mark as paid
                </Button>
              )}
              {selectedInvoice.status !== 'paid' && selectedInvoice.status !== 'cancelled' && (
                <Button
                  variant="outline"
                  onClick={() =>
                    changeStatus.mutate({ id: selectedInvoice.id, status: 'cancelled' })
                  }
                >
                  Cancel invoice
                </Button>
              )}
              {selectedInvoice.status !== 'paid' && (
                <Button variant="outline" onClick={() => deleteInvoice.mutate(selectedInvoice.id)}>
                  Delete invoice
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{draft.id ? 'Edit Invoice' : 'Create Invoice'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2 max-h-[60vh] overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="invoice-client">Client name</Label>
                <Input
                  id="invoice-client"
                  value={draft.clientName}
                  onChange={(e) => setDraft({ ...draft, clientName: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="invoice-email">Client email</Label>
                <Input
                  id="invoice-email"
                  type="email"
                  value={draft.clientEmail}
                  onChange={(e) => setDraft({ ...draft, clientEmail: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="invoice-due">Due date</Label>
                <Input
                  id="invoice-due"
                  type="date"
                  value={draft.dueDate}
                  onChange={(e) => setDraft({ ...draft, dueDate: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Items</Label>
              {draft.lines.map((line, i) => (
                <div key={i} className="grid grid-cols-12 gap-2">
                  <Input
                    className="col-span-6"
                    aria-label={`Item ${i + 1} description`}
                    placeholder="Description"
                    value={line.description}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        lines: draft.lines.map((l, j) =>
                          j === i ? { ...l, description: e.target.value } : l
                        ),
                      })
                    }
                  />
                  <Input
                    className="col-span-2"
                    aria-label={`Item ${i + 1} quantity`}
                    type="number"
                    min="0"
                    step="any"
                    value={line.quantity}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        lines: draft.lines.map((l, j) =>
                          j === i ? { ...l, quantity: e.target.value } : l
                        ),
                      })
                    }
                  />
                  <Input
                    className="col-span-3"
                    aria-label={`Item ${i + 1} rate`}
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Rate"
                    value={line.rate}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        lines: draft.lines.map((l, j) =>
                          j === i ? { ...l, rate: e.target.value } : l
                        ),
                      })
                    }
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="col-span-1"
                    aria-label={`Remove item ${i + 1}`}
                    disabled={draft.lines.length === 1}
                    onClick={() =>
                      setDraft({ ...draft, lines: draft.lines.filter((_, j) => j !== i) })
                    }
                  >
                    ×
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                onClick={() =>
                  setDraft({
                    ...draft,
                    lines: [...draft.lines, { description: '', quantity: '1', rate: '' }],
                  })
                }
              >
                <Plus className="h-4 w-4 mr-2" />
                Add item
              </Button>
              <div className="text-right font-semibold">Total: ${draftTotal.toFixed(2)}</div>
            </div>
            <div>
              <Label htmlFor="invoice-notes">Notes</Label>
              <Textarea
                id="invoice-notes"
                rows={2}
                value={draft.notes}
                onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
              />
            </div>
            {formError && (
              <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                {formError}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button
              onClick={() => saveInvoice.mutate()}
              disabled={!draft.clientName.trim() || saveInvoice.isPending}
            >
              {draft.id ? 'Save changes' : 'Create invoice'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </CommunicationDashboard>
  );
}
