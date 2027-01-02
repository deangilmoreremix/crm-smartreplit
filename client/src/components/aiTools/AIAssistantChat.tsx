import React, { useState, useEffect, useRef } from 'react';
import { useOpenAIAssistants } from '../../services/openaiAssistantsService';
import { createConversation, sendConversationMessage } from '../../services/aiGenerate';
import {
  User,
  Bot,
  Send,
  RefreshCw,
  Plus,
  Settings,
  X,
  Save,
  MessagesSquare,
  Clock,
  Sparkles,
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}

interface AIAssistantChatProps {
  assistantId?: string;
}

const AIAssistantChat: React.FC<AIAssistantChatProps> = ({ assistantId: propAssistantId }) => {
  const assistants = useOpenAIAssistants();

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [threadId, setThreadId] = useState<string | null>(null);
  const [assistantId, setAssistantId] = useState<string | null>(propAssistantId || null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(!propAssistantId);
  const [runId, setRunId] = useState<string | null>(null);

  // Settings form state
  const [assistantName, setAssistantName] = useState('Sales Assistant');
  const [assistantInstructions, setAssistantInstructions] = useState(
    'You are a helpful sales assistant that helps with CRM tasks, deal analysis, and sales strategy.'
  );
  const [selectedTools, setSelectedTools] = useState<string[]>(['retrieval']);

  const messageEndRef = useRef<HTMLDivElement>(null);
  const messageContainerRef = useRef<HTMLDivElement>(null);

  // Initialize thread on first load
  useEffect(() => {
    initializeThread();
  }, []);

  // Scroll to bottom on new messages
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Chat runs on OpenAI Responses API conversations (the Assistants API was shut down 2026-08-26).
  // A built-in assistant (assistantId prop) uses its own instructions; a custom one sends the settings form's
  // instructions with each turn. History is kept in the conversation on OpenAI.
  const initializeThread = async () => {
    try {
      if (!threadId) {
        const conversationId = await createConversation(propAssistantId || 'ai-assistant-chat');
        setThreadId(conversationId);

        // Add welcome message
        setMessages((prev) => [
          ...prev,
          {
            id: 'welcome',
            role: 'assistant',
            content: "Hello! I'm your AI sales assistant. How can I help you today?",
            createdAt: new Date(),
          },
        ]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error initializing chat');
      console.error(err);
    }
  };

  const createNewAssistant = async () => {
    if (!assistantName || !assistantInstructions) {
      setError('Assistant name and instructions are required');
      return;
    }

    setError(null);
    // No server object is needed: the instructions are sent with every message of the conversation
    setAssistantId(`custom:${assistantName}`);
    setShowSettings(false);
    setMessages((prev) => [
      ...prev,
      {
        id: 'assistant-created',
        role: 'assistant',
        content: `I've been configured as your ${assistantName}. How can I assist you with your sales tasks?`,
        createdAt: new Date(),
      },
    ]);
  };

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!input.trim() || !threadId || !assistantId) return;

    const text = input;
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setRunId('pending');
    setError(null);

    try {
      const reply = assistantId.startsWith('custom:')
        ? (
            await sendConversationMessage(threadId, text, {
              system: `${assistantInstructions}${selectedTools.length ? `\nCapabilities requested: ${selectedTools.join(', ')}.` : ''}`,
            })
          ).content
        : (await assistants.chatWithAssistant(text, assistantId, threadId)).response;

      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}-assistant`, role: 'assistant', content: reply, createdAt: new Date() },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error sending message');
      console.error(err);
    } finally {
      setRunId(null);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full rounded-xl border border-gray-200 overflow-hidden bg-white shadow-md transition-all duration-200 transform hover:shadow-lg dark:border-gray-700 dark:bg-gray-900">
      {/* Settings Panel */}
      {showSettings && (
        <div className="p-6 bg-gradient-to-r from-indigo-50 via-blue-50 to-indigo-50 border-b border-indigo-100 dark:from-indigo-950/50 dark:via-blue-950/50 dark:to-indigo-950/50 dark:border-indigo-900">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-lg font-bold text-indigo-900 flex items-center dark:text-indigo-100">
              <Sparkles size={18} className="mr-2 text-indigo-600 dark:text-indigo-400" />
              Assistant Configuration
            </h3>
            {assistantId && (
              <button
                onClick={() => setShowSettings(false)}
                className="text-gray-500 hover:text-gray-700 p-1.5 hover:bg-white rounded-full transition-colors dark:text-gray-300"
              >
                <X size={20} />
              </button>
            )}
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-indigo-800 mb-2 dark:text-indigo-200">
                Assistant Name
              </label>
              <input
                type="text"
                value={assistantName}
                onChange={(e) => setAssistantName(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
                placeholder="e.g., Sales Strategy Assistant"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-indigo-800 mb-2 dark:text-indigo-200">Instructions</label>
              <textarea
                value={assistantInstructions}
                onChange={(e) => setAssistantInstructions(e.target.value)}
                rows={4}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
                placeholder="Describe what the assistant should do and how it should behave..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-indigo-800 mb-2 dark:text-indigo-200">Capabilities</label>
              <div className="space-y-2 bg-white p-3 rounded-lg shadow-sm border border-indigo-100 dark:bg-gray-900">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="retrieval"
                    checked={selectedTools.includes('retrieval')}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTools((prev) => [...prev, 'retrieval']);
                      } else {
                        setSelectedTools((prev) => prev.filter((tool) => tool !== 'retrieval'));
                      }
                    }}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded dark:border-gray-600 dark:text-indigo-400"
                  />
                  <label htmlFor="retrieval" className="ml-2 block text-sm text-gray-900 dark:text-white">
                    Knowledge Retrieval
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="code_interpreter"
                    checked={selectedTools.includes('code_interpreter')}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTools((prev) => [...prev, 'code_interpreter']);
                      } else {
                        setSelectedTools((prev) =>
                          prev.filter((tool) => tool !== 'code_interpreter')
                        );
                      }
                    }}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded dark:border-gray-600 dark:text-indigo-400"
                  />
                  <label htmlFor="code_interpreter" className="ml-2 block text-sm text-gray-900 dark:text-white">
                    Data Analysis
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="function"
                    checked={selectedTools.includes('function')}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedTools((prev) => [...prev, 'function']);
                      } else {
                        setSelectedTools((prev) => prev.filter((tool) => tool !== 'function'));
                      }
                    }}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded dark:border-gray-600 dark:text-indigo-400"
                  />
                  <label htmlFor="function" className="ml-2 block text-sm text-gray-900 dark:text-white">
                    Function Calling
                  </label>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={createNewAssistant}
                disabled={isLoading || !assistantName || !assistantInstructions}
                className="w-full inline-flex justify-center items-center px-4 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {isLoading ? (
                  <>
                    <RefreshCw size={18} className="inline mr-2 animate-spin" />
                    Creating Assistant...
                  </>
                ) : (
                  <>
                    <Save size={18} className="mr-2" />
                    Create Assistant
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Messages Area */}
      <div
        ref={messageContainerRef}
        className="flex-1 p-4 overflow-y-auto bg-gray-50 bg-[linear-gradient(to_right,#f9fafb_1px,transparent_1px),linear-gradient(to_bottom,#f9fafb_1px,transparent_1px)] bg-[size:20px_20px] dark:bg-gray-950 dark:bg-none"
      >
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`my-2 flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-800 border border-indigo-100 shadow-md dark:bg-gray-900 dark:text-gray-100'
                }`}
              >
                <div className="flex items-center mb-2">
                  {message.role === 'assistant' ? (
                    <div className="bg-indigo-100 rounded-full p-1 mr-2 dark:bg-indigo-900/40">
                      <Bot size={14} className="text-indigo-600 dark:text-indigo-400" />
                    </div>
                  ) : (
                    <div className="bg-blue-100 rounded-full p-1 mr-2 dark:bg-blue-950/50">
                      <User size={14} className="text-blue-600 dark:text-blue-400" />
                    </div>
                  )}
                  <span className="text-xs opacity-75 font-medium">
                    {message.role === 'assistant' ? 'AI Assistant' : 'You'}
                  </span>
                  <span className="text-xs ml-2 opacity-80">
                    {message.createdAt.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <div className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</div>
              </div>
            </div>
          ))}
          <div ref={messageEndRef} />

          {isLoading && !runId && messages.length === 0 && (
            <div className="flex justify-center my-6">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900/40">
                <RefreshCw className="h-6 w-6 text-indigo-600 animate-spin dark:text-indigo-400" />
              </div>
            </div>
          )}

          {isLoading && runId && (
            <div className="flex items-center space-x-2 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-sm border border-indigo-100 dark:from-blue-950/50 dark:to-indigo-950/50 dark:border-indigo-900">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center dark:bg-indigo-900/40">
                  <Bot size={18} className="text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-white rounded-full flex items-center justify-center p-1">
                  <div className="animate-pulse h-2 w-2 bg-indigo-600 rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex space-x-2 items-center">
                  <p className="text-indigo-700 font-medium text-sm dark:text-indigo-300">Assistant is thinking</p>
                  <div className="flex space-x-1">
                    <div
                      className="h-2 w-2 bg-indigo-600 rounded-full animate-bounce"
                      style={{ animationDelay: '0ms' }}
                    ></div>
                    <div
                      className="h-2 w-2 bg-indigo-600 rounded-full animate-bounce"
                      style={{ animationDelay: '150ms' }}
                    ></div>
                    <div
                      className="h-2 w-2 bg-indigo-600 rounded-full animate-bounce"
                      style={{ animationDelay: '300ms' }}
                    ></div>
                  </div>
                </div>
                <p className="text-xs text-indigo-600 opacity-75 dark:text-indigo-400">
                  Using sophisticated AI to analyze your request...
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="p-4 mt-2 bg-red-50 border border-red-100 rounded-lg text-red-700 text-sm flex items-start dark:bg-red-950/40 dark:text-red-300 dark:border-red-900">
              <div className="bg-red-100 p-1 rounded-full mr-2 mt-0.5 dark:bg-red-950/50">
                <X size={14} className="text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="font-medium">Error</p>
                <p>{error}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white p-4 border-t border-gray-200 dark:bg-gray-900 dark:border-gray-700">
        <div className="flex justify-between items-center mb-3">
          <button
            onClick={() => setShowSettings(true)}
            className="text-indigo-600 hover:text-indigo-800 transition-colors flex items-center text-sm font-medium dark:text-indigo-400"
          >
            <Settings size={16} className="mr-1" />
            Assistant Settings
          </button>

          {assistantId && (
            <button
              onClick={() => {
                // Reset conversation
                setMessages([
                  {
                    id: 'welcome-reset',
                    role: 'assistant',
                    content: "Hello! I'm your AI sales assistant. How can I help you today?",
                    createdAt: new Date(),
                  },
                ]);

                // Create a new thread
                initializeThread();
              }}
              className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center dark:text-indigo-400"
            >
              <MessagesSquare size={16} className="mr-1" />
              New Conversation
            </button>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="relative"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading || !assistantId}
            placeholder={
              !assistantId
                ? 'Configure the assistant first'
                : isLoading
                  ? 'Please wait...'
                  : 'Ask me anything about sales, CRM, or your deals...'
            }
            className="w-full p-4 pr-16 border rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm disabled:bg-gray-100 text-sm dark:disabled:bg-gray-800"
          />
          <button
            aria-label="Send message"
            type="submit"
            disabled={isLoading || !input.trim() || !assistantId}
            className="absolute right-1.5 top-1.5 p-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:from-indigo-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {isLoading ? <RefreshCw size={20} className="animate-spin" /> : <Send size={20} />}
          </button>
        </form>

        {!assistantId && !showSettings && (
          <div className="text-center mt-4">
            <button
              onClick={() => setShowSettings(true)}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
            >
              <Plus size={18} className="mr-1.5" />
              Configure Assistant
            </button>
          </div>
        )}

        <div className="flex justify-between items-center mt-3 px-1 text-xs text-gray-500 dark:text-gray-300">
          <div className="flex items-center space-x-2">
            <Clock size={12} />
            <span>Available 24/7</span>
          </div>
          <div className="text-right">Powered by OpenAI</div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantChat;
