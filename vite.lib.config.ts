import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds the component library into dist/: index.js (ESM), styles.css.
// Type declarations come from `tsc -p tsconfig.lib.json`.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        assetFileNames: (asset) =>
          asset.name && asset.name.endsWith('.css') ? 'styles.css' : 'fonts/[name][extname]',
      },
    },
  },
});
