import { readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

import { pages, siteUrl } from './src/data/pages.ts'

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function headTags(route: string) {
  const title = escapeAttr(pages[route].title)
  const description = escapeAttr(pages[route].description)
  const url = siteUrl + route
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Yash Totla" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
}

// GitHub Pages serves /gatech from gatech.html with a 200, so each route gets
// its own copy of index.html carrying that page's title and preview tags.
// Without it, deep links only work through the 404.html fallback, and link
// previews and search engines see a 404.
function pageHtml(): Plugin {
  return {
    name: 'page-html',
    buildStart() {
      const routes = readdirSync(path.resolve(import.meta.dirname, 'src/routes'))
        .filter((f) => f.endsWith('.tsx') && !f.startsWith('__'))
        .map((f) => (f === 'index.tsx' ? '/' : `/${f.replace(/\.tsx$/, '')}`))
      const missing = routes.filter((r) => !(r in pages))
      if (missing.length > 0) {
        this.error(`Add ${missing.join(', ')} to src/data/pages.ts`)
      }
    },
    transformIndexHtml: (html) =>
      html.replace('<!-- page-head -->', headTags('/')),
    writeBundle(options, bundle) {
      const index = bundle['index.html']
      if (index.type !== 'asset') return
      const home = String(index.source)
      for (const route of Object.keys(pages)) {
        if (route === '/') continue
        writeFileSync(
          path.join(options.dir!, `${route.slice(1)}.html`),
          home.replace(headTags('/'), headTags(route)),
        )
      }
    },
  }
}

export default defineConfig({
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    pageHtml(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
