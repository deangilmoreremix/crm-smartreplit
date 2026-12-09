import React from 'react';
import { Link } from 'react-router-dom';

import FeatureVideo from '../../../components/video/FeatureVideo';
import LandingHeader from '../components/LandingHeader';
import LandingFooter from '../components/LandingFooter';
import { VideoStrip } from '../components/FeatureVideos';

type VideoFeaturePageProps = {
  videoId: string;
  title: string;
  intro: string;
  points: string[];
  extraVideoIds?: string[];
};

const VideoFeaturePage: React.FC<VideoFeaturePageProps> = ({
  videoId,
  title,
  intro,
  points,
  extraVideoIds,
}) => (
  <div className="bg-white">
    <LandingHeader />
    <section className="bg-gradient-to-b from-white to-blue-50 pt-32 pb-12">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">{title}</h1>
        <p className="mb-8 text-xl leading-relaxed text-gray-600">{intro}</p>
        <FeatureVideo id={videoId} />
      </div>
    </section>
    <section className="py-12">
      <div className="container mx-auto max-w-3xl px-4">
        <ul className="space-y-3 text-lg text-gray-700">
          {points.map((point) => (
            <li key={point} className="flex items-start">
              <span className="mr-3 mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-violet-500" />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link
            to="/signup"
            className="inline-block rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 font-medium text-white transition duration-300 hover:shadow-lg"
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </section>
    {extraVideoIds && <VideoStrip ids={extraVideoIds} />}
    <LandingFooter />
  </div>
);

export default VideoFeaturePage;
