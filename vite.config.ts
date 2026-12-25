import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig(({ command }) => ({
  server: { port: 8080 },
  plugins: [
    react(),
    // Pages are finished HTML, so the live site loads src/site.ts and no React.
    { name: "live-script", transformIndexHtml: { order: "pre" as const, handler: (html: string) => (command === "build" ? html.replace("/src/main.tsx", "/src/site.ts") : html) } },
  ],
  build: { target: "es2020", assetsInlineLimit: 0, modulePreload: { polyfill: false } },
  ssr: { noExternal: true as const },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
}));
