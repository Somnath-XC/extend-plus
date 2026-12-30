import { defineConfig, loadEnv, type Connect, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/** Serves the page at /extend-plus, without a trailing slash; / and /extend-plus/ redirect there. vercel.json does the same in production. */
function noTrailingSlash(base: string): Plugin {
  const page = base.slice(0, -1);
  const middleware: Connect.NextHandleFunction = (req, res, next) => {
    const [pathname, query] = (req.url ?? "").split("?");
    const search = query ? `?${query}` : "";
    if (page && (pathname === "/" || pathname === base)) {
      res.writeHead(302, { Location: page + search });
      res.end();
      return;
    }
    // Vite itself only knows the page by its base path, which ends with a slash
    if (page && pathname === page) req.url = base + search;
    next();
  };
  return {
    name: "no-trailing-slash",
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
    plugins: [react(), noTrailingSlash(base)],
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
