import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: [
      "24f9-196-131-99-169.ngrok-free.app",
    ],
  },
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 1200,
  },
});