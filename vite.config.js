import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { defineConfig, runnerImport } from 'vite'

// Fills index.html with each page from src/site/pages.jsx: per request in dev, as files in a build.
function staticPages() {
  let config
  return {
    name: 'static-pages',
    configResolved(resolved) {
      config = resolved
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        try {
          const url = req.url.split('?')[0]
          if (!url.startsWith(config.base) || !url.endsWith('/') && !url.endsWith('.html')) return next()
          const { pages, render } = await server.ssrLoadModule('/src/site/pages.jsx')
          const path = url.slice(config.base.length).replace(/^index\.html$/, '')
          const page = pages.find((p) => p.path === path) ?? pages.at(-1)
          const template = await server.transformIndexHtml(req.url, await readFile('index.html', 'utf8'))
          res.statusCode = page === pages.at(-1) ? 404 : 200
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(render(template, page))
        } catch (error) {
          next(error)
        }
      })
    },
    async closeBundle() {
      if (config.command !== 'build') return
      const { module } = await runnerImport('/src/site/pages.jsx', { base: config.base })
      const template = await readFile(`${config.build.outDir}/index.html`, 'utf8')
      for (const page of module.pages) {
        const file = `${config.build.outDir}/${page.path.endsWith('.html') ? page.path : `${page.path}index.html`}`
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, module.render(template, page))
      }
    },
  }
}

export default defineConfig({
  base: '/PortFolio_Build_Gem/',
  appType: 'mpa',
  plugins: [staticPages()],
})
