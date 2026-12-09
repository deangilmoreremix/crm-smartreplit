import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, X } from 'lucide-react';
import {
  LandingVideo,
  LandingVideoFeaturePage,
  posterUrl,
  videoUrl,
  videoById,
  videosForPage,
} from '../../../config/landingVideos';
import { videoContent } from '../../../config/landingVideoContent';

export const VideoModal: React.FC<{ video: LandingVideo; onClose: () => void }> = ({
  video,
  onClose,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white hover:text-gray-300"
          aria-label="Close video"
        >
          <X size={28} />
        </button>
        <video
          src={videoUrl(video)}
          poster={posterUrl(video)}
          controls
          autoPlay
          playsInline
          className="w-full rounded-lg bg-black"
        />
        <div className="text-white mt-3 text-sm">
          <p className="font-semibold">{video.title}</p>
          {videoContent[video.id] && (
            <>
              <p className="mt-1 text-gray-200">{videoContent[video.id].blurb}</p>
              <ul className="mt-2 list-disc list-inside text-gray-300">
                {videoContent[video.id].bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const VideoCard: React.FC<{ video: LandingVideo; onPlay: (v: LandingVideo) => void }> = ({
  video,
  onPlay,
}) => (
  <button
    type="button"
    onClick={() => onPlay(video)}
    className="group text-left bg-white rounded-xl shadow-sm hover:shadow-lg border border-gray-100 overflow-hidden transition-shadow"
    data-testid={`video-card-${video.id}`}
  >
    <div className="relative aspect-video bg-gray-100">
      <img src={posterUrl(video)} alt="" loading="lazy" className="w-full h-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/25 transition-colors">
        <span className="bg-white/95 rounded-full p-3 shadow">
          <Play size={22} className="text-blue-600" />
        </span>
      </span>
    </div>
    <div className="p-3">
      <h3 className="font-semibold text-gray-900 text-sm">{video.title}</h3>
      <p className="text-xs text-gray-500 mt-0.5">{video.category} · 20 sec</p>
      {videoContent[video.id] && (
        <p className="text-xs text-gray-600 mt-2 line-clamp-3">{videoContent[video.id].blurb}</p>
      )}
    </div>
  </button>
);

export const VideoGrid: React.FC<{ videos: LandingVideo[] }> = ({ videos }) => {
  const [active, setActive] = useState<LandingVideo | null>(null);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {videos.map((v) => (
          <VideoCard key={v.id} video={v} onPlay={setActive} />
        ))}
      </div>
      {active && <VideoModal video={active} onClose={() => setActive(null)} />}
    </>
  );
};

/** A titled row of demo videos picked by id (for sections without a feature page of their own). */
export const VideoStrip: React.FC<{ ids: string[]; title?: string; className?: string }> = ({
  ids,
  title = 'See it in action',
  className = 'py-12 bg-gray-50',
}) => {
  const videos = ids.map((id) => videoById(id)).filter((v): v is LandingVideo => Boolean(v));
  if (videos.length === 0) return null;
  return (
    <section className={className} data-testid="video-strip">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">{title}</h2>
        <p className="text-center text-gray-600 mb-8">Short demos using sample data.</p>
        <VideoGrid videos={videos} />
      </div>
    </section>
  );
};

const PREVIEW_COUNT = 6;

export const FeatureVideoSection: React.FC<{ page: LandingVideoFeaturePage }> = ({ page }) => {
  const videos = videosForPage(page);
  if (videos.length === 0) return null;
  return (
    <section className="py-16 bg-gray-50" data-testid="feature-video-section">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">See it in action</h2>
        <p className="text-center text-gray-600 mb-10">Short demos using sample data.</p>
        <VideoGrid videos={videos.slice(0, PREVIEW_COUNT)} />
        {videos.length > PREVIEW_COUNT && (
          <div className="text-center mt-8">
            <Link to="/features" className="text-blue-600 hover:text-blue-700 font-medium">
              Watch all demos →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export const DemoVideo: React.FC<{ id: string }> = ({ id }) => {
  const [open, setOpen] = useState(false);
  const video = videoById(id);
  if (!video) return null;
  return (
    <div className="px-6 pt-6" data-testid="demo-video">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-4 bg-white rounded-xl shadow-sm hover:shadow-md border border-gray-100 p-3 pr-6 text-left transition-shadow"
      >
        <span className="relative w-40 aspect-video rounded-lg overflow-hidden bg-gray-100 shrink-0">
          <img
            src={posterUrl(video)}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/10">
            <span className="bg-white/95 rounded-full p-2 shadow">
              <Play size={16} className="text-blue-600" />
            </span>
          </span>
        </span>
        <span>
          <span className="block font-semibold text-gray-900">Watch the 20-second demo</span>
          <span className="block text-sm text-gray-500">{video.title}. Sample data.</span>
        </span>
      </button>
      {open && <VideoModal video={video} onClose={() => setOpen(false)} />}
    </div>
  );
};

/**
 * Muted looping preview that plays only while on screen. Click opens the
 * full video with sound and controls. Optionally shows the blurb underneath.
 */
export const AutoplayVideo: React.FC<{
  id: string;
  className?: string;
  showBlurb?: boolean;
  /** Fill the parent box (cropped) instead of using a 16:9 card. */
  fill?: boolean;
  /** Set false to keep a hidden slide paused. */
  active?: boolean;
}> = ({ id, className = '', showBlurb = false, fill = false, active = true }) => {
  const video = videoById(id);
  const ref = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion) return;
    if (!active) {
      el.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => undefined);
        else el.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduceMotion, active]);

  if (!video) return null;
  const content = videoContent[id];

  return (
    <div className={`${className}${fill ? ' h-full' : ''}`} data-testid={`autoplay-video-${id}`}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`relative block w-full overflow-hidden bg-gray-100 group ${
          fill ? 'h-full' : 'rounded-xl shadow-xl border border-gray-200'
        }`}
        aria-label={`Play ${video.title} with sound`}
      >
        <video
          ref={ref}
          src={videoUrl(video)}
          poster={posterUrl(video)}
          muted
          loop
          playsInline
          preload="metadata"
          className={`w-full ${fill ? 'h-full object-contain' : 'aspect-video object-cover'}`}
        />
        {fill && (
          <span className="absolute top-3 left-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
            Demo video · sample data
          </span>
        )}
        <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 text-white text-xs px-2 py-1 rounded-full opacity-90 group-hover:opacity-100">
          <Play size={12} /> Play with sound
        </span>
      </button>
      {showBlurb && content && (
        <div className="mt-4">
          <p className="text-gray-700">{content.blurb}</p>
          <ul className="mt-2 space-y-1 text-sm text-gray-600 list-disc list-inside">
            {content.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      )}
      {open && <VideoModal video={video} onClose={() => setOpen(false)} />}
    </div>
  );
};
