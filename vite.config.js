import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Local DX: frontend can call /api/* and Vite proxies to the backend
      "/api": {
        target: "http://localhost:5050",
        changeOrigin: true,
      },
    },
  },
});
