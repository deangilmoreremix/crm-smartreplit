import { supabaseAIService } from './supabaseAIService';
import { generateImageAI, fileToDataUrl } from './aiGenerate';
import { runAiJob } from './openai-batch-api.service';
import { DEFAULT_IMAGE_MODEL, type ImageComplexity, type ImageQuality } from '@shared/aiModels';

// Images use GPT Image 2.6 on the OpenAI Images API (POST /api/ai/image), which also edits existing
// images, with the user's own OpenAI key (the server reports a missing key). Sizes: auto, 1024x1024,
// 1536x1024 (landscape), 1024x1536 (portrait).
const GPT_IMAGE_SIZES: Record<string, string> = {
  '1792x1024': '1536x1024',
  '1024x1792': '1024x1536',
  '256x256': '1024x1024',
  '512x512': '1024x1024',
};
const DEFAULT_SIZE = '1024x1024';
const toGptImageSize = (size?: string) => (size ? GPT_IMAGE_SIZES[size] || size : DEFAULT_SIZE);

type ImageModelId = 'gpt-image-2.6-flare' | 'gpt-image-2.6-sunburst';
type OutputFormat = 'png' | 'jpeg' | 'webp' | 'svg' | 'gif';

interface ImageGenerationOptions {
  prompt: string;
  /** GPT Image 2.6 model id (Flare / Sunburst). */
  model?: string;
  /** 1024x1024 | 1536x1024 | 1024x1536 | auto (legacy sizes are mapped) */
  size?: string;
  /** auto | low | medium | high | xhigh | max (legacy standard/hd are mapped on the server) */
  quality?: ImageQuality | string;
  complexity?: ImageComplexity;
  background?: 'transparent' | 'opaque' | 'auto';
  n?: number;
  /** svg: generate only, n=1. gif: generate or edit. */
  outputFormat?: OutputFormat;
  /** Alias of outputFormat. */
  output_format?: OutputFormat;
  frame_count?: number;
  frame_duration_ms?: number;
  /** Transparent PNG annotation layer for markup edits (same size as the base image). */
  markup?: File;
  /** Not supported by GPT Image models; ignored. */
  style?: 'vivid' | 'natural';
  customerId?: string;
}

interface ImageGenerationResult {
  /** Data URL (or storage URL) of the first image. */
  url: string;
  images: Array<{ url: string; b64_json?: string }>;
  model: string;
  size: string;
  quality: string;
  style?: string;
}

const toResult = (urls: string[], model: string, size: string, quality: string, style?: string): ImageGenerationResult => {
  if (!urls[0]) throw new Error('No image was generated');
  return { url: urls[0], images: urls.map((url) => ({ url })), model, size, quality, style };
};

class OpenAIImageService {
  /**
   * Generate an image (GPT Image 2.6 on the user's OpenAI key).
   */
  async generateImage(options: ImageGenerationOptions): Promise<ImageGenerationResult> {
    try {
      const size = toGptImageSize(options.size);
      const model = options.model || DEFAULT_IMAGE_MODEL;
      const quality = options.quality || 'auto';
      const outputFormat = options.outputFormat || options.output_format;

      let result: ImageGenerationResult;
      // xhigh/max renders can exceed Netlify's sync function timeout: run them as a background job.
      if (quality === 'xhigh' || quality === 'max') {
        const job = await runAiJob<{ images: Array<{ url: string }> }>('image_generate_hq', {
          prompt: options.prompt,
          model,
          size,
          quality,
          complexity: options.complexity,
          background: options.background,
          outputFormat,
          n: options.n || 1,
        });
        result = toResult(
          job.images.map((img) => img.url),
          model,
          size,
          quality
        );
      } else {
        const urls = await generateImageAI({
          prompt: options.prompt,
          size,
          model: model as ImageModelId,
          quality,
          n: options.n || 1,
          background: options.background,
          output_format: outputFormat,
          complexity: options.complexity,
          frame_count: options.frame_count,
          frame_duration_ms: options.frame_duration_ms,
        });
        result = toResult(urls, model, size, quality, options.style);
      }

      // Log usage if customer ID is provided
      if (options.customerId) {
        try {
          await supabaseAIService.logUsage({
            customer_id: options.customerId,
            model_id: result.model,
            feature_used: 'image-generation',
            tokens_used: 1, // Count as 1 token for image generation
            cost: 0, // billed to the user's own OpenAI account
            response_time_ms: 0,
            success: true,
          });
        } catch (logError) {
          console.warn('Failed to log AI usage:', logError);
        }
      }

      return result;
    } catch (error) {
      console.error('Image generation failed:', error);
      throw error;
    }
  }

  /** Create a variation of an image (GPT Image 2.6 edit with the image as input). */
  async createVariation(imageFile: File, options?: Partial<ImageGenerationOptions>): Promise<ImageGenerationResult> {
    const size = toGptImageSize(options?.size);
    const urls = await generateImageAI({
      prompt:
        options?.prompt ||
        'Create a variation of this image: keep the subject, composition and style recognisable but produce a fresh rendition.',
      size,
      n: options?.n,
      quality: options?.quality,
      complexity: options?.complexity,
      images: [await fileToDataUrl(imageFile)],
    });
    return toResult(urls, 'gpt-image-2.6-sunburst', size, options?.quality || 'auto');
  }

  /**
   * Edit an image from a prompt. A mask (PNG; transparent = area to change) is sent as a real edit mask;
   * a markup layer (transparent PNG annotations) as `markup`.
   */
  async editImage(
    imageFile: File,
    maskFile: File | undefined,
    prompt: string,
    options?: Partial<ImageGenerationOptions>
  ): Promise<ImageGenerationResult> {
    const size = toGptImageSize(options?.size);
    const urls = await generateImageAI({
      prompt,
      size,
      n: options?.n,
      quality: options?.quality,
      complexity: options?.complexity,
      output_format: options?.outputFormat || options?.output_format,
      images: [await fileToDataUrl(imageFile)],
      ...(maskFile ? { mask: await fileToDataUrl(maskFile) } : {}),
      ...(options?.markup ? { markup: await fileToDataUrl(options.markup) } : {}),
    });
    return toResult(urls, 'gpt-image-2.6-sunburst', size, options?.quality || 'auto');
  }
}

// Export singleton instance
export const openaiImageService = new OpenAIImageService();

// Export hook for React components
export const useOpenAIImageGeneration = () => {
  const generateImage = async (options: ImageGenerationOptions) => {
    return openaiImageService.generateImage(options);
  };

  const createVariation = async (imageFile: File, options?: Partial<ImageGenerationOptions>) => {
    return openaiImageService.createVariation(imageFile, options);
  };

  const editImage = async (
    imageFile: File,
    maskFile: File | undefined,
    prompt: string,
    options?: Partial<ImageGenerationOptions>
  ) => {
    return openaiImageService.editImage(imageFile, maskFile, prompt, options);
  };

  return {
    generateImage,
    createVariation,
    editImage,
  };
};

export type { ImageGenerationOptions, ImageGenerationResult };

// Alias for compatibility with existing components
export const useOpenAIImage = () => {
  type HookOptions = Omit<ImageGenerationOptions, 'prompt'>;

  // Accepts (prompt, opts) or the older positional (prompt, size, quality, opts).
  const generateImage = async (
    prompt: string,
    sizeOrOpts: string | HookOptions = {},
    quality?: string,
    rest: HookOptions = {}
  ) => {
    const opts: HookOptions =
      typeof sizeOrOpts === 'object' ? sizeOrOpts : { ...rest, size: sizeOrOpts, ...(quality ? { quality } : {}) };
    const result = await openaiImageService.generateImage({ prompt, ...opts });
    return { url: result.url, images: result.images };
  };

  const editWithMarkup = async (
    image: File,
    markup: File,
    prompt: string,
    opts: Partial<ImageGenerationOptions> = {}
  ) => {
    const result = await openaiImageService.editImage(image, undefined, prompt, { ...opts, markup });
    return { url: result.url, images: result.images };
  };

  return {
    generateImage,
    editWithMarkup,
  };
};
