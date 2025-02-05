import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import viteTsconfigPaths from 'vite-tsconfig-paths';
import dts from 'vite-plugin-dts';
import mdx from "@mdx-js/rollup";
import remarkGfm from "remark-gfm";
import prism from "vite-plugin-prismjs";
import * as path from 'path';
 
export default defineConfig({
    base: '/',
    plugins: [
        react(),
        viteTsconfigPaths(),
        dts({
            entryRoot: 'src',
            tsconfigPath: path.join(__dirname, 'tsconfig.json'),
        }),
        mdx({
            remarkPlugins: [remarkGfm],
            providerImportSource: "@mdx-js/react",
          }),
          prism({
            languages: ["javascript", "css", "html", "typescript", "jsx", "tsx"],
            plugins: ["line-numbers"],
            theme: "tomorrow",
            css: true,
          }),
    ],
    server: {
        port: 3000,
        host: 'localhost',
        open: true,
    },
    preview: {
        port: 3200,
        host: 'localhost',
        open: true,
    },
    root: __dirname,
    build: {
        emptyOutDir: true,
        reportCompressedSize: true,
        commonjsOptions: {
            transformMixedEsModules: true,
        },
    },
});