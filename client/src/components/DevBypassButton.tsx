import React, { useState, useEffect } from 'react';
import { Code2, Power } from 'lucide-react';

export const DevBypassButton: React.FC = () => {
  const [isDev, setIsDev] = useState(false);
  const [isDevMode, setIsDevMode] = useState(false);

  useEffect(() => {
    // Development hosts only, matching ALLOWED_DEV_DOMAINS in AuthContext. Production domains
    // (e.g. smartcrm.vip) must not show a developer toggle to visitors.
    const hostname = window.location.hostname;

    const isDevelopmentEnvironment =
      (hostname.includes('localhost') ||
        hostname.includes('replit.dev') ||
        hostname.includes('github.dev') ||
        hostname.includes('app.github.dev')) &&
      !hostname.includes('replit.app');

    setIsDev(isDevelopmentEnvironment);

    // Check if dev mode is currently enabled
    const devModeEnabled = localStorage.getItem('smartcrm-dev-mode') === 'true';
    setIsDevMode(devModeEnabled);
  }, []);

  const toggleDevMode = () => {
    if (!isDev) {
      return;
    }

    if (isDevMode) {
      // Disable dev mode
      localStorage.removeItem('smartcrm-dev-mode');
      localStorage.removeItem('dev-user-session');
      localStorage.removeItem('sb-supabase-auth-token');
      setIsDevMode(false);
      alert('Dev mode disabled. Refresh page to log in normally.');
    } else {
      // Enable dev mode
      localStorage.setItem('smartcrm-dev-mode', 'true');
      setIsDevMode(true);
      alert('Dev mode enabled. Refreshing page...');
      window.location.reload();
    }
  };

  if (!isDev) {
    return null;
  }

  return (
    <button
      onClick={toggleDevMode}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
        isDevMode
          ? 'bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 border border-purple-500/30'
          : 'bg-gray-500/20 text-gray-400 hover:bg-gray-500/30 border border-gray-500/30 dark:text-gray-300'
      }`}
      title={isDevMode ? 'Dev mode enabled - click to disable' : 'Click to enable dev mode'}
      data-testid="button-dev-bypass"
    >
      <Code2 size={14} />
      <span>Dev</span>
      <Power size={12} className={isDevMode ? 'text-purple-400' : 'text-gray-400'} />
    </button>
  );
};

export default DevBypassButton;
