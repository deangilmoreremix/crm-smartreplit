import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { VIDEOS, getVideo } from '../../config/videos';
import { OPEN_VIDEO_EVENT, VIDEO_CLOSED_EVENT, trackVideo } from '../../lib/videoEvents';

type OpenDetail = { id: string; source: string };

const MILESTONES = [25, 50, 75];

const VideoPlayerModal: React.FC = () => {
  const [videoId, setVideoId] = useState<string | null>(null);
  const [source, setSource] = useState('unknown');
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const fired = useRef<Set<number>>(new Set());
  const video = videoId ? getVideo(videoId) : undefined;

  useEffect(() => {
    const onOpen = (e: Event) => {
      const { id, source: src } = (e as CustomEvent<OpenDetail>).detail;
      if (!getVideo(id)) return;
      fired.current = new Set();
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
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
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={close}
    >
      <div
        className="relative w-full max-w-5xl rounded-xl bg-gray-900 shadow-2xl"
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
        <video
          ref={videoRef}
          key={video.id}
          className="aspect-video w-full rounded-b-xl bg-black"
          src={video.src}
          poster={video.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
          onTimeUpdate={onTimeUpdate}
          onEnded={() => trackVideo('video_complete', { video_id: video.id, source })}
        >
          {video.captions && (
            <track kind="captions" src={video.captions} srcLang="en" label="English" default />
          )}
        </video>
        <div className="flex flex-wrap gap-2 px-4 py-3">
          {Object.values(VIDEOS)
            .filter((v) => ['main', 'sales', 'agency'].includes(v.id) && v.id !== video.id)
            .map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  fired.current = new Set();
                  setVideoId(v.id);
                  trackVideo('video_open', { video_id: v.id, source: 'modal_switch' });
                }}
                className="rounded-full border border-white/30 px-3 py-1 text-sm text-white hover:bg-white/10"
              >
                Switch to: {v.title} ({v.durationLabel})
              </button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerModal;
