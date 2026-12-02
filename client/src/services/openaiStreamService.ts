import { generateAI, tierForModel } from './aiGenerate';

type ChatMessage = { role: 'user' | 'assistant' | 'system'; content: string };

/**
 * Streams a chat reply from POST /api/ai/stream (the user's own OpenAI key; a Netlify streaming function in
 * production). Calls onDelta for each piece of text and returns the full reply. If the stream fails before
 * any text arrives, it falls back to a single non-streamed request (POST /api/ai/generate).
 */
export async function streamAI(
  messages: ChatMessage[],
  onDelta: (text: string) => void,
  options: { model?: string; maxTokens?: number } = {}
): Promise<string> {
  const tier = tierForModel(options.model);
  let full = '';
  try {
    const response = await fetch('/api/ai/stream', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: JSON.stringify({ messages, tier, maxTokens: options.maxTokens }),
    });
    if (!response.ok || !response.body) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body.error || body.message || `AI stream failed (${response.status})`);
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const frames = buffer.split('\n\n');
      buffer = frames.pop() ?? '';
      for (const frame of frames) {
        const data = frame.replace(/^data: ?/, '').trim();
        if (!data || data === '[DONE]') continue;
        const event = JSON.parse(data);
        if (event.error) throw new Error(event.error);
        if (event.content) {
          full += event.content;
          onDelta(event.content);
        }
      }
    }
    return full;
  } catch (error) {
    if (full) throw error; // part of the reply was already shown
    const system = messages.filter((m) => m.role === 'system').map((m) => m.content).join('\n\n');
    const prompt = messages
      .filter((m) => m.role !== 'system')
      .map((m) => `${m.role}: ${m.content}`)
      .join('\n\n');
    const { content } = await generateAI({ prompt, system: system || undefined, tier, maxTokens: options.maxTokens });
    if (content) onDelta(content);
    return content;
  }
}

export const useOpenAIStream = () => {
  const streamChat = async (
    messages: ChatMessage[],
    onChunk: (chunk: string) => void,
    onComplete: () => void,
    onError: (error: Error) => void,
    model: string = 'gpt-6.2-sol'
  ) => {
    try {
      await streamAI(messages, onChunk, { model, maxTokens: 1000 });
      onComplete();
    } catch (error) {
      onError(error as Error);
    }
  };

  const streamChatCompletion = async (
    userMessage: string,
    systemPrompt: string,
    onToken: (token: string) => void,
    model: string = 'gpt-6.2-sol'
  ): Promise<string> =>
    streamAI(
      [
        ...(systemPrompt ? [{ role: 'system' as const, content: systemPrompt }] : []),
        { role: 'user', content: userMessage },
      ],
      onToken,
      { model, maxTokens: 2000 }
    );

  return { streamChat, streamChatCompletion };
};

// Response format for AI results
export interface AIResult {
  id: string;
  content: string;
  model: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  finishReason: string;
  timestamp: Date;
}

// Copy text to clipboard with feedback
export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy to clipboard:', err);
    return false;
  }
};

// Save content to file
export const saveToFile = (content: string, filename: string, mimeType: string = 'text/plain'): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Format timestamp for display
export const formatTimestamp = (date: Date): string => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

// Generate filename for saving AI results
export const generateFilename = (prefix: string, extension: string = 'txt'): string => {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  return `${prefix}-${timestamp}.${extension}`;
};
