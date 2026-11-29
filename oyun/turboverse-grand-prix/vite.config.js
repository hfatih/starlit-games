import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    modulePreload: false,
    cssCodeSplit: false,
    chunkSizeWarningLimit: 950,
    // Local fonts in CSS can otherwise trigger file-origin restrictions.
    assetsInlineLimit: filePath => /\.(woff2?|ttf|otf)$/i.test(filePath),
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
});
