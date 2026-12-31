import React from 'react';
import { Play } from 'lucide-react';
import { getVideo } from '../../config/videos';
import { openVideo } from '../../lib/videoEvents';

type Props = { id: string; source?: string; className?: string; showLabel?: boolean };

const FeatureVideo: React.FC<Props> = ({
  id,
  source = 'feature_page',
  className = '',
  showLabel = true,
}) => {
  const video = getVideo(id);
  if (!video) return null;
  return (
    <button
      type="button"
      onClick={() => openVideo(id, source)}
      aria-label={`Play video: ${video.title}`}
      className={`group relative block w-full video-frame overflow-hidden rounded-xl bg-gray-900 ${className}`}
    >
      <img src={video.poster} alt="" loading="lazy" className="aspect-video w-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/20">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-blue-600 shadow-lg dark:text-blue-400">
          <Play size={28} className="ml-1" />
        </span>
      </span>
      {showLabel ? (
        <span className="absolute bottom-3 left-3 rounded bg-black/70 px-2 py-1 text-sm text-white">
          {video.title} · {video.durationLabel}
        </span>
      ) : (
        <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-1 text-xs text-white">
          {video.durationLabel}
        </span>
      )}
    </button>
  );
};

export default FeatureVideo;
