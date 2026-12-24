import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Bind on all interfaces so the local preview works both on this machine
  // (http://localhost:5173) and through a proxied preview URL.
  server: { host: "0.0.0.0", port: 5173, allowedHosts: true },
  preview: { host: "0.0.0.0", port: 4173, allowedHosts: true },
  build: {
    outDir: "build",
    manifest: "bundles.json",
    assetsDir: "static",
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: "three-core", test: /three[\\/]build[\\/]three\.core\.js$/ }],
        },
      },
    },
  },
});
