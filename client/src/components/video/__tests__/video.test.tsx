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

describe('keyboard focus', () => {
  it('keeps Tab inside the dialog and restores focus to the opener on close', () => {
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    opener.focus();
    render(<VideoPlayerModal />);
    act(() => openVideo('main', 'test'));
    const dialog = screen.getByRole('dialog');
    const close = screen.getByRole('button', { name: /close video/i });
    expect(document.activeElement).toBe(close);

    // Tabbing past the video reaches the end boundary, which hands focus back to Close.
    fireEvent.focus(screen.getByTestId('focus-end'));
    expect(document.activeElement).toBe(close);

    // Shift+Tabbing back past Close reaches the start boundary, which lands on the video.
    const video = dialog.querySelector('video') as HTMLVideoElement;
    fireEvent.focus(screen.getByTestId('focus-start'));
    expect(document.activeElement).toBe(video);

    // Tab on the video itself is not cancelled, so its native controls stay reachable.
    expect(fireEvent.keyDown(video, { key: 'Tab' })).toBe(true);

    // Focus that has left the dialog is pulled back in.
    opener.focus();
    fireEvent.keyDown(window, { key: 'Tab' });
    expect(document.activeElement).toBe(close);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(document.activeElement).toBe(opener);
    opener.remove();
  });

  it('lets the overlay scroll and caps the player height', () => {
    render(<VideoPlayerModal />);
    act(() => openVideo('main', 'test'));
    expect(screen.getByRole('dialog').className).toMatch(/overflow-y-auto/);
    expect(document.querySelector('video')?.className).toMatch(/max-h-\[calc\(100dvh/);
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

describe('VideoFeaturePage and tour entry points', () => {
  it('registers the three clip ids the new feature pages use', async () => {
    const { getVideo } = await import('../../../config/videos');
    ['communication', 'analytics', 'white-label'].forEach((id) =>
      expect(getVideo(id)).toBeDefined()
    );
  });
});

describe('landing video layers', () => {
  it('sits above the page-wide background layer so it can be clicked', async () => {
    const { default: LandingVideoSection } = await import('../../landing/LandingVideoSection');
    const { default: FeatureVideoGrid } = await import('../../landing/FeatureVideoGrid');
    const { MemoryRouter } = await import('react-router-dom');
    const { container } = render(
      <MemoryRouter>
        <LandingVideoSection />
        <FeatureVideoGrid />
      </MemoryRouter>
    );
    expect(container.querySelector('section')?.className).toMatch(/relative z-10/);
    expect(container.querySelector('.grid')?.className).toMatch(/relative z-10/);
  });
});

describe('opening the player while another video plays', () => {
  it('pauses other videos on the page', () => {
    const other = document.createElement('video');
    const pause = vi.spyOn(other, 'pause').mockImplementation(() => {});
    document.body.appendChild(other);
    render(<VideoPlayerModal />);
    act(() => openVideo('trailer', 'test'));
    expect(pause).toHaveBeenCalled();
    other.remove();
  });
});

describe('landing section analytics', () => {
  it('reports video_open once even if playback is paused and resumed', async () => {
    const { default: LandingVideoSection } = await import('../../landing/LandingVideoSection');
    const w = window as unknown as { dataLayer: unknown[] };
    w.dataLayer = [];
    const { container } = render(<LandingVideoSection />);
    const video = container.querySelector('video') as HTMLVideoElement;
    fireEvent.play(video);
    fireEvent.pause(video);
    fireEvent.play(video);
    const opens = w.dataLayer.filter((e) => (e as { event?: string }).event === 'video_open');
    expect(opens).toHaveLength(1);
  });
});

describe('registered video files', () => {
  it('has a video, poster and captions file on disk for every entry', async () => {
    const fs = await import('node:fs');
    const path = await import('node:path');
    const { VIDEOS } = await import('../../../config/videos');
    const dir = path.resolve(process.cwd(), 'client/public/videos') + path.sep;
    const entries = Object.values(VIDEOS);
    expect(entries.length).toBeGreaterThanOrEqual(9);
    entries.forEach((v) => {
      [v.src, v.poster, v.captions].forEach((url) => {
        const name = String(url).split('/').pop() as string;
        expect(fs.existsSync(dir + name), `${name} is missing`).toBe(true);
      });
    });
  });
});

describe('cross-origin captions', () => {
  it('requests CORS only for external video URLs', async () => {
    const { videoCrossOrigin } = await import('../../../config/videos');
    expect(videoCrossOrigin('/videos/main.mp4')).toBeUndefined();
    expect(videoCrossOrigin('https://x.supabase.co/storage/v1/object/public/b/main.mp4')).toBe(
      'anonymous'
    );
  });
});
