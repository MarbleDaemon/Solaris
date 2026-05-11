import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 5174
  },
  resolve: {
    preserveSymlinks: false
  },
  optimizeDeps: {
    exclude: [
      "@solar/core",
      "@solar/renderer-babylon"
    ]
  },
  build: {
    target: "esnext",
    sourcemap: true
  }
});
