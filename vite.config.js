import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    watch: { ignored: ['**/public/media/**','**/.media-originals/**','**/.media-work/**','**/.tools/**','**/个人作品集预览.html'] },
  },
});
