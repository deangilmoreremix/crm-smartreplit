import React, { useState } from 'react';
import { Phone, User, Building, Tag, RefreshCw, Copy, AlertCircle } from 'lucide-react';
import AIToolContent from '../shared/AIToolContent';
import openAIService from '../../services/openAIService';
import { useApiStore } from '../../store/apiStore';

const CallScriptContent: React.FC = () => {
  const [formData, setFormData] = useState({
    prospectName: '',
    companyName: '',
    industry: '',
    callPurpose: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reasoning, setReasoning] = useState<string | null>(null);
  const { apiKeys } = useApiStore();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerating = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);
    setReasoning(null);

    if (!apiKeys.openai) {
      setError('Please configure your OpenAI API key in Settings to use this feature.');
      setIsLoading(false);
      return;
    }

    try {
      const prompt = `Create a personalized sales call script to ${formData.callPurpose} for ${formData.prospectName} at ${formData.companyName}, a company in the ${formData.industry || 'general'} industry.

Include:
1. Opening statement
2. Value proposition
3. Key questions to ask
4. Handling objections
5. Close

Format with clear sections and speaking points.`;

      const response = await openAIService.generateContent({
        messages: [
          {
            role: 'system',
            content:
              'You are an expert sales call script generator. Create personalized, effective call scripts that are persuasive and professional.',
          },
          { role: 'user', content: prompt },
        ],
        model: 'gpt-6.2-sol',
        featureUsed: 'call-script-generator',
        temperature: 0.7,
        maxTokens: 1500,
      });

      setResult(response.content);

      const reasoningPrompt = `Explain the strategic reasoning behind this call script for: ${formData.callPurpose}. Why were certain approaches chosen?`;
      const reasoningResponse = await openAIService.generateContent({
        messages: [
          {
            role: 'system',
            content:
              'You are an AI assistant that provides strategic reasoning for sales and marketing decisions.',
          },
          { role: 'user', content: reasoningPrompt },
        ],
        model: 'gpt-6.2-sol',
        featureUsed: 'call-script-reasoning',
        temperature: 0.4,
        maxTokens: 500,
      });
      setReasoning(reasoningResponse.content);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (result) {
      await navigator.clipboard.writeText(result);
      alert('Call script copied to clipboard!');
    }
  };

  return (
    <div className="w-full">
      <AIToolContent>
        <form onSubmit={handleGenerating} className="space-y-6">
          <div>
            <h3 className="font-semibold text-indigo-800 dark:text-indigo-200">Call Script Generator</h3>
            <p className="text-sm text-indigo-600 dark:text-indigo-400">
              Enter basic details to generate a personalized, strategic sales call script with AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center gap-2">
              <User size={18} /> Prospect Name
              <input
                type="text"
                name="prospectName"
                className="input-modern"
                value={formData.prospectName}
                onChange={handleChange}
                required
              />
            </label>

            <label className="flex items-center gap-2">
              <Building size={18} /> Company Name
              <input
                type="text"
                name="companyName"
                className="input-modern"
                value={formData.companyName}
                onChange={handleChange}
                required
              />
            </label>

            <label className="flex items-center gap-2">
              <Tag size={18} /> Industry
              <input
                type="text"
                name="industry"
                className="input-modern"
                value={formData.industry}
                onChange={handleChange}
              />
            </label>

            <label className="flex items-center gap-2">
              <Phone size={18} /> Purpose of Call
              <input
                type="text"
                name="callPurpose"
                className="input-modern"
                value={formData.callPurpose}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <button
            type="submit"
            className="btn-primary flex items-center gap-2"
            disabled={isLoading}
          >
            {isLoading ? <RefreshCw className="animate-spin" size={16} /> : null}
            {isLoading ? 'Generating...' : 'Generate Call Script'}
          </button>

          {error && (
            <div className="flex items-center text-red-600 text-sm mt-2 dark:text-red-400">
              <AlertCircle size={14} className="mr-1" />
              {error}
            </div>
          )}

          {result && (
            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-indigo-700 font-medium dark:text-indigo-300">Generated Script</h4>
                <button
                  type="button"
                  className="btn-secondary text-sm flex items-center gap-1"
                  onClick={handleCopy}
                >
                  <Copy size={14} /> Copy
                </button>
              </div>
              <div className="bg-gray-100 p-4 rounded whitespace-pre-wrap dark:bg-gray-800">{result}</div>
            </div>
          )}

          {result && reasoning && (
            <div className="mt-4">
              <h4 className="text-indigo-700 font-medium mb-2 dark:text-indigo-300">Strategy Reasoning</h4>
              <div className="bg-blue-50 p-4 rounded border-l-4 border-blue-400 dark:bg-blue-950/40">
                <p className="text-sm text-blue-800 whitespace-pre-wrap dark:text-blue-200">{reasoning}</p>
              </div>
            </div>
          )}
        </form>
      </AIToolContent>
    </div>
  );
};

export default CallScriptContent;
