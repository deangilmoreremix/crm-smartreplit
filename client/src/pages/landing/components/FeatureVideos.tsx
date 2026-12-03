import React, { useEffect, useState } from 'react';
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

const VideoModal: React.FC<{ video: LandingVideo; onClose: () => void }> = ({ video, onClose }) => {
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
        <p className="text-white mt-3 text-sm">
          {video.title}. Demo with sample data.
        </p>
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
      <img
        src={posterUrl(video)}
        alt=""
        loading="lazy"
        className="w-full h-full object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/25 transition-colors">
        <span className="bg-white/95 rounded-full p-3 shadow">
          <Play size={22} className="text-blue-600" />
        </span>
      </span>
    </div>
    <div className="p-3">
      <h3 className="font-semibold text-gray-900 text-sm">{video.title}</h3>
      <p className="text-xs text-gray-500 mt-0.5">{video.category} · 20 sec</p>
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

const PREVIEW_COUNT = 6;

export const FeatureVideoSection: React.FC<{ page: LandingVideoFeaturePage }> = ({ page }) => {
  const videos = videosForPage(page);
  if (videos.length === 0) return null;
  return (
    <section className="py-16 bg-gray-50" data-testid="feature-video-section">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">See it in action</h2>
        <p className="text-center text-gray-600 mb-10">
          Short demos using sample data.
        </p>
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
          <img src={posterUrl(video)} alt="" loading="lazy" className="w-full h-full object-cover" />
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
