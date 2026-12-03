import React, { useState } from 'react';
import { VIDEOS } from '../../config/videos';
import { trackVideo } from '../../lib/videoEvents';

const TABS = ['main', 'sales', 'agency'] as const;
const TAB_LABEL: Record<(typeof TABS)[number], string> = {
  main: 'Full walkthrough',
  sales: 'For sales teams',
  agency: 'For agencies',
};

const LandingVideoSection: React.FC = () => {
  const [active, setActive] = useState<(typeof TABS)[number]>('main');
  const video = VIDEOS[active];

  return (
    <section className="bg-gray-900 py-10 px-4" aria-labelledby="landing-video-heading">
      <div className="mx-auto max-w-5xl text-center">
        <h2 id="landing-video-heading" className="text-2xl font-bold text-white md:text-3xl">
          Watch SmartCRM in action
        </h2>
        <p className="mt-2 text-gray-300">
          See the whole platform in about 12 minutes, built for sales teams and agencies.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2" role="tablist">
          {TABS.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active === id}
              onClick={() => {
                setActive(id);
                trackVideo('video_tab', { video_id: id, source: 'landing_section' });
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === id
                  ? 'bg-white text-gray-900'
                  : 'border border-white/30 text-white hover:bg-white/10'
              }`}
            >
              {TAB_LABEL[id]} ({VIDEOS[id].durationLabel})
            </button>
          ))}
        </div>
        <video
          key={video.id}
          className="mt-5 aspect-video w-full rounded-xl bg-black shadow-2xl"
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="none"
          onPlay={() => trackVideo('video_open', { video_id: video.id, source: 'landing_section' })}
          onEnded={() =>
            trackVideo('video_complete', { video_id: video.id, source: 'landing_section' })
          }
        >
          {video.captions && (
            <track kind="captions" src={video.captions} srcLang="en" label="English" />
          )}
        </video>
      </div>
    </section>
  );
};

export default LandingVideoSection;
