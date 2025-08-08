import { defineConfig } from 'vite';
import inject from '@rollup/plugin-inject';
import alias from '@rollup/plugin-alias';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [
    alias({
      entries: [
        { find: 'process', replacement: resolve(__dirname, 'node_modules/process/browser.js') },
      ],
    }),
    inject({
      // globalThis: ['globalthis-polyfill', 'default'],
      Buffer: ['buffer', 'Buffer'],
      process: 'process/browser',
    }),
  ],
  resolve: {
    alias: {
      buffer: resolve(__dirname, 'node_modules/buffer/index.js'),
      util: resolve(__dirname, 'node_modules/util/util.js'),
      stream: resolve(__dirname, 'node_modules/stream-browserify/index.js'),
    },
  },
  optimizeDeps: {
    include: ['process', 'buffer', 'util', 'stream'],
  },
  define: {
    global: 'globalThis',
  },
});