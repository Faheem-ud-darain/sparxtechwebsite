import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
  ssr: { noExternal: ['gsap', 'react-router-hash-link', 'ogl'] },
  build: {
    sourcemap: false,
    ...(isSsrBuild ? {} : { rollupOptions: { output: {
      manualChunks(id: string) {
        if (!id.includes('node_modules')) return;
        if (id.includes('react-router') || /node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'vendor-react';
        if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'vendor-framer';
        if (id.includes('three') || id.includes('ogl')) return 'vendor-3d';
        if (id.includes('gsap')) return 'vendor-gsap';
        if (id.includes('lucide-react')) return 'vendor-icons';
      }
    } } }),
  },
}));
