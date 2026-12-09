import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, act, fireEvent } from '@testing-library/react';
import VideoPlayerModal from '../VideoPlayerModal';
import FeatureVideo from '../FeatureVideo';
import { getVideo } from '../../../config/videos';
import { openVideo, trackVideo, VIDEO_CLOSED_EVENT } from '../../../lib/videoEvents';

describe('video registry', () => {
  it('has the full cuts and feature clips', () => {
    ['main', 'trailer', 'contacts', 'pipeline'].forEach((id) =>
      expect(getVideo(id)?.src).toMatch(/\.mp4$/)
    );
    expect(getVideo('nope')).toBeUndefined();
  });
});

describe('VideoPlayerModal', () => {
  beforeEach(() => {
    (window as any).dataLayer = [];
  });

  it('opens on the open event and closes on Escape, announcing closure', () => {
    const closed = vi.fn();
    window.addEventListener(VIDEO_CLOSED_EVENT, closed);
    render(<VideoPlayerModal />);
    expect(screen.queryByRole('dialog')).toBeNull();
    act(() => openVideo('main', 'test'));
    expect(screen.getByRole('dialog', { name: /full walkthrough/i })).toBeTruthy();
    expect((window as any).dataLayer[0]).toMatchObject({ event: 'video_open', video_id: 'main' });
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(closed).toHaveBeenCalled();
    window.removeEventListener(VIDEO_CLOSED_EVENT, closed);
  });

  it('ignores unknown video ids', () => {
    render(<VideoPlayerModal />);
    act(() => openVideo('missing', 'test'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});

describe('failure handling', () => {
  it('shows a message when the video fails to load', () => {
    render(<VideoPlayerModal />);
    act(() => openVideo('main', 'test'));
    fireEvent.error(document.querySelector('video') as HTMLVideoElement);
    expect(screen.getByRole('alert').textContent).toMatch(/couldn.t be loaded/i);
  });

  it('does not throw when dataLayer is not an array', () => {
    (window as any).dataLayer = {};
    expect(() => trackVideo('video_open', { video_id: 'main' })).not.toThrow();
    expect(Array.isArray((window as any).dataLayer)).toBe(true);
  });
});

describe('FeatureVideo', () => {
  it('renders nothing for an unknown id and a button for a known one', () => {
    const { container, rerender } = render(<FeatureVideo id="missing" />);
    expect(container.firstChild).toBeNull();
    rerender(<FeatureVideo id="contacts" />);
    expect(screen.getByRole('button', { name: /play video/i })).toBeTruthy();
  });
});
