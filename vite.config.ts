import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({ plugins: [react()], server: { watch: { ignored: ['**/.playwright-cli/**', '**/.impeccable/**', '**/output/**', '**/backups/**'] } }, build: { rollupOptions: { output: { manualChunks: { three: ['three'], animation: ['gsap', '@gsap/react'] } } } } });
