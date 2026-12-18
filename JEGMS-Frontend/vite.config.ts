import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: https://<username>.github.io/jubaland-system/
export default defineConfig({
  plugins: [react()],
  base: '/jubaland-system/',
});
