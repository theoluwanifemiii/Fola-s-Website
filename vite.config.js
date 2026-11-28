import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Listen on all interfaces so phones/other machines on the LAN can open the dev server.
  server: { host: true },
  preview: { host: true },
});
