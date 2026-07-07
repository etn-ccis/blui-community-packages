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
        // Force a single instance of these singletons across the workspace.
        // The bl-charts-components package is linked from source and has its own
        // node_modules copies; without dedupe, subpath imports (e.g.
        // "@mui/material/styles") resolve to a second physical copy, which breaks
        // React/MUI/emotion context (ThemeProvider receives an undefined theme).
        dedupe: [
            'react',
            'react-dom',
            '@mui/material',
            '@mui/system',
            '@mui/base',
            '@mui/icons-material',
            '@mui/private-theming',
            '@mui/styled-engine',
            '@emotion/react',
            '@emotion/styled',
            '@brightlayer-ui/react-components',
        ],
        alias: {
            // Resolve the workspace package to its source so edits hot-reload in dev
            '@blui-community/bl-charts-components': path.resolve(
                __dirname,
                '../packages/bl-charts-components/src/index.tsx'
            ),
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