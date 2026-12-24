import { readFile } from 'node:fs/promises';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const WORDS_PER_MINUTE = 180;

// `content/blog/<slug>.json?meta` is the article without its text, so that pages which only list
// articles do not download every article in full.
function articleMeta(): Plugin {
  return {
    name: 'article-meta',
    enforce: 'pre',
    async load(id) {
      if (!id.endsWith('.json?meta')) return null;
      const { body, en, ...meta } = JSON.parse(await readFile(id.slice(0, -'?meta'.length), 'utf8'));
      return JSON.stringify({
        ...meta,
        titleEn: en?.title || undefined,
        excerptEn: en?.excerpt || undefined,
        hasEnglish: Boolean(en?.title && en?.body),
        readingTime: Math.max(1, Math.round(body.split(/\s+/).length / WORDS_PER_MINUTE)),
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [articleMeta(), react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // Fonts stay separate files: inlined in the CSS, rarely used alphabets would delay every page.
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
