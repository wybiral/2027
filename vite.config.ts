import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'serve-dev-html',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (req.url === '/' || req.url === '/index.html') {
            req.url = '/dev.html';
          }
          next();
        });
      },
    },
    {
      name: 'sync-static-index-html',
      writeBundle(_options, bundle) {
        let jsFile = '';
        let cssFile = '';
        for (const fileName of Object.keys(bundle)) {
          if (fileName.endsWith('.js')) jsFile = fileName;
          if (fileName.endsWith('.css')) cssFile = fileName;
        }
        if (!jsFile || !cssFile) return;

        const indexPath = path.resolve(__dirname, 'index.html');
        let html = fs.readFileSync(indexPath, 'utf-8');
        html = html.replace(
          /href="\.\/assets\/style[^"]*\.css"/,
          `href="./assets/${cssFile}"`
        );
        html = html.replace(
          /src="\.\/assets\/app[^"]*\.js"/,
          `src="./assets/${jsFile}"`
        );
        fs.writeFileSync(indexPath, html, 'utf-8');
      },
    },
  ],
  build: {
    outDir: 'assets',
    emptyOutDir: true,
    assetsDir: '',
    cssCodeSplit: false,
    rollupOptions: {
      input: 'src/main.ts',
      output: {
        format: 'es',
        entryFileNames: 'app-[hash].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) return 'style-[hash].css';
          return '[name]-[hash][extname]';
        },
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
