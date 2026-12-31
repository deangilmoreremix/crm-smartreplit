// Remote Product Research Module Loader
import React, { useRef, useState, useEffect } from 'react';
import { ExternalLink, RefreshCw, Wifi, WifiOff } from 'lucide-react';

interface RemoteProductResearchLoaderProps {
  showHeader?: boolean;
}

const RemoteProductResearchLoader: React.FC<RemoteProductResearchLoaderProps> = ({
  showHeader = false,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const REMOTE_URL = 'https://product-research-mod-uay0.bolt.host/';

  useEffect(() => {
    const iframe = iframeRef.current;
    if (iframe) {
      const handleLoad = () => {
        setError(null);
        setIsConnected(true);
      };

      const handleError = () => {
        setError('Network error: Could not connect to the product research module.');
        setIsConnected(false);
      };

      iframe.addEventListener('load', handleLoad);
      iframe.addEventListener('error', handleError);

      return () => {
        iframe.removeEventListener('load', handleLoad);
        iframe.removeEventListener('error', handleError);
      };
    }
  }, []);

  const handleRefresh = () => {
    if (iframeRef.current) {
      setError(null);
      iframeRef.current.src = iframeRef.current.src;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {showHeader && (
        <div className="flex items-center justify-between p-2 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">Product Research</h3>
            {isConnected ? (
              <div className="flex items-center text-green-600 text-xs dark:text-green-400">
                <Wifi className="w-3 h-3 mr-1" />
                Connected
              </div>
            ) : (
              <div className="flex items-center text-gray-500 text-xs dark:text-gray-300">
                <WifiOff className="w-3 h-3 mr-1" />
                Disconnected
              </div>
            )}
          </div>

          <button
            onClick={handleRefresh}
            disabled={false}
            className="flex items-center px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50"
          >
            <RefreshCw className="w-3 h-3 mr-1" />
            Refresh
          </button>
        </div>
      )}

      <div className="flex-1 relative">
        {error && (
          <div className="absolute inset-0 flex items-center justify-center bg-red-50 dark:bg-red-900/20">
            <div className="text-center p-4">
              <div className="text-red-600 mb-2 dark:text-red-400">
                <svg
                  className="w-8 h-8 mx-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h4 className="text-sm font-medium text-red-800 dark:text-red-200 mb-1">
                Product Research Unavailable
              </h4>
              <p className="text-xs text-red-600 dark:text-red-300 mb-2">{error}</p>
              <button
                onClick={handleRefresh}
                className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        <iframe
          ref={iframeRef}
          src={REMOTE_URL}
          className="w-full h-full border-0"
          title="Product Research Module"
          style={{ minHeight: '600px', height: 'calc(100vh - 120px)' }}
          allow="clipboard-read; clipboard-write; fullscreen; microphone; camera; web-share"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-downloads"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default RemoteProductResearchLoader;
