import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { getVideo, videoCrossOrigin } from '../../config/videos';
import { OPEN_VIDEO_EVENT, VIDEO_CLOSED_EVENT, trackVideo } from '../../lib/videoEvents';

type OpenDetail = { id: string; source: string };

const MILESTONES = [25, 50, 75];

const VideoPlayerModal: React.FC = () => {
  const [videoId, setVideoId] = useState<string | null>(null);
  const [source, setSource] = useState('unknown');
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const fired = useRef<Set<number>>(new Set());
  const video = videoId ? getVideo(videoId) : undefined;

  useEffect(() => {
    const onOpen = (e: Event) => {
      const { id, source: src } = (e as CustomEvent<OpenDetail>).detail;
      if (!getVideo(id)) return;
      document.querySelectorAll('video').forEach((v) => v.pause());
      fired.current = new Set();
      setFailed(false);
      setSource(src);
      setVideoId(id);
      trackVideo('video_open', { video_id: id, source: src });
    };
    window.addEventListener(OPEN_VIDEO_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_VIDEO_EVENT, onOpen);
  }, []);

  const close = useCallback(() => {
    videoRef.current?.pause();
    setVideoId(null);
    window.dispatchEvent(new CustomEvent(VIDEO_CLOSED_EVENT));
  }, []);

  useEffect(() => {
    if (!video) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, video[controls], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute('disabled'));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!dialogRef.current.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, [video, close]);

  if (!video) return null;

  const onTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    if (!v.duration) return;
    const pct = (v.currentTime / v.duration) * 100;
    MILESTONES.forEach((m) => {
      if (pct >= m && !fired.current.has(m)) {
        fired.current.add(m);
        trackVideo('video_progress', { video_id: video.id, percent: m, source });
      }
    });
  };

  return (
    <div
      className="fixed inset-0 z-[10000] overflow-y-auto bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={close}
    >
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          ref={dialogRef}
          className="video-frame relative w-full max-w-5xl rounded-xl bg-gray-900"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-4 py-3 text-white">
            <div>
              <h2 className="text-lg font-semibold">{video.title}</h2>
              <p className="text-sm text-gray-300">{video.description}</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close video"
              className="rounded-full p-2 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <X size={20} />
            </button>
          </div>
          {failed ? (
            <div
              className="flex aspect-video max-h-[calc(100dvh-7rem)] w-full items-center justify-center rounded-b-xl bg-black px-6 text-center text-white"
              role="alert"
            >
              This video couldn&apos;t be loaded. Please check your connection and try again.
            </div>
          ) : (
            <video
              ref={videoRef}
              key={video.id}
              crossOrigin={videoCrossOrigin(video.src)}
              className="aspect-video max-h-[calc(100dvh-7rem)] w-full rounded-b-xl bg-black"
              src={video.src}
              poster={video.poster}
              controls
              tabIndex={0}
              autoPlay
              playsInline
              preload="metadata"
              onError={() => setFailed(true)}
              onTimeUpdate={onTimeUpdate}
              onEnded={() => trackVideo('video_complete', { video_id: video.id, source })}
            >
              {video.captions && (
                <track kind="captions" src={video.captions} srcLang="en" label="English" default />
              )}
            </video>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerModal;
