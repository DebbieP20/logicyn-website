import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    react(),
    // In Next.js an imported image is { src, width, height, blurDataURL }, which next/image expects.
    {
      name: "static-images",
      enforce: "pre",
      load(id) {
        if (/\.(png|jpe?g|webp|avif)$/.test(id)) {
          return `export default ${JSON.stringify({ src: id, width: 100, height: 100, blurDataURL: "data:image/png;base64,iVBORw0KGgo=" })};`;
        }
      },
    },
  ],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
