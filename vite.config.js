// vite.config.js
import { defineConfig } from 'vite';
import injectHTML from 'vite-plugin-html-inject';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    root: 'src',
	plugins: [
        tailwindcss(),
        injectHTML({
            // sourceAttr: 'file', // Default is `src`
            debug: {
                    logPath: true,
                },
        }),
    ],
});