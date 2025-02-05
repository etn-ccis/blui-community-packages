import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import prism from "vite-plugin-prismjs";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    mdx({
      /* jsxImportSource: …, otherOptions… */
      remarkPlugins: [remarkGfm],
      providerImportSource: "@mdx-js/react",
    }),
    prism({
      languages: ["javascript", "css", "html", "typescript", "jsx"],
      plugins: ["line-numbers"],
      theme: "tomorrow",
      css: true,
    }),
  ],
});
