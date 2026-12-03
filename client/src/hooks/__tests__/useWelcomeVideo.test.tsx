import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { OPEN_VIDEO_EVENT } from '../../lib/videoEvents';

const auth = { user: { id: 'u1' } as any, isAuthenticated: true };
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

  it('does nothing off the dashboard, while loading, or on small screens', () => {
    renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/contacts') });
    renderHook(() => useWelcomeVideo(true), { wrapper: wrap('/dashboard') });
    Object.defineProperty(window, 'innerWidth', { value: 400, configurable: true });
    renderHook(() => useWelcomeVideo(false), { wrapper: wrap('/dashboard') });
    act(() => void vi.advanceTimersByTime(3000));
    expect(opened).toEqual([]);
  });
});
