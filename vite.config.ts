import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { existsSync } from "node:fs";
import path from "path";
import { projectContent } from "./build/projects";

// https://vitejs.dev/config/
export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  define: { __BUILD_YEAR__: new Date().getUTCFullYear() },
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    projectContent(),
    react(),
    {
      name: "preview-directory-index",
      configurePreviewServer(server) {
        // Vite's MPA preview needs the directory redirect a static host provides.
        const output = path.resolve(server.config.root, server.config.build.outDir);
        server.middlewares.use((request, response, next) => {
          const match = request.url?.match(/^((?:\/[a-z0-9-]+)+)(\?.*)?$/);
          if (!match || !existsSync(path.join(output, match[1], "index.html"))) return next();
          response.writeHead(301, { Location: match[1] + "/" + (match[2] ?? "") });
          response.end();
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
