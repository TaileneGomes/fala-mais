import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// No GitHub Pages o app fica em /fala-mais/; localmente, na raiz.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES ? "/fala-mais/" : "/",
  server: {
    host: true,
    port: 5173,
    strictPort: false
  }
});
