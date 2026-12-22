import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { describe, it, expect } from 'vitest';

const root = path.resolve(import.meta.dirname, '..', '..');

interface GalleryRef {
  src: string;
  width: number;
  height: number;
}

/** Reads `gallery` src/width/height from a work MDX frontmatter. */
function galleryOf(locale: 'es' | 'en', slug: string): GalleryRef[] {
  const mdx = readFileSync(path.join(root, 'src/content/work', locale, `${slug}.mdx`), 'utf8');
  const front = mdx.split(/^---$/m)[1] ?? '';
  const items = front.split(/^\s+- src: /m).slice(1);
  return items.map((item) => ({
    src: item.split('\n')[0]!.trim(),
    width: Number(/^\s+width: (\d+)$/m.exec(item)?.[1]),
    height: Number(/^\s+height: (\d+)$/m.exec(item)?.[1]),
  }));
}

for (const slug of ['elevate', 'stagionaly']) {
  for (const locale of ['es', 'en'] as const) {
    describe(`${slug} gallery (${locale})`, () => {
      it('points at files whose size matches the declared width and height', async () => {
        const gallery = galleryOf(locale, slug);
        expect(gallery.length).toBeGreaterThan(0);
        for (const ref of gallery) {
          const file = path.join(root, 'public', ref.src);
          expect(existsSync(file), ref.src).toBe(true);
          const meta = await sharp(file).metadata();
          expect({ src: ref.src, width: meta.width, height: meta.height }).toEqual(ref);
        }
      });
    });
  }
}

describe('elevate coach routine screen', () => {
  it('shows the client routine for today instead of the old rest timer', () => {
    for (const locale of ['es', 'en'] as const) {
      const srcs = galleryOf(locale, 'elevate').map((g) => g.src);
      expect(srcs).toContain('/images/work/elevate/coach-client-routine.webp');
      expect(srcs).not.toContain('/images/work/elevate/coach-rest-timer.webp');
    }
    expect(existsSync(path.join(root, 'public/images/work/elevate/coach-rest-timer.webp'))).toBe(
      false
    );
  });
});
