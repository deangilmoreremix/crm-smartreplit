export const OPEN_VIDEO_EVENT = 'smartcrm:open-video';
export const VIDEO_CLOSED_EVENT = 'smartcrm:video-closed';

export const openVideo = (id: string, source: string): void => {
  window.dispatchEvent(new CustomEvent(OPEN_VIDEO_EVENT, { detail: { id, source } }));
};

export const trackVideo = (event: string, params: Record<string, unknown>): void => {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  if (!Array.isArray(w.dataLayer)) w.dataLayer = [];
  w.dataLayer.push({ event, ...params });
};
