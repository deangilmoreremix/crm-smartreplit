import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { OPEN_VIDEO_EVENT, VIDEO_CLOSED_EVENT, openVideo } from '../lib/videoEvents';

const KEY_PREFIX = 'smartcrm-welcome-video:v1:';
const VISITOR_KEY = `${KEY_PREFIX}visitor`;
const SHOW_DELAY_MS = 2000;
const MIN_POPUP_WIDTH = 640;
const POPUP_PATHS = ['/', '/dashboard'];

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
 * Opens the full walkthrough once per browser when someone lands on the home page,
 * and once per signed-in user on their dashboard. Anyone who already saw it as a
 * visitor is not shown it again after signing in.
 * Returns true while the popup is pending or open so other modals can wait.
 */
export const useWelcomeVideo = (loading: boolean): boolean => {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const [active, setActive] = useState(false);

  const eligible =
    !loading &&
    POPUP_PATHS.includes(pathname) &&
    window.self === window.top &&
    window.innerWidth >= MIN_POPUP_WIDTH;
  const userKey = user ? `${KEY_PREFIX}${user.id}` : null;
  const alreadySeen =
    safeGet(VISITOR_KEY) !== null || (userKey ? safeGet(userKey) !== null : false);

  const shown = useRef(false);

  useEffect(() => {
    const onClosed = () => setActive(false);
    window.addEventListener(VIDEO_CLOSED_EVENT, onClosed);
    return () => window.removeEventListener(VIDEO_CLOSED_EVENT, onClosed);
  }, []);

  useEffect(() => {
    if (!eligible || alreadySeen) return;
    setActive(true);
    const timer = setTimeout(() => {
      const now = new Date().toISOString();
      shown.current = true;
      safeSet(VISITOR_KEY, now);
      if (userKey) safeSet(userKey, now);
      openVideo('main', 'welcome_popup');
    }, SHOW_DELAY_MS);
    // Someone opened a video themselves during the delay: keep their choice and do not
    // follow it with the automatic popup. The player's close event releases other modals.
    const onManualOpen = (e: Event) => {
      const source = (e as CustomEvent<{ source?: string }>).detail?.source;
      if (source === 'welcome_popup') return;
      clearTimeout(timer);
      shown.current = true;
      safeSet(VISITOR_KEY, new Date().toISOString());
    };
    window.addEventListener(OPEN_VIDEO_EVENT, onManualOpen);
    return () => {
      window.removeEventListener(OPEN_VIDEO_EVENT, onManualOpen);
      clearTimeout(timer);
      // Cancelled before it opened (e.g. navigated away): release other modals.
      // Once opened, stay active until the player announces it closed.
      if (!shown.current) setActive(false);
    };
  }, [eligible, alreadySeen, userKey]);

  return active;
};
