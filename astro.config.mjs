import { defineConfig } from 'astro/config';
import rehypeRaw from 'rehype-raw';
import headingLinks from './src/plugins/rehype-heading-links.mjs';
import codeToolbar from './src/plugins/rehype-code-toolbar.mjs';
import callouts from './src/plugins/remark-callouts.mjs';
import scrollTables from './src/plugins/rehype-scroll-tables.mjs';

// Unique per build: the page and /version.json share it so open tabs can detect a new deploy.
const BUILD_ID = process.env.GITHUB_SHA || Date.now().toString(36);

export default defineConfig({
  site: 'https://juanbelin.github.io',
  trailingSlash: 'ignore',
  markdown: { remarkPlugins: [callouts], rehypePlugins: [rehypeRaw, headingLinks, codeToolbar, scrollTables] },
  build: {
    format: 'directory',
  },
  vite: {
    define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
  },
});
