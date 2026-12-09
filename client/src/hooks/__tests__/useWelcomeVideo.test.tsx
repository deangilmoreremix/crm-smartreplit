import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { OPEN_VIDEO_EVENT, VIDEO_CLOSED_EVENT } from '../../lib/videoEvents';

const auth: { user: any; isAuthenticated: boolean } = { user: { id: 'u1' }, isAuthenticated: true };
vi.mock('../../contexts/AuthContext', () => ({ useAuth: () => auth }));

import { useWelcomeVideo } from '../useWelcomeVideo';

const wrap =
  (path: string) =>
  ({ children }: { children: React.ReactNode }) => (
    <MemoryRouter initialEntries={[path]}>{children}</MemoryRouter>
  );

describe('useWelcomeVideo', () => {
  const opened: string[] = [];
  const onOpen = (e: Event) => opened.push((e as CustomEvent).detail.id);

  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    auth.user = { id: 'u1' };
    opened.length = 0;
    Object.defineProperty(window, 'innerWidth', { value: 1280, configurable: true });
    window.addEventListener(OPEN_VIDEO_EVENT, onOpen);
  });
  afterEach(() => {
    window.removeEventListener(OPEN_VIDEO_EVENT, onOpen);
    vi.useRealTimers();
  });

  it('opens the full walkthrough once on the dashboard', () => {
    const { result } = renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/dashboard') });
    expect(result.current).toBe(true);
    act(() => void vi.advanceTimersByTime(2100));
    expect(opened).toEqual(['main']);
    renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/dashboard') });
    act(() => void vi.advanceTimersByTime(2100));
    expect(opened).toEqual(['main']);
  });

  it('opens once for an anonymous visitor on the home page, and not again after sign-in', () => {
    auth.user = null;
    renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/') });
    act(() => void vi.advanceTimersByTime(2100));
    expect(opened).toEqual(['main']);
    auth.user = { id: 'u1' };
    renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/dashboard') });
    act(() => void vi.advanceTimersByTime(2100));
    expect(opened).toEqual(['main']);
  });

  it('releases other modals if cancelled before opening, and until closed once open', () => {
    const { result, unmount } = renderHook(() => useWelcomeVideo(false), {
      wrapper: wrap('/dashboard'),
    });
    expect(result.current).toBe(true);
    unmount();
    const second = renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/contacts') });
    expect(second.result.current).toBe(false);

    const third = renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/dashboard') });
    act(() => void vi.advanceTimersByTime(2100));
    expect(opened).toEqual(['main']);
    third.rerender();
    expect(third.result.current).toBe(true);
    act(() => void window.dispatchEvent(new CustomEvent(VIDEO_CLOSED_EVENT)));
    expect(third.result.current).toBe(false);
  });

  it('does nothing on other pages, while loading, or on small screens', () => {
    renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/contacts') });
    renderHook(() => useWelcomeVideo(true), { wrapper: wrap('/dashboard') });
    Object.defineProperty(window, 'innerWidth', { value: 400, configurable: true });
    renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/dashboard') });
    act(() => void vi.advanceTimersByTime(3000));
    expect(opened).toEqual([]);
  });

  it('skips the automatic popup when a video is opened by hand during the delay', () => {
    const { result } = renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/') });
    expect(result.current).toBe(true);
    act(() => {
      window.dispatchEvent(
        new CustomEvent(OPEN_VIDEO_EVENT, { detail: { id: 'trailer', source: 'landing_section' } })
      );
    });
    act(() => void vi.advanceTimersByTime(2100));
    // Only the manual open (our own dispatch is not recorded as the popup's 'main').
    expect(opened).toEqual(['trailer']);
    // Stays held until the player reports it closed, then releases other modals.
    expect(result.current).toBe(true);
    act(() => void window.dispatchEvent(new CustomEvent(VIDEO_CLOSED_EVENT)));
    expect(result.current).toBe(false);
  });
});
