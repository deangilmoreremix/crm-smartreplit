import React, { useRef, useState } from 'react';
import { VIDEOS, videoCrossOrigin } from '../../config/videos';
import { openVideo, trackVideo } from '../../lib/videoEvents';

const LandingVideoSection: React.FC = () => {
  const video = VIDEOS.main;
  const [failed, setFailed] = useState(false);
  const opened = useRef(false);

  return (
    <section className="relative z-10 bg-white pt-20" aria-labelledby="landing-video-heading">
      <div className="bg-gray-900 px-4 py-10">
        <div className="mx-auto max-w-5xl text-center">
          <h2 id="landing-video-heading" className="text-2xl font-bold text-white md:text-3xl">
            Watch SmartCRM in action
          </h2>
          <p className="mt-2 text-gray-300">
            See the whole platform in about {video.durationLabel.split(':')[0]} minutes, built for
            sales teams and agencies.
          </p>
          {failed ? (
            <div
              className="video-frame mt-5 flex aspect-video w-full items-center justify-center rounded-xl bg-black px-6 text-center text-white"
              role="alert"
            >
              This video couldn&apos;t be loaded. Please refresh the page to try again.
            </div>
          ) : (
            <video
              className="video-frame mt-5 aspect-video w-full rounded-xl bg-black"
              src={video.src}
              crossOrigin={videoCrossOrigin(video.src)}
              poster={video.poster}
              controls
              playsInline
              preload="none"
              onError={() => setFailed(true)}
              onPlay={() => {
                if (opened.current) return;
                opened.current = true;
                trackVideo('video_open', { video_id: video.id, source: 'landing_section' });
              }}
              onEnded={() =>
                trackVideo('video_complete', { video_id: video.id, source: 'landing_section' })
              }
            >
              {video.captions && (
                <track kind="captions" src={video.captions} srcLang="en" label="English" />
              )}
            </video>
          )}
          <button
            type="button"
            onClick={() => openVideo('trailer', 'landing_section')}
            className="mt-4 text-sm font-medium text-violet-300 underline-offset-4 hover:text-violet-200 hover:underline"
          >
            Short on time? Watch the 70-second trailer
          </button>
        </div>
      </div>
    </section>
  );
};

export default LandingVideoSection;
