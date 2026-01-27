import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Plugin to inject CSP meta tag only in production builds
function cspPlugin(): Plugin {
  return {
    name: 'csp-plugin',
    transformIndexHtml(html, ctx) {
      // Only add CSP in production build
      if (ctx.bundle) {
        const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self';">`
        return html.replace('</head>', `    ${csp}\n  </head>`)
      }
      return html
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cspPlugin()],
  build: {
    target: 'es2020',
    minify: 'esbuild',
  },
})
