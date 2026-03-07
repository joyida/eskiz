import { defineConfig } from "vite";
import { resolve } from "path";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    dts({
      include: ["lib"],
      outDir: "dist",
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, "lib/index.ts"),
      name: "EskizSMS",
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      external: ["http", "https", "url", "stream", "util", "events"],
      output: {
        exports: "named",
        globals: {
          http: "http",
          https: "https",
          url: "url",
          stream: "stream",
          util: "util",
          events: "events",
        },
      },
    },
    sourcemap: true,
    emptyOutDir: true,
    target: "node22",
  },
});
