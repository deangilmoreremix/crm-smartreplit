import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { VIDEO_CLOSED_EVENT, openVideo } from '../lib/videoEvents';

const KEY_PREFIX = 'smartcrm-welcome-video:v1:';
const SHOW_DELAY_MS = 2000;

const safeGet = (k: string): string | null => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const safeSet = (k: string, v: string): void => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* storage unavailable: popup may repeat, which is harmless */
  }
};

/**
 * Opens the full walkthrough once per user on their first dashboard visit.
 * Returns true while the popup is pending or open so other modals can wait.
 */
export const useWelcomeVideo = (loading: boolean): boolean => {
  const { user, isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  const [active, setActive] = useState(false);

  const eligible =
    isAuthenticated &&
    !loading &&
    pathname === '/dashboard' &&
    window.self === window.top &&
    window.innerWidth >= 640;
  const key = user ? `${KEY_PREFIX}${user.id}` : null;
  const alreadySeen = key ? safeGet(key) !== null : true;

  useEffect(() => {
    if (!eligible || !key || alreadySeen) return;
    setActive(true);
    const timer = setTimeout(() => {
      safeSet(key, new Date().toISOString());
      openVideo('main', 'welcome_popup');
    }, SHOW_DELAY_MS);
    const onClosed = () => setActive(false);
    window.addEventListener(VIDEO_CLOSED_EVENT, onClosed);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(VIDEO_CLOSED_EVENT, onClosed);
    };
  }, [eligible, key, alreadySeen]);

  return active;
};
