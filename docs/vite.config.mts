import { defineConfig, PluginOption } from 'vite';
import react from '@vitejs/plugin-react';
import viteTsconfigPaths from 'vite-tsconfig-paths';
import mdx from '@mdx-js/rollup';
import remarkGfm from "remark-gfm";
import prism from "vite-plugin-prismjs";
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicBasePath = process.env.PUBLIC_URL || '/';
 
export default defineConfig({
    base: publicBasePath,
    resolve: {
        alias: {
            // Force all packages to use the same MUI and React instances
            '@mui/material': path.resolve(__dirname, 'node_modules/@mui/material'),
            '@mui/system': path.resolve(__dirname, 'node_modules/@mui/system'),
            '@mui/base': path.resolve(__dirname, 'node_modules/@mui/base'),
            '@mui/icons-material': path.resolve(__dirname, 'node_modules/@mui/icons-material'),
            '@emotion/react': path.resolve(__dirname, 'node_modules/@emotion/react'),
            '@emotion/styled': path.resolve(__dirname, 'node_modules/@emotion/styled'),
            'react': path.resolve(__dirname, 'node_modules/react'),
            'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
        },
    },
    plugins: [
        react(),
        viteTsconfigPaths(),
        mdx({
            remarkPlugins: [remarkGfm],
            providerImportSource: "@mdx-js/react",
          }) as unknown as PluginOption,
          prism({
            languages: ["javascript", "css", "html", "typescript", "jsx", "tsx"],
            plugins: ["line-numbers"],
            theme: "tomorrow",
            css: true,
          }) as unknown as PluginOption,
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
    optimizeDeps: {
        include: [
            '@brightlayer-ui/react-components',
            '@brightlayer-ui/react-themes',
            '@mui/material',
            '@mui/material/styles',
            '@mui/icons-material',
            '@mui/base',
            '@emotion/react',
            '@emotion/styled',
        ],
        exclude: [
            '@blui-community/bl-charts-components',
        ],
    },
    build: {
        emptyOutDir: true,
        reportCompressedSize: true,
        commonjsOptions: {
            transformMixedEsModules: true,
            include: [/node_modules/, /@blui-community/, /@brightlayer-ui/],
        },
        rollupOptions: {
            output: {
                // Ensure all imports are bundled
                inlineDynamicImports: false,
            },
        },
    },
});