import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";
export default defineConfig({
  plugins: [react()],
  server: { host: "127.0.0.1", port: 8080, strictPort: true },
  build: {
    // The postbuild step copies only assets in the reviewed manifest.
    copyPublicDir: false,
    rollupOptions: {
      input: {
        portfolio: path.resolve(__dirname, "index.html"),
        resume: path.resolve(__dirname, "resume.html"),
      },
    },
  },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
