import { defineConfig, loadEnv, type Connect, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/** Vite answers 404 for the base path without its trailing slash; send /extend-plus to /extend-plus/ instead. */
function redirectToBase(base: string): Plugin {
  const middleware: Connect.NextHandleFunction = (req, res, next) => {
    const [pathname, query] = (req.url ?? "").split("?");
    if (base === "/" || pathname !== base.slice(0, -1)) return next();
    res.writeHead(302, { Location: base + (query ? `?${query}` : "") });
    res.end();
  };
  return {
    name: "redirect-to-base",
    configureServer: (server) => void server.middlewares.use(middleware),
    configurePreviewServer: (server) => void server.middlewares.use(middleware),
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, "");
  // Path the app is served under, /extend-plus/ unless BASE_PATH is set (see .env.example)
  const base = env.BASE_PATH || "/extend-plus/";
  return {
    base,
    plugins: [react(), redirectToBase(base)],
    resolve: {
      alias: { "@": path.resolve(import.meta.dirname, "src") },
    },
    server: { port: 5014 },
    build: {
      outDir: "dist",
      emptyOutDir: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) return;
            if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return "react";
            if (id.includes("framer-motion") || id.includes("motion-dom") || id.includes("motion-utils")) return "motion";
          },
        },
      },
    },
  };
});
