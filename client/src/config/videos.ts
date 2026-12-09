export type VideoAudience = 'sales' | 'agency' | 'all';

export type VideoEntry = {
  id: string;
  title: string;
  description: string;
  src: string;
  poster: string;
  captions?: string;
  durationLabel: string;
  audience: VideoAudience;
};

// Override with VITE_VIDEO_BASE_URL to serve the files from Supabase Storage/CDN.
const BASE = (import.meta.env.VITE_VIDEO_BASE_URL as string | undefined) || '/videos';

const entry = (
  id: string,
  title: string,
  description: string,
  durationLabel: string,
  audience: VideoAudience
): VideoEntry => ({
  id,
  title,
  description,
  durationLabel,
  audience,
  src: `${BASE}/${id}.mp4`,
  poster: `${BASE}/${id}.jpg`,
  captions: `${BASE}/${id}.vtt`,
});

export const VIDEOS: Record<string, VideoEntry> = {
  main: entry(
    'main',
    'SmartCRM Full Walkthrough',
    'The complete SmartCRM tour for sales teams and agencies.',
    '13:30',
    'all'
  ),
  trailer: entry(
    'trailer',
    'SmartCRM in 70 Seconds',
    'A quick look at everything SmartCRM does.',
    '1:11',
    'all'
  ),
};

const FEATURE_CLIPS: [string, string, string][] = [
  ['contacts', 'Contacts and Lead Scoring', '1:27'],
  ['pipeline', 'Pipeline and Deal Intelligence', '0:43'],
  ['ai-tools', 'The AI Tool Suite', '0:49'],
  ['ai-assistant', 'Your AI Assistant', '0:41'],
  ['communication', 'The Communication Hub', '0:38'],
  ['analytics', 'Analytics and Goals', '0:41'],
  ['white-label', 'White Label and the Agency Model', '1:33'],
];
FEATURE_CLIPS.forEach(([id, title, dur]) => {
  VIDEOS[id] = entry(id, title, `${title}: a short look inside SmartCRM.`, dur, 'all');
});

export const getVideo = (id: string): VideoEntry | undefined => VIDEOS[id];

// Captions loaded from another origin (Supabase Storage/CDN) are blocked unless the
// player requests the media with CORS, so only external URLs opt in.
export const videoCrossOrigin = (src: string): 'anonymous' | undefined =>
  /^https?:\/\//.test(src) ? 'anonymous' : undefined;
