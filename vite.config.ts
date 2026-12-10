import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The portfolio site itself (site/), built into dist-site/. The homepage is site/index.html (Final A).
// The draft rounds under site/drafts/ are served by `npm run dev` and built only with
// `npm run build:drafts`, so they stay out of the deployed site.
const __dirname = fileURLToPath(new URL('.', import.meta.url));
const drafts = Object.fromEntries(
  readdirSync(resolve(__dirname, 'site/drafts'))
    .filter((f) => f.endsWith('.html'))
    .map((f) => [`drafts/${f.replace('.html', '')}`, resolve(__dirname, 'site/drafts', f)]),
);

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  root: 'site',
  build: {
    outDir: '../dist-site',
    emptyOutDir: true,
    rollupOptions: { input: { main: resolve(__dirname, 'site/index.html'), ...(mode === 'drafts' ? drafts : {}) } },
  },
  server: { port: 5173 },
}));
