/**
 * AI Routes - All AI/OpenAI related endpoints
 * Uses user-provided API keys from the database instead of global keys
 */

import express, { type Express, type Request, type Response } from 'express';
import { toFile } from 'openai';
import { getUserOpenAIClient, NO_KEY_MESSAGE } from '../services/userOpenAI';
import { respond, toResult, generateImage, webSearchTool, type RespondResult } from '../services/openaiResponses';
import { DEFAULT_MODEL, ADVANCED_MODEL, EMBEDDING_MODEL, TRANSCRIBE_MODEL, mapLegacyModel } from '../services/openaiModels';
import { requireAuth } from './auth';
import { requireEntitlement } from '../middleware/entitlements';
import { FeatureKey } from '../types/entitlements';
import {
  respondJson,
  respondStream,
  respondText,
  respondWithTools,
} from '../services/openaiClient';
import { SELECTABLE_MODELS, imageModel, ImageQuality, ImageComplexity } from '../../shared/aiModels';
import { generateImages, editImage, toDataUrl, type GeneratedImage } from '../services/openaiImages';
import multer from 'multer';

// Per-user OpenAI client (the user's own key; no server fallback). `model` is the user's saved override
// (legacy IDs mapped), or null so callers fall back to their tier.
export async function createUserOpenAIClient(userId: string): Promise<{ client: any; model: string | null } | null> {
  const data = await getUserOpenAIClient(userId);
  return data ? { client: data.client, model: data.savedModel ? data.model : null } : null;
}

export function registerAIRoutes(app: Express) {
  // Middleware to protect AI endpoints - require auth + ai_tools entitlement
  const requireAITools = [requireAuth(), requireEntitlement(FeatureKey.AI_TOOLS)];

  // AI API Status Check - uses user's own API keys
  app.get('/api/openai/status', requireAuth(), async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    const results = {
      openai: {
        available: false,
        model: 'none',
        error: null as string | null,
        version: null as string | null,
      },
    };

    // Test OpenAI with user's key
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) {
        results.openai = {
          available: false,
          model: 'none',
          error: 'No OpenAI API key configured. Add your key in Settings > API Keys.',
          version: null,
        };
      } else {
        // Try user's preferred model first, then fallback
        const modelsToTry = [openaiData.model, DEFAULT_MODEL].filter(
          (m): m is string => !!m
        );
        let success = false;
        for (const model of modelsToTry) {
          try {
            // Free check (no tokens billed): the key works and has access to the model.
            await openaiData.client.models.retrieve(model);
            results.openai = {
              available: true,
              model,
              error: null,
              version: model.match(/^gpt-(\d+(?:\.\d+)?[a-z]*)/i)?.[1] ?? model,
            };
            success = true;
            break;
          } catch {
            continue;
          }
        }
        if (!success) {
          results.openai = {
            available: false,
            model: 'none',
            error: 'OpenAI API key is invalid or model unavailable',
            version: null,
          };
        }
      }
    } catch (error: any) {
      results.openai = {
        available: false,
        model: 'none',
        error: error?.message || 'OpenAI check failed',
        version: null,
      };
    }

    const anyWorking = results.openai.available;

    const capabilities: string[] = [];
    if (results.openai.available) {
      capabilities.push(`OpenAI (${results.openai.model})`);
    }
    if (!anyWorking) {
      capabilities.push('Configure your API keys in Settings to enable AI features');
    }

    res.json({
      configured: anyWorking,
      model: results.openai.model,
      status: anyWorking ? 'ready' : 'needs_api_keys',
      openai: results.openai,
      capabilities,
    });
  });

  // ---- OpenAI Responses API routes (all on the user's own key) ----

  const noKey = (res: Response) =>
    res.status(400).json({ error: 'No OpenAI API key configured', message: NO_KEY_MESSAGE, needsApiKey: true });

  const sendResult = (res: Response, result: RespondResult, model: string) =>
    res.json({
      success: true,
      content: result.text,
      data: result.data,
      sources: result.sources,
      responseId: result.id,
      status: result.status,
      model,
      usage: result.usage,
    });

  /** Prompt plus optional images (URLs / data URLs) and files ({ url } or { filename, data } base64 data URL). */
  const buildInput = (prompt: string, images?: string[], files?: Array<{ url?: string; filename?: string; data?: string }>) =>
    images?.length || files?.length
      ? [
          {
            role: 'user',
            content: [
              { type: 'input_text', text: prompt },
              ...(images || []).map((url) => ({ type: 'input_image', image_url: url })),
              ...(files || []).map((f) =>
                f.url ? { type: 'input_file', file_url: f.url } : { type: 'input_file', filename: f.filename, file_data: f.data }
              ),
            ],
          },
        ]
      : prompt;

  /** Shared body handling for /generate and /research. */
  const runRespond = async (req: Request, res: Response, research: boolean) => {
    const userId = (req as any).userId;
    try {
      const {
        prompt,
        system,
        json = false,
        schema,
        schemaName = 'result',
        tier = research ? 'advanced' : 'default',
        maxTokens = research ? 4000 : 2000,
        images,
        files,
        background = false,
      } = req.body || {};
      if (!prompt || typeof prompt !== 'string') {
        return res.status(400).json({ error: 'prompt is required' });
      }

      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);

      const model = tier === 'advanced' ? ADVANCED_MODEL : mapLegacyModel(openaiData.model);
      const result = await respond(openaiData.client, {
        model,
        instructions: system ? String(system) : undefined,
        input: buildInput(prompt, images, files),
        json: schema ? { name: String(schemaName), schema } : Boolean(json),
        maxOutputTokens: maxTokens,
        // Web search is limited to research features (POST /api/ai/research)
        ...(research ? { tools: [webSearchTool()], include: ['web_search_call.action.sources'] } : {}),
        background: Boolean(background),
      });
      sendResult(res, result, model);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error?.message || 'AI request failed' });
    }
  };

  // Text / JSON / JSON Schema generation with optional image and file input (no web access)
  app.post('/api/ai/generate', ...requireAITools, (req: Request, res: Response) => runRespond(req, res, false));

  // Research with live web search and citations (social/contact research, enrichment, competitors, markets)
  app.post('/api/ai/research', ...requireAITools, (req: Request, res: Response) => runRespond(req, res, true));

  // Poll a background response (long research jobs exceed the function time limit)
  app.get('/api/ai/responses/:id', ...requireAITools, async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const response = await (openaiData.client.responses as any).retrieve(req.params.id);
      sendResult(res, toResult(response, Boolean(response?.text?.format && response.text.format.type !== 'text')), response.model);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error?.message || 'Failed to fetch response' });
    }
  });

  // Image generation and editing with GPT Image 2.6 (Images API). Pass `images` to edit/combine them.
  app.post('/api/ai/image', ...requireAITools, async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    try {
      const {
        prompt, size, quality, images, model, n, background, output_format, output_compression,
        complexity, frame_count, frame_duration_ms, mask, markup,
      } = req.body || {};
      if (!prompt) return res.status(400).json({ error: 'prompt is required' });
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const result = await generateImage(openaiData.client, {
        imageModel: model,
        prompt: String(prompt),
        size,
        quality,
        n,
        background,
        output_format,
        output_compression,
        complexity,
        frame_count,
        frame_duration_ms,
        mask,
        markup,
        inputImages: Array.isArray(images) ? images : undefined,
      });
      res.json({
        success: true,
        images: result.b64.map((b) => `data:${result.mime};base64,${b}`),
        model: result.model,
        outputFormat: result.outputFormat,
      });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error?.message || 'Image generation failed' });
    }
  });

  // Speech to text (Audio API transcription). The body is the raw audio file (application/octet-stream,
  // up to 25 MB per OpenAI; Netlify functions accept about 6 MB), with ?filename=recording.webm.
  app.post(
    '/api/ai/transcribe',
    ...requireAITools,
    express.raw({ type: () => true, limit: '25mb' }),
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      try {
        const audio = req.body;
        if (!Buffer.isBuffer(audio) || audio.length === 0) {
          return res.status(400).json({ error: 'Send the audio file as the request body' });
        }
        const filename = String(req.query.filename || 'audio.webm').replace(/[^\w.-]/g, '_');
        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) return noKey(res);

        const transcription: any = await openaiData.client.audio.transcriptions.create({
          file: await toFile(audio, filename),
          model: TRANSCRIBE_MODEL,
          ...(req.query.prompt ? { prompt: String(req.query.prompt) } : {}),
        });
        res.json({ success: true, text: transcription.text || '', model: TRANSCRIBE_MODEL });
      } catch (error: any) {
        res.status(500).json({ success: false, error: error?.message || 'Transcription failed' });
      }
    }
  );

  // Conversations (replace the retired Assistants API threads); turns are stored so context carries over
  app.post('/api/ai/conversations', ...requireAITools, async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const conversation = await (openaiData.client as any).conversations.create({
        metadata: { app: 'smartcrm', ...(req.body?.title ? { title: String(req.body.title).slice(0, 512) } : {}) },
      });
      res.json({ success: true, conversationId: conversation.id });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error?.message || 'Failed to create conversation' });
    }
  });

  app.post('/api/ai/conversations/:id/messages', ...requireAITools, async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    try {
      const { message, system, tier = 'default' } = req.body || {};
      if (!message) return res.status(400).json({ error: 'message is required' });
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const model = tier === 'advanced' ? ADVANCED_MODEL : mapLegacyModel(openaiData.model);
      const result = await respond(openaiData.client, {
        model,
        instructions: system ? String(system) : undefined,
        input: String(message),
        conversation: req.params.id,
      });
      sendResult(res, result, model);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error?.message || 'Conversation request failed' });
    }
  });

  app.get('/api/ai/conversations/:id/messages', ...requireAITools, async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) return noKey(res);
      const page = await (openaiData.client as any).conversations.items.list(req.params.id, { order: 'asc', limit: 100 });
      const messages = (page.data || [])
        .filter((item: any) => item.type === 'message')
        .map((item: any) => ({
          id: item.id,
          role: item.role,
          text: (item.content || []).map((c: any) => c.text || '').join(''),
        }));
      res.json({ success: true, messages });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error?.message || 'Failed to load conversation' });
    }
  });

  // OpenAI Test
  app.post(
    '/api/openai/test',
    ...requireAITools,
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      try {
        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: 'No OpenAI API key configured',
            message: 'Please add your OpenAI API key in Settings > API Keys',
          });
        }
        const response = await respondText({
          client: openaiData.client,
          model: openaiData.model ?? undefined,
          tier: 'fast',
          input: 'Generate a business insight',
          maxOutputTokens: 200, // reasoning models need room; very small limits return empty text
          effort: 'none',
        });
        res.json({
          success: true,
          model: response.model,
          output: response.text,
        });
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  // Embeddings
  app.post(
    '/api/openai/embeddings',
    ...requireAITools,
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      try {
        const { text, model = EMBEDDING_MODEL } = req.body;
        if (!text) return res.status(400).json({ error: 'Text required' });

        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: 'No OpenAI API key configured',
            message: 'Please add your OpenAI API key in Settings > API Keys',
          });
        }

        const response = await openaiData.client.embeddings.create({
          model,
          input: text,
          encoding_format: 'float',
        });
        res.json({ success: true, embedding: response.data[0].embedding, model });
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  // Image Generation (GPT Image 2.6, Image API). Returns base64 data URLs; there is no hosted url.
  const imageUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } });
  const imageResponse = (images: GeneratedImage[], model: string) => {
    const list = images.map((img) => ({ url: toDataUrl(img), b64_json: img.b64 }));
    return { success: true, images: list, url: list[0].url, data: list, model };
  };
  const imageParams = (body: any) => ({
    model: typeof body.model === 'string' && body.model.startsWith('gpt-image-') ? body.model : undefined,
    size: typeof body.size === 'string' ? body.size : undefined,
    quality: typeof body.quality === 'string' ? (body.quality as ImageQuality) : undefined,
    complexity: typeof body.complexity === 'string' ? (body.complexity as ImageComplexity) : undefined,
    background: body.background as any,
    outputFormat: ['png', 'jpeg', 'webp', 'svg', 'gif'].includes(body.output_format) ? body.output_format : undefined,
    n: body.n !== undefined ? Number(body.n) : undefined,
  });

  app.post(
    '/api/openai/images/generate',
    ...requireAITools,
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      try {
        const { prompt } = req.body;
        if (!prompt) return res.status(400).json({ error: 'Prompt required' });

        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: 'No OpenAI API key configured',
            message: 'Please add your OpenAI API key in Settings > API Keys',
          });
        }

        const params = imageParams(req.body);
        const images = await generateImages({ prompt, ...params, userId, client: openaiData.client });
        res.json(imageResponse(images, imageModel(params.model)));
      } catch (error: any) {
        res.status(500).json({ error: error.message });
      }
    }
  );

  // Image edit / variation (multipart: image[, mask | markup], prompt)
  for (const route of ['edit', 'variation'] as const) {
    app.post(
      `/api/openai/images/${route}`,
      ...requireAITools,
      imageUpload.fields([
        { name: 'image', maxCount: 4 },
        { name: 'mask', maxCount: 1 },
        { name: 'markup', maxCount: 1 },
      ]),
      async (req: Request, res: Response) => {
        const userId = (req as any).userId;
        try {
          const files = (req.files || {}) as Record<string, Express.Multer.File[]>;
          if (!files.image?.length) return res.status(400).json({ error: 'Image required' });
          const prompt =
            req.body.prompt ||
            (route === 'variation' ? 'Create a variation of this image, keeping the same subject and style.' : '');
          if (!prompt) return res.status(400).json({ error: 'Prompt required' });

          const openaiData = await createUserOpenAIClient(userId);
          if (!openaiData) {
            return res.status(400).json({
              error: 'No OpenAI API key configured',
              message: 'Please add your OpenAI API key in Settings > API Keys',
            });
          }

          const toBuf = (f: Express.Multer.File) => ({
            buffer: f.buffer,
            mimeType: f.mimetype,
            filename: f.originalname,
          });
          const params = imageParams(req.body);
          const images = await editImage({
            prompt,
            ...params,
            images: files.image.map(toBuf),
            mask: files.mask?.[0] ? toBuf(files.mask[0]) : undefined,
            markup: files.markup?.[0] ? toBuf(files.markup[0]) : undefined,
            userId,
            client: openaiData.client,
          });
          res.json(imageResponse(images, imageModel(params.model)));
        } catch (error: any) {
          res.status(500).json({ error: error.message });
        }
      }
    );
  }

  // Shared envelope for the analysis endpoints below. These never return canned output:
  //   success  -> HTTP 200 { ...data, source: 'openai', model }
  //   no key   -> HTTP 400 { error, message, needsApiKey: true }
  //   failure  -> HTTP 500 { error }
  async function respondAnalysis(
    res: Response,
    userId: string,
    run: (openaiData: { client: any; model: string | null }) => Promise<{ data: any; model?: string }>
  ) {
    try {
      const openaiData = await createUserOpenAIClient(userId);
      if (!openaiData) {
        return res.status(400).json({ error: 'No OpenAI API key configured', message: NO_KEY_MESSAGE, needsApiKey: true });
      }
      const { data, model } = await run(openaiData);
      return res.json({ ...data, source: 'openai', ...(model ? { model } : {}) });
    } catch (error: any) {
      return res.status(500).json({ error: error?.message || 'AI request failed' });
    }
  }

  // Smart Greeting
  app.post(
    '/api/openai/smart-greeting',
    ...requireAITools,
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      const { userMetrics, timeOfDay } = req.body;

      await respondAnalysis(
        res,
        userId,
        async (openaiData) => {
          const response = await respondJson({
            client: openaiData.client,
            model: openaiData.model ?? undefined,
            tier: 'fast',
            instructions:
              'You are an expert business advisor. Generate personalized, strategic greetings that provide actionable insights based on user data.',
            input: `Generate a smart greeting for ${timeOfDay}. User metrics: ${JSON.stringify(userMetrics)}. Provide both a greeting and a strategic insight in JSON format.`,
            json: true,
            effort: 'none',
            temperature: 0.7,
            maxOutputTokens: 300,
          });
          return { data: response.data, model: response.model };
        }
      );
    }
  );

  // KPI Analysis
  app.post(
    '/api/openai/kpi-analysis',
    ...requireAITools,
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      const { historicalData, currentMetrics } = req.body;

      await respondAnalysis(
        res,
        userId,
        async (openaiData) => {
          const response = await respondJson({
            client: openaiData.client,
            model: openaiData.model ?? undefined,
            tier: 'default',
            instructions:
              'You are an expert business analyst. Analyze KPI trends and provide strategic insights with actionable recommendations.',
            input: `Analyze these KPI trends: Historical: ${JSON.stringify(historicalData)}, Current: ${JSON.stringify(currentMetrics)}. Provide summary, trends, predictions, and recommendations in JSON format.`,
            json: true,
            effort: 'none',
            temperature: 0.3,
            maxOutputTokens: 800,
          });
          return { data: response.data, model: response.model };
        }
      );
    }
  );

  // Deal Intelligence
  app.post(
    '/api/openai/deal-intelligence',
    ...requireAITools,
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      const { dealData, contactHistory, marketContext } = req.body;

      await respondAnalysis(
        res,
        userId,
        async (openaiData) => {
          const response = await respondJson({
            client: openaiData.client,
            model: openaiData.model ?? undefined,
            tier: 'default',
            instructions:
              'You are an expert sales strategist. Provide comprehensive deal intelligence including win probability, risk factors, and strategic recommendations.',
            input: `Analyze this deal: ${JSON.stringify(dealData)}. Contact history: ${JSON.stringify(contactHistory)}. Market context: ${JSON.stringify(marketContext)}. Provide probability_score, risk_level, key_factors, recommendations, confidence_level, estimated_close_days, and value_optimization in JSON format.`,
            json: true,
            effort: 'none',
            temperature: 0.2,
            maxOutputTokens: 600,
          });
          return { data: response.data, model: response.model };
        }
      );
    }
  );

  // Business Intelligence
  app.post(
    '/api/openai/business-intelligence',
    ...requireAITools,
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      const { businessData, marketContext, objectives } = req.body;

      await respondAnalysis(
        res,
        userId,
        async (openaiData) => {
          const response = await respondJson({
            client: openaiData.client,
            model: openaiData.model ?? undefined,
            tier: 'default',
            instructions:
              'You are a senior business consultant. Generate strategic business intelligence including market insights, competitive advantages, risk factors, growth opportunities, and strategic recommendations.',
            input: `Generate business intelligence for: ${JSON.stringify(businessData)}. Market context: ${JSON.stringify(marketContext)}. Objectives: ${JSON.stringify(objectives)}. Provide market_insights, competitive_advantages, risk_factors, growth_opportunities, and strategic_recommendations in JSON format.`,
            json: true,
            effort: 'none',
            temperature: 0.4,
            maxOutputTokens: 1000,
          });
          return { data: response.data, model: response.model };
        }
      );
    }
  );

  // AI Respond endpoint
  app.post(
    '/api/respond',
    ...requireAITools,
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      try {
        const {
          prompt,
          imageUrl,
          schema,
          temperature = 0.4,
          max_output_tokens = 2048,
          forceToolName,
        } = req.body;

        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: 'No OpenAI API key configured',
            message: NO_KEY_MESSAGE,
            needsApiKey: true,
          });
        }

        // JSON mode requires the word "json" in the input
        const userPrompt =
          (imageUrl ? `${prompt}\n\nImage URL: ${imageUrl}` : prompt) +
          (schema ? `\n\nRespond with valid JSON matching this schema: ${JSON.stringify(schema)}` : '');

        const result = await respondWithTools({
          client: openaiData.client,
          model: openaiData.model ?? undefined,
          tier: 'deep',
          instructions: 'You are a helpful sales + ops assistant for white-label CRM applications.',
          input: userPrompt,
          effort: 'none',
          temperature,
          maxOutputTokens: max_output_tokens,
          json: schema ? true : undefined,
          tools: [
            {
              type: 'function',
              function: {
                name: 'analyzeBusinessData',
                description: 'Analyze business data and provide insights',
                parameters: {
                  type: 'object',
                  properties: {
                    dataType: { type: 'string' },
                    analysisType: { type: 'string' },
                    timeRange: { type: 'string' },
                  },
                  required: ['dataType'],
                },
              },
            },
            {
              type: 'function',
              function: {
                name: 'generateRecommendations',
                description: 'Generate business recommendations based on data',
                parameters: {
                  type: 'object',
                  properties: {
                    context: { type: 'string' },
                    goals: { type: 'array', items: { type: 'string' } },
                    constraints: { type: 'array', items: { type: 'string' } },
                  },
                },
              },
            },
          ],
          toolChoice: forceToolName
            ? { type: 'function', function: { name: forceToolName } }
            : 'auto',
          handlers: {
            analyzeBusinessData: (args) =>
              executeWLTool({ function: { name: 'analyzeBusinessData', arguments: args } }),
            generateRecommendations: (args) =>
              executeWLTool({ function: { name: 'generateRecommendations', arguments: args } }),
          },
        });

        const outputPayload = [
          {
            content: [
              {
                type: 'output_text',
                text: result.text,
              },
            ],
          },
        ];

        // Handle tool calls
        if (result.toolCalls.length > 0) {
          return res.json({
            output_text: result.text,
            output: outputPayload,
            tool_calls: result.toolCalls.map((tc) => ({
              type: 'function',
              function: { name: tc.name, arguments: tc.arguments },
            })),
            continued: true,
          });
        }

        res.json({
          output_text: result.text,
          output: outputPayload,
          model: result.response?.model,
          usage: result.usage,
        });
      } catch (error: any) {
        console.error('AI API error:', error);
        res.status(500).json({
          error: 'Failed to process AI request',
          message: error.message,
        });
      }
    }
  );

  // Streaming endpoint
  app.post(
    '/api/stream',
    ...requireAITools,
    async (req: Request, res: Response) => {
      const userId = (req as any).userId;
      try {
        const { prompt, model: requestedModel, temperature = 0.4, max_output_tokens = 2048 } = req.body;
        // Only allow known models from the selector; otherwise use the user's saved model / default tier.
        const selectedModel = SELECTABLE_MODELS.find((m) => m.id === requestedModel)?.id;

        const openaiData = await createUserOpenAIClient(userId);
        if (!openaiData) {
          return res.status(400).json({
            error: 'No OpenAI API key configured',
            message: 'Please add your OpenAI API key in Settings > AI Keys to use streaming features.',
            needsApiKey: true,
          });
        }

        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');

        for await (const ev of respondStream({
          client: openaiData.client,
          model: selectedModel ?? openaiData.model ?? undefined,
          tier: 'default',
          input: prompt,
          effort: 'none',
          temperature,
          maxOutputTokens: max_output_tokens,
        })) {
          if (ev.type === 'delta') {
            res.write(`data: ${JSON.stringify({ content: ev.text })}\n\n`);
          } else if (ev.type === 'error') {
            res.write(`data: ${JSON.stringify({ error: ev.message })}\n\n`);
          }
        }

        res.write('data: [DONE]\n\n');
        res.end();
      } catch (error: any) {
        console.error('Streaming error:', error);
        res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
        res.end();
      }
    }
  );

  // Tool execution function for WL apps
  async function executeWLTool(tc: any): Promise<string> {
    const { name, arguments: args } = tc.function;
    try {
      if (name === 'analyzeBusinessData') {
        const { dataType, analysisType, timeRange } = args || {};
        return JSON.stringify({
          ok: true,
          analysis: `Analysis of ${dataType} for ${timeRange}`,
          insights: [`Key insight 1 for ${analysisType}`, `Key insight 2 for ${analysisType}`],
          recommendations: [`Recommendation 1`, `Recommendation 2`],
        });
      }
      if (name === 'generateRecommendations') {
        const { context, goals, constraints } = args || {};
        return JSON.stringify({
          ok: true,
          recommendations:
            goals?.map(
              (goal: string, i: number) =>
                `For ${goal}: Action ${i + 1} considering ${constraints?.[i] || 'no constraints'}`
            ) || [],
          context: context,
        });
      }
      return JSON.stringify({ ok: false, error: `Unknown tool: ${name}` });
    } catch (e: any) {
      return JSON.stringify({ ok: false, error: e?.message || 'Tool error' });
    }
  }

  console.log('✅ AI routes registered (user API key mode)');
}
