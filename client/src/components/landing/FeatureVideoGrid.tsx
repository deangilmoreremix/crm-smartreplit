import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import FeatureVideo from '../video/FeatureVideo';
import { getVideo } from '../../config/videos';

type Card = { id: string; title: string; description: string; page?: string };

const CARDS: Card[] = [
  {
    id: 'trailer',
    title: 'SmartCRM in 70 Seconds',
    description: 'A fast look at everything in one platform.',
  },
  {
    id: 'contacts',
    title: 'Contact Management',
    description:
      'Organize and track all your contacts, leads, and accounts in one unified database.',
    page: '/features/contacts',
  },
  {
    id: 'pipeline',
    title: 'Deal Pipeline',
    description:
      'Visualize and optimize your sales pipeline with drag-and-drop simplicity and AI insights.',
    page: '/features/pipeline',
  },
  {
    id: 'ai-tools',
    title: 'AI Sales Tools',
    description:
      'Access 20+ AI tools to automate tasks, get insights, and personalize your sales approach.',
    page: '/features/ai-tools',
  },
  {
    id: 'ai-assistant',
    title: 'AI Assistant',
    description:
      'Work with a context-aware AI assistant that remembers conversations and takes actions for you.',
    page: '/features/ai-assistant',
  },
  {
    id: 'communication',
    title: 'Communications',
    description: 'Unified communication hub for email, calls, messages, and video in one place.',
    page: '/features/communication',
  },
  {
    id: 'analytics',
    title: 'Analytics and Goals',
    description:
      'See revenue, contacts, and conversion in one dashboard and track progress against goals.',
    page: '/features/analytics',
  },
  {
    id: 'white-label',
    title: 'White Label',
    description: 'Brand SmartCRM as your own platform and resell it as an agency.',
    page: '/features/white-label',
  },
];

const FeatureVideoGrid: React.FC = () => (
  <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
    {CARDS.filter((c) => getVideo(c.id)).map((c) => (
      <div key={c.id} className="flex flex-col">
        <FeatureVideo id={c.id} source="landing_features" showLabel={false} />
        <h3 className="mt-4 text-lg font-semibold text-gray-900">{c.title}</h3>
        <p className="mt-1 flex-1 text-sm text-gray-600">{c.description}</p>
        {c.page && (
          <Link
            to={c.page}
            className="mt-3 inline-flex items-center text-sm font-medium text-violet-600 hover:text-violet-700"
          >
            Learn more <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        )}
      </div>
    ))}
  </div>
);

export default FeatureVideoGrid;
