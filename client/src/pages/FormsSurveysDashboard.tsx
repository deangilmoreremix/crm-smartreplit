import React, { useState, useEffect } from 'react';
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
  FileText,
  Plus,
  Eye,
  Edit,
  Trash2,
  Send,
  BarChart3,
  Settings,
  Sparkles,
  CheckCircle,
  Users,
  Calendar,
  Target,
  Zap,
  Activity,
  TrendingUp,
  Copy,
  Download,
  Share,
} from 'lucide-react';

interface Form {
  id: string;
  title: string;
  description: string;
  status: 'draft' | 'published' | 'archived';
  responses: number;
  completionRate: number;
  createdDate: string;
  lastModified: string;
  fields: FormField[];
  gpt5Optimization?: {
    suggestedFields: string[];
    predictedCompletionRate: number;
    engagementScore: number;
  };
}

interface FormField {
  id: string;
  type: 'text' | 'email' | 'select' | 'radio' | 'checkbox' | 'textarea' | 'rating';
  label: string;
  required: boolean;
  options?: string[];
  placeholder?: string;
}

interface SurveyStats {
  totalForms: number;
  activeForms: number;
  totalResponses: number;
  averageCompletionRate: number;
  monthlyGrowth: number | null;
  aiOptimizationScore: number | null; // nothing scores forms yet, so the server sends null
  trends?: { thisWeek: number; lastWeek: number; thisMonth: number; lastMonth: number };
}

export default function FormsSurveysDashboard() {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('forms');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedForm, setSelectedForm] = useState<Form | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [formPurpose, setFormPurpose] = useState('feedback');
  const [formLength, setFormLength] = useState('short');
  const [requiredFields, setRequiredFields] = useState('minimal');
  const [defaultTheme, setDefaultTheme] = useState('modern');
  const [responseStorage, setResponseStorage] = useState('database');
  const [aiOptimization, setAiOptimization] = useState('enabled');
  const [autoSave, setAutoSave] = useState('enabled');

  const { data: forms = [], isLoading: formsLoading } = useQuery<Form[]>({
    queryKey: ['/api/forms'],
    refetchInterval: 30000,
  });

  const { data: stats, isLoading: statsLoading } = useQuery<SurveyStats>({
    queryKey: ['/api/forms/stats'],
    refetchInterval: 30000,
  });

  const queryClient = useQueryClient();
  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['/api/forms'] });
    queryClient.invalidateQueries({ queryKey: ['/api/forms/stats'] });
  };
  const pct = (v: number | null | undefined) => (v == null ? '—' : `${Math.round(v * 100)}%`);
  type Draft = {
    id?: string;
    title: string;
    description: string;
    status: Form['status'];
    fields: FormField[];
  };
  const blankDraft: Draft = { title: '', description: '', status: 'draft', fields: [] };
  const [draft, setDraft] = useState<Draft>(blankDraft);
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const failed = (e: unknown) =>
    setFormError(e instanceof Error ? e.message : 'Something went wrong');

  // Start the editor on a blank form, an existing form, or a template
  const openEditor = (d: Draft) => {
    setDraft(d);
    setFormError(null);
    setShowCreateModal(true);
  };
  const newField = (type: FormField['type'] = 'text'): FormField => ({
    id: `f_${Math.random().toString(36).slice(2, 10)}`,
    type,
    label: '',
    required: false,
    ...(type === 'select' || type === 'radio' || type === 'checkbox' ? { options: [''] } : {}),
  });
  const templates: Record<string, Draft> = {
    feedback: {
      title: 'Customer Feedback',
      description: 'Gather customer satisfaction insights',
      status: 'draft',
      fields: [
        { id: 'rating', type: 'rating', label: 'How satisfied are you?', required: true },
        { id: 'comments', type: 'textarea', label: 'What could we do better?', required: false },
        { id: 'email', type: 'email', label: 'Email (optional)', required: false },
      ],
    },
    event: {
      title: 'Event Registration',
      description: 'Collect attendee information',
      status: 'draft',
      fields: [
        { id: 'name', type: 'text', label: 'Full name', required: true },
        { id: 'email', type: 'email', label: 'Email', required: true },
        {
          id: 'guests',
          type: 'select',
          label: 'Number of guests',
          required: false,
          options: ['0', '1', '2', '3+'],
        },
      ],
    },
    lead: {
      title: 'Lead Generation',
      description: 'Capture prospect information',
      status: 'draft',
      fields: [
        { id: 'name', type: 'text', label: 'Name', required: true },
        { id: 'email', type: 'email', label: 'Work email', required: true },
        { id: 'company', type: 'text', label: 'Company', required: false },
        { id: 'interest', type: 'textarea', label: 'What are you looking for?', required: false },
      ],
    },
  };

  const saveForm = useMutation({
    mutationFn: () => {
      const body = JSON.stringify({
        title: draft.title,
        description: draft.description,
        status: draft.status,
        fields: draft.fields.map((f) => ({
          ...f,
          options: f.options?.map((o) => o.trim()).filter(Boolean),
        })),
      });
      return draft.id
        ? apiRequest(`/api/forms/${draft.id}`, { method: 'PATCH', body })
        : apiRequest('/api/forms', { method: 'POST', body });
    },
    onSuccess: () => {
      setShowCreateModal(false);
      setSelectedForm(null);
      refresh();
    },
    onError: failed,
  });
  const changeStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: Form['status'] }) =>
      apiRequest(`/api/forms/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    onSuccess: (updated: Form) => {
      setSelectedForm(updated);
      refresh();
    },
    onError: failed,
  });
  const duplicateForm = useMutation({
    mutationFn: (id: string) => apiRequest(`/api/forms/${id}/duplicate`, { method: 'POST' }),
    onSuccess: refresh,
    onError: failed,
  });
  const deleteForm = useMutation({
    mutationFn: (id: string) => apiRequest(`/api/forms/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      setSelectedForm(null);
      refresh();
    },
    onError: failed,
  });
  const shareLink = (form: Form) => `${window.location.origin}/f/${form.id}`;

  const optimizeForm = async (form: Form) => {
    setIsOptimizing(true);
    try {
      const result = await gpt5Communication.optimizeContent(
        `Form: ${form.title}, Description: ${form.description}, Fields: ${form.fields.map((f) => f.label).join(', ')}`,
        'form-optimization'
      );
    } catch (error) {
      console.error('Failed to optimize form:', error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200';
      case 'archived':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const actionButtons = [
    <Button
      key="create-form"
      onClick={() => openEditor(blankDraft)}
      className="bg-green-600 hover:bg-green-700"
    >
      <Plus className="h-4 w-4 mr-2" />
      Create Form
    </Button>,
    <Button
      key="ai-optimize"
      variant="outline"
      onClick={() => forms.length > 0 && optimizeForm(forms[0])}
      disabled={isOptimizing || forms.length === 0}
    >
      <Sparkles className="h-4 w-4 mr-2" />
      {isOptimizing ? 'Optimizing...' : 'AI Form Optimizer'}
    </Button>,
  ];

  const headerStats = stats ? (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
      <div className="text-center">
        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.totalForms}</div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Total Forms</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.activeForms}</div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Active Forms</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.totalResponses}</div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Total Responses</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{pct(stats.averageCompletionRate)}</div>
        <div className="text-sm text-gray-600 dark:text-gray-400">Avg Completion</div>
      </div>
    </div>
  ) : null;

  const filteredForms = forms.filter((form) => {
    if (
      searchQuery &&
      !form.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !form.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    if (filterStatus !== 'all' && form.status !== filterStatus) return false;
    return true;
  });

  return (
    <CommunicationDashboard
      appName="Intelligent Form Builder"
      appDescription="AI-powered form creation with smart field suggestions, completion rate optimization, and advanced analytics"
      actionButtons={actionButtons}
      headerStats={headerStats}
    >
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="forms">Forms</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="ai-tools">AI Tools</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="forms" className="space-y-6">
          {/* Search and Filters */}
          <GlassCard className="p-4">
            <div className="flex gap-4 items-center flex-wrap">
              <div className="flex-1 min-w-64">
                <div className="relative">
                  <Input
                    placeholder="Search forms..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-4"
                  />
                </div>
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </GlassCard>

          {/* Forms List */}
          <GlassCard className="p-6">
            <div className="px-0 pt-0 pb-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <FileText className="h-5 w-5" />
                Forms ({filteredForms.length})
              </h3>
            </div>
            <div className="px-0 pb-0">
              <div className="space-y-4">
                {filteredForms.map((form) => (
                  <GlassCard
                    key={form.id}
                    className="p-4 cursor-pointer hover:border-blue-300"
                    onClick={() => setSelectedForm(form)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded-full ${
                            form.status === 'published'
                              ? 'bg-green-100 dark:bg-green-950/50'
                              : form.status === 'draft'
                                ? 'bg-yellow-100 dark:bg-yellow-950/50'
                                : 'bg-gray-100 dark:bg-gray-800'
                          }`}
                        >
                          <FileText className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-medium">{form.title}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {form.description}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-300">
                            {form.responses} responses • {Math.round(form.completionRate * 100)}%
                            completion
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(form.status)}>{form.status}</Badge>
                        <div className="flex gap-1 ml-2">
                          <Button
                            variant="outline"
                            size="sm"
                            aria-label={`View ${form.title}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedForm(form);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            aria-label={`Edit ${form.title}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              openEditor({
                                id: form.id,
                                title: form.title,
                                description: form.description,
                                status: form.status,
                                fields: form.fields,
                              });
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            aria-label={`Duplicate ${form.title}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              duplicateForm.mutate(form.id);
                            }}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                        {form.gpt5Optimization && (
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
            </div>
          </GlassCard>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <GlassCard className="p-6">
            <div className="px-0 pt-0 pb-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <FileText className="h-5 w-5" />
                Form Templates
              </h3>
            </div>
            <div className="px-0 pb-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <GlassCard
                  variant="elevated"
                  className="p-4 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/40"
                  onClick={() => openEditor(templates.feedback)}
                >
                  <div className="text-center">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-medium">Customer Feedback</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Gather customer satisfaction insights</p>
                  </div>
                </GlassCard>

                <GlassCard
                  variant="elevated"
                  className="p-4 cursor-pointer hover:bg-green-50 dark:hover:bg-green-950/40"
                  onClick={() => openEditor(templates.event)}
                >
                  <div className="text-center">
                    <Users className="h-8 w-8 mx-auto mb-2 text-green-600 dark:text-green-400" />
                    <h3 className="font-medium">Event Registration</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Collect attendee information</p>
                  </div>
                </GlassCard>

                <GlassCard
                  variant="elevated"
                  className="p-4 cursor-pointer hover:bg-purple-50 dark:hover:bg-purple-950/40"
                  onClick={() => openEditor(templates.lead)}
                >
                  <div className="text-center">
                    <Target className="h-8 w-8 mx-auto mb-2 text-purple-600 dark:text-purple-400" />
                    <h3 className="font-medium">Lead Generation</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Capture prospect information</p>
                  </div>
                </GlassCard>
              </div>
            </div>
          </GlassCard>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard className="p-6">
              <div className="px-0 pt-0 pb-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <BarChart3 className="h-5 w-5" />
                  Form Performance
                </h3>
              </div>
              <div className="px-0 pb-0">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Responses per Form</span>
                    <span className="font-semibold">
                      {stats && stats.totalForms > 0
                        ? (stats.totalResponses / stats.totalForms).toFixed(1)
                        : '—'}
                    </span>
                  </div>
                  <Progress
                    value={
                      stats && stats.totalForms > 0
                        ? Math.min(100, stats.totalResponses / stats.totalForms)
                        : 0
                    }
                    className="h-2"
                  />

                  <div className="flex justify-between items-center">
                    <span className="text-sm">AI Optimization Score</span>
                    <span className="font-semibold">{pct(stats?.aiOptimizationScore)}</span>
                  </div>
                  <Progress value={(stats?.aiOptimizationScore ?? 0) * 100} className="h-2" />

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Monthly Growth</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      {stats?.monthlyGrowth == null
                        ? '—'
                        : `${stats.monthlyGrowth >= 0 ? '+' : ''}${Math.round(stats.monthlyGrowth * 100)}%`}
                    </span>
                  </div>
                  <Progress
                    value={Math.max(0, (stats?.monthlyGrowth ?? 0) * 100)}
                    className="h-2"
                  />
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="px-0 pt-0 pb-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <TrendingUp className="h-5 w-5" />
                  Response Trends
                </h3>
              </div>
              <div className="px-0 pb-0">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">This Week</span>
                    <span className="font-semibold">{stats?.trends?.thisWeek ?? 0} responses</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Last Week</span>
                    <span className="font-semibold">{stats?.trends?.lastWeek ?? 0} responses</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">This Month</span>
                    <span className="font-semibold">{stats?.trends?.thisMonth ?? 0} responses</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Last Month</span>
                    <span className="font-semibold">{stats?.trends?.lastMonth ?? 0} responses</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </TabsContent>

        <TabsContent value="ai-tools" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard className="p-6">
              <div className="px-0 pt-0 pb-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <Sparkles className="h-5 w-5" />
                  Form Optimization
                </h3>
              </div>
              <div className="px-0 pb-0">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="form-purpose">Form Purpose</Label>
                    <Select value={formPurpose} onValueChange={setFormPurpose}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="feedback">Customer Feedback</SelectItem>
                        <SelectItem value="registration">Event Registration</SelectItem>
                        <SelectItem value="lead">Lead Generation</SelectItem>
                        <SelectItem value="survey">Survey</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="target-audience">Target Audience</Label>
                    <Textarea
                      id="target-audience"
                      placeholder="Describe your target audience..."
                      rows={3}
                    />
                  </div>
                  <Button className="w-full">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Optimize Form Structure
                  </Button>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="px-0 pt-0 pb-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <Target className="h-5 w-5" />
                  Completion Rate Predictor
                </h3>
              </div>
              <div className="px-0 pb-0">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="form-length">Form Length</Label>
                    <Select value={formLength} onValueChange={setFormLength}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">Short (3-5 fields)</SelectItem>
                        <SelectItem value="medium">Medium (6-10 fields)</SelectItem>
                        <SelectItem value="long">Long (10+ fields)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="required-fields">Required Fields</Label>
                    <Select value={requiredFields} onValueChange={setRequiredFields}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minimal">Minimal</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="extensive">Extensive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full" variant="outline">
                    <Target className="h-4 w-4 mr-2" />
                    Predict Completion Rate
                  </Button>
                </div>
              </div>
            </GlassCard>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <GlassCard className="p-6">
            <div className="border-b pb-4 mb-4">
              <h3 className="text-lg font-semibold">Form Builder Settings</h3>
            </div>
            <div className="px-0 pb-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Default Theme</Label>
                  <Select value={defaultTheme} onValueChange={setDefaultTheme}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="modern">Modern</SelectItem>
                      <SelectItem value="classic">Classic</SelectItem>
                      <SelectItem value="minimal">Minimal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Response Storage</Label>
                  <Select value={responseStorage} onValueChange={setResponseStorage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="database">Database</SelectItem>
                      <SelectItem value="spreadsheet">Google Sheets</SelectItem>
                      <SelectItem value="email">Email Notifications</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>AI Optimization</Label>
                  <Select value={aiOptimization} onValueChange={setAiOptimization}>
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
                  <Label>Auto-save</Label>
                  <Select value={autoSave} onValueChange={setAutoSave}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="enabled">Enabled</SelectItem>
                      <SelectItem value="disabled">Disabled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </GlassCard>
        </TabsContent>
      </Tabs>

      {/* Form Details Modal */}
      {selectedForm && (
        <Dialog open={!!selectedForm} onOpenChange={() => setSelectedForm(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Form Details
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Title
                  </Label>
                  <div className="font-medium">{selectedForm.title}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Status
                  </Label>
                  <Badge className={getStatusColor(selectedForm.status)}>
                    {selectedForm.status}
                  </Badge>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Responses
                  </Label>
                  <div className="font-medium">{selectedForm.responses}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    Completion Rate
                  </Label>
                  <div className="font-medium">
                    {Math.round(selectedForm.completionRate * 100)}%
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  Description
                </Label>
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  {selectedForm.description}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                  Form Fields
                </Label>
                <div className="space-y-2">
                  {selectedForm.fields.map((field) => (
                    <div
                      key={field.id}
                      className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-800 rounded"
                    >
                      <span className="text-sm">{field.label}</span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs">
                          {field.type}
                        </Badge>
                        {field.required && (
                          <Badge variant="secondary" className="text-xs">
                            Required
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {selectedForm.status === 'published' && (
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Share link
                  </Label>
                  <div className="flex gap-2">
                    <Input readOnly value={shareLink(selectedForm)} aria-label="Share link" />
                    <Button
                      variant="outline"
                      onClick={() => {
                        navigator.clipboard?.writeText(shareLink(selectedForm));
                        setCopied(true);
                      }}
                    >
                      {copied ? 'Copied' : 'Copy link'}
                    </Button>
                  </div>
                </div>
              )}

              {selectedForm.gpt5Optimization && (
                <div>
                  <Label className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-purple-500" />
                    AI Optimization Insights
                  </Label>
                  <div className="space-y-3">
                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <div className="text-sm text-purple-800 dark:text-purple-200">
                        <strong>Predicted Completion Rate:</strong>{' '}
                        {Math.round(selectedForm.gpt5Optimization.predictedCompletionRate * 100)}%
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Suggested Additional Fields:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedForm.gpt5Optimization.suggestedFields.map((field, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {field}
                          </Badge>
                        ))}
                      </div>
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
              {selectedForm.status !== 'published' && (
                <Button
                  onClick={() => changeStatus.mutate({ id: selectedForm.id, status: 'published' })}
                >
                  Publish
                </Button>
              )}
              {selectedForm.status === 'published' && (
                <Button
                  variant="outline"
                  onClick={() => changeStatus.mutate({ id: selectedForm.id, status: 'archived' })}
                >
                  Archive
                </Button>
              )}
              <Button variant="outline" onClick={() => deleteForm.mutate(selectedForm.id)}>
                Delete form
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{draft.id ? 'Edit Form' : 'Create Form'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2 max-h-[60vh] overflow-y-auto">
            <div>
              <Label htmlFor="form-title">Title</Label>
              <Input
                id="form-title"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="form-description">Description</Label>
              <Textarea
                id="form-description"
                rows={2}
                value={draft.description}
                onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              />
            </div>
            <div>
              <Label>Status</Label>
              <Select
                value={draft.status}
                onValueChange={(v) => setDraft({ ...draft, status: v as Form['status'] })}
              >
                <SelectTrigger aria-label="Form status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-3">
              <Label>Fields</Label>
              {draft.fields.map((field, i) => (
                <div key={field.id} className="rounded border p-3 space-y-2">
                  <div className="flex gap-2">
                    <Input
                      aria-label={`Field ${i + 1} label`}
                      placeholder="Question"
                      value={field.label}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          fields: draft.fields.map((f, j) =>
                            j === i ? { ...f, label: e.target.value } : f
                          ),
                        })
                      }
                    />
                    <Select
                      value={field.type}
                      onValueChange={(v) =>
                        setDraft({
                          ...draft,
                          fields: draft.fields.map((f, j) =>
                            j === i
                              ? {
                                  ...newField(v as FormField['type']),
                                  id: f.id,
                                  label: f.label,
                                  required: f.required,
                                }
                              : f
                          ),
                        })
                      }
                    >
                      <SelectTrigger className="w-36" aria-label={`Field ${i + 1} type`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['text', 'email', 'textarea', 'select', 'radio', 'checkbox', 'rating'].map(
                          (t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  {field.options && (
                    <Input
                      aria-label={`Field ${i + 1} options`}
                      placeholder="Options, separated by commas"
                      value={field.options.join(', ')}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          fields: draft.fields.map((f, j) =>
                            j === i
                              ? {
                                  ...f,
                                  options: e.target.value.split(',').map((o) => o.trimStart()),
                                }
                              : f
                          ),
                        })
                      }
                    />
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={field.required}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            fields: draft.fields.map((f, j) =>
                              j === i ? { ...f, required: e.target.checked } : f
                            ),
                          })
                        }
                      />
                      Required
                    </label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setDraft({ ...draft, fields: draft.fields.filter((_, j) => j !== i) })
                      }
                    >
                      Remove field
                    </Button>
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                onClick={() => setDraft({ ...draft, fields: [...draft.fields, newField()] })}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add field
              </Button>
            </div>
            {formError && (
              <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                {formError}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button
              onClick={() => saveForm.mutate()}
              disabled={!draft.title.trim() || saveForm.isPending}
            >
              {draft.id ? 'Save changes' : 'Create form'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </CommunicationDashboard>
  );
}
