import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The portfolio site itself (site/), built into dist-site/. Every page under site/drafts/ is built too,
// so the draft rounds can be shared as static files.
const __dirname = fileURLToPath(new URL('.', import.meta.url));
const drafts = Object.fromEntries(
  readdirSync(resolve(__dirname, 'site/drafts'))
    .filter((f) => f.endsWith('.html'))
    .map((f) => [`drafts/${f.replace('.html', '')}`, resolve(__dirname, 'site/drafts', f)]),
);

export default defineConfig({
  plugins: [react()],
  root: 'site',
  build: {
    outDir: '../dist-site',
    emptyOutDir: true,
    rollupOptions: { input: { main: resolve(__dirname, 'site/index.html'), ...drafts } },
  },
  server: { port: 5173 },
});
