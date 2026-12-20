import { describe, it, expect } from 'vitest';
import { YOUTUBE_CHANNEL_URL, YOUTUBE_VIDEOS } from '../../src/lib/youtube';

describe('YOUTUBE_VIDEOS', () => {
  it('lists the two published videos with their canonical URLs and verbatim titles', () => {
    expect(YOUTUBE_VIDEOS.map(({ url, title }) => ({ url, title }))).toEqual([
      {
        url: 'https://www.youtube.com/watch?v=ax4pTTDqvHw',
        title: 'Mi socio es maître en la Riviera. Yo nunca trabajé en un hotel.',
      },
      {
        url: 'https://www.youtube.com/watch?v=1McIOCX0IwM',
        title: 'Me quedé sin trabajo de un día para el otro. Esto es lo que haría distinto',
      },
    ]);
  });

  it('drops any timestamp from the video URLs', () => {
    for (const { url } of YOUTUBE_VIDEOS) expect(url).not.toMatch(/[?&]t=/);
  });

  it('uses the lightweight YouTube thumbnail for each video', () => {
    expect(YOUTUBE_VIDEOS.map((v) => v.thumbnail)).toEqual([
      'https://i.ytimg.com/vi/ax4pTTDqvHw/hqdefault.jpg',
      'https://i.ytimg.com/vi/1McIOCX0IwM/hqdefault.jpg',
    ]);
  });

  it('marks the videos as Spanish so the en page can flag the language', () => {
    for (const v of YOUTUBE_VIDEOS) expect(v.lang).toBe('es');
  });
});

describe('YOUTUBE_CHANNEL_URL', () => {
  it('is the channel already linked from the footer and the JSON-LD', () => {
    expect(YOUTUBE_CHANNEL_URL).toBe('https://youtube.com/@facundopascale');
  });
});
