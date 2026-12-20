import type { Locale } from './i18n';

/** The YouTube channel (same URL as the footer socials and the JSON-LD `sameAs`). */
export const YOUTUBE_CHANNEL_URL = 'https://youtube.com/@facundopascale';

export interface YouTubeVideo {
  id: string;
  title: string;
  /** Language the video is spoken in; titles stay verbatim in every locale. */
  lang: Locale;
  url: string;
  thumbnail: string;
}

const video = (id: string, title: string, lang: Locale): YouTubeVideo => ({
  id,
  title,
  lang,
  url: `https://www.youtube.com/watch?v=${id}`,
  thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
});

/** Published videos, shown on the home page in this order. */
export const YOUTUBE_VIDEOS: readonly YouTubeVideo[] = [
  video('ax4pTTDqvHw', 'Mi socio es maître en la Riviera. Yo nunca trabajé en un hotel.', 'es'),
  video(
    '1McIOCX0IwM',
    'Me quedé sin trabajo de un día para el otro. Esto es lo que haría distinto',
    'es'
  ),
];
