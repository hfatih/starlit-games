import { copyFileSync } from 'node:fs';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  base: './',
  plugins: [{
    name: 'afterlight-static-entry',
    transformIndexHtml(html) {
      return command === 'serve' ? html.replace('defer src="game.js"', 'type="module" src="/src/main.ts"') : html;
    },
    closeBundle() {
      if (command !== 'build') return;
      for (const file of ['index.html', 'style.css', 'THREE-LICENSE.txt']) copyFileSync(file, 'dist/' + file);
    },
  }],
  build: {
    target: 'es2022',
    lib: { entry: 'src/main.ts', name: 'Afterlight', formats: ['iife'], fileName: () => 'game.js' },
    minify: 'esbuild',
    chunkSizeWarningLimit: 950,
  },
  esbuild: { supported: { 'template-literal': false } },
  server: { host: '127.0.0.1' },
}));
