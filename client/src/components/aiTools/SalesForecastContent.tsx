import React, { useState } from 'react';
import * as edgeFunctionService from '../../services/edgeFunctionService';
import { copyToClipboard, saveToFile, generateFilename } from '../../services/openaiStreamService';
import AIToolContent from '../shared/AIToolContent';
import { useDealStore } from '../../store/dealStore';
import { BarChart3, PieChart, Copy, Check, Save, AlertCircle } from 'lucide-react';

const MAX_DEALS = 50;

const toTime = (v: any) => {
  const t = v ? new Date(v).getTime() : 0;
  return Number.isNaN(t) ? 0 : t;
};

const SalesForecastContent: React.FC = () => {
  const { deals: dealsRaw } = useDealStore();
  // The user's real deals, most recently updated first, capped to keep the AI payload small
  const allDeals = Object.values(dealsRaw || {}) as any[];
  const deals = [...allDeals]
    .sort((a, b) => toTime(b.updatedAt) - toTime(a.updatedAt))
    .slice(0, MAX_DEALS)
    .map((d) => ({
      title: d.title,
      value: Number(d.value) || 0,
      stage: typeof d.stage === 'string' ? d.stage : (d.stage?.name ?? d.stage?.id ?? 'unknown'),
      probability: d.probability,
    }));
  const totalValue = deals.reduce((sum, d) => sum + d.value, 0);
  const weightedValue = deals.reduce(
    (sum, d) => (typeof d.probability === 'number' ? sum + (d.value * d.probability) / 100 : sum),
    0
  );

  const [formData, setFormData] = useState({
    timeframe: 'Q3 2023',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCopy = async () => {
    if (result) {
      const success = await copyToClipboard(result);
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const handleSave = () => {
    if (result) {
      const filename = generateFilename('sales-forecast', 'txt');
      saveToFile(result, filename, 'text/plain');
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (deals.length === 0) return;

    setIsLoading(true);
    setError(null);

    try {
      const resultText = await edgeFunctionService.generateSalesForecast(deals, formData.timeframe);
      setResult(resultText);
    } catch (err) {
      console.error('Error generating sales forecast:', err);
      setError(
        err instanceof Error ? err.message : 'An error occurred while generating the forecast'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 dark:bg-blue-950/40 dark:border-blue-900">
        <div className="flex items-start">
          <PieChart className="text-blue-600 mt-1 mr-3 h-5 w-5 dark:text-blue-400" />
          <div>
            <h3 className="font-medium text-blue-800 dark:text-blue-200">Sales Forecasting</h3>
            <p className="text-sm text-blue-700 mt-1 dark:text-blue-300">
              Generate AI-powered revenue projections and deal closure probability analysis for your
              sales pipeline.
            </p>
          </div>
        </div>
      </div>

      <AIToolContent
        isLoading={isLoading}
        error={error}
        result={result}
        loadingMessage="Generating sales forecast..."
        resultTitle="Sales Forecast"
      >
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
          <h2 className="text-xl font-semibold mb-4">Generate Sales Forecast</h2>
          <p className="text-gray-600 mb-6 dark:text-gray-300">
            Use AI to analyze your deals pipeline and generate accurate revenue projections,
            probability-weighted forecasts, and recommendations.
          </p>

          <div className="bg-gray-50 p-4 rounded-md mb-6 dark:bg-gray-950">
            <h4 className="font-medium text-gray-700 mb-2 dark:text-gray-200">Your Pipeline Data</h4>
            {deals.length === 0 ? (
              <p className="text-sm text-gray-600 dark:text-gray-300">
                No deals yet. Add deals to your pipeline to generate a forecast.
              </p>
            ) : (
              <>
                <p className="text-sm text-gray-600 mb-2 dark:text-gray-300">This forecast will analyze:</p>
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 mb-2 dark:text-gray-300">
                  {deals.map((d, i) => (
                    <li key={i}>
                      {d.title}: ${d.value.toLocaleString()} ({d.stage}
                      {typeof d.probability === 'number' ? `, ${d.probability}% probability` : ''})
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-gray-600 italic dark:text-gray-300">
                  Total pipeline: ${totalValue.toLocaleString()} (Weighted: $
                  {Math.round(weightedValue).toLocaleString()})
                </p>
              </>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="timeframe" className="block text-sm font-medium text-gray-700 mb-1 dark:text-gray-200">
                Forecast Timeframe
              </label>
              <select
                id="timeframe"
                name="timeframe"
                value={formData.timeframe}
                onChange={handleChange}
                className="w-full p-2 border rounded-md"
              >
                <option value="Q3 2023">Q3 2023</option>
                <option value="Q4 2023">Q4 2023</option>
                <option value="Full Year 2023">Full Year 2023</option>
                <option value="First Half 2024">First Half 2024</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isLoading || deals.length === 0}
              className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-md transition-colors disabled:bg-blue-300"
            >
              {isLoading ? (
                <span className="animate-pulse">Generating forecast...</span>
              ) : (
                <>
                  <BarChart3 size={18} />
                  Generate Sales Forecast
                </>
              )}
            </button>
          </form>
        </div>
      </AIToolContent>

      {result && !isLoading && !error && (
        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={handleSave}
            className={`inline-flex items-center px-3 py-1.5 rounded text-sm transition-colors ${
              saved ? 'bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-300' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200'
            }`}
          >
            {saved ? <Check size={14} className="mr-1" /> : <Save size={14} className="mr-1" />}
            {saved ? 'Saved!' : 'Save'}
          </button>
          <button
            onClick={handleCopy}
            className={`inline-flex items-center px-3 py-1.5 rounded text-sm transition-colors ${
              copied ? 'bg-green-100 text-green-700 dark:bg-green-950/50 dark:text-green-300' : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200'
            }`}
          >
            {copied ? <Check size={14} className="mr-1" /> : <Copy size={14} className="mr-1" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      )}

      {error && (
        <div className="mt-4 flex items-center text-red-600 text-sm dark:text-red-400">
          <AlertCircle size={14} className="mr-1" />
          {error}
        </div>
      )}
    </div>
  );
};

export default SalesForecastContent;
