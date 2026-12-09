import React, { useState } from 'react';
import LandingHeader from '../components/LandingHeader';
import LandingFooter from '../components/LandingFooter';
import { VideoGrid } from '../components/FeatureVideos';
import { LANDING_VIDEOS, VIDEO_CATEGORIES } from '../../../config/landingVideos';
import ContactNetworkHero from '../../../components/landing/ContactNetworkHero';

const FeaturesIndexPage: React.FC = () => {
  const [category, setCategory] = useState<string>('All');
  const shown =
    category === 'All' ? null : LANDING_VIDEOS.filter((v) => v.category === category);

  return (
    <div className="bg-white">
      <LandingHeader />
      <section className="relative overflow-hidden pt-32 pb-10 bg-gradient-to-b from-white to-blue-50">
        {/* Decorative, lazy-loaded; static SVG on low-power devices / reduced motion */}
        <ContactNetworkHero className="absolute inset-y-0 right-0 hidden w-1/2 opacity-70 md:block" />
        <div className="container relative mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Every feature,{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              in 20 seconds
            </span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {LANDING_VIDEOS.length} short demos grouped by area. All demos use sample data.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {['All', ...VIDEO_CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  category === c
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12">
        <div className="container mx-auto px-4 space-y-14">
          {(shown ? [category] : [...VIDEO_CATEGORIES]).map((c) => {
            const vids = shown ?? LANDING_VIDEOS.filter((v) => v.category === c);
            const list = vids.filter((v) => v.category === c);
            return (
              <div key={c} id={c.toLowerCase().replace(/[^a-z]+/g, '-')}>
                <h2 className="text-2xl font-bold text-gray-900 mb-5">
                  {c} <span className="text-gray-600 text-lg font-normal">({list.length})</span>
                </h2>
                <VideoGrid videos={list} />
              </div>
            );
          })}
        </div>
      </section>
      <LandingFooter />
    </div>
  );
};

export default FeaturesIndexPage;
