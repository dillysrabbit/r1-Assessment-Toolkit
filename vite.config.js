import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    // R1 display dimensions — useful for local testing
    open: false,
  },
  build: {
    // Single-chunk output keeps the bundle small for the R1 webview
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
});
