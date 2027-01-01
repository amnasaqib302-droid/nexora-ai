import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/nexora-ai/" : "/",
  plugins: [react()],
  preview: {
    host: "0.0.0.0",
    allowedHosts: ["nexora-ai-frontend-production.up.railway.app"],
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
      },
    },
  },
});