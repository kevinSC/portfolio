import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('shows all four projects with demos and repository links in the default Spanish view', async t => {
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())
  const { App } = await vite.ssrLoadModule('/src/main.tsx')
  const html = renderToStaticMarkup(createElement(App))
  assert.match(html, /Kevin Steven Cufiño Robayo/)
  assert.match(html, /Desarrollo full stack con énfasis en interfaces accesibles/)
  assert.match(html, /Ver proyectos/)
  assert.match(html, /<h2 id="projects"[^>]*>Proyectos<\/h2>/)
  assert.match(html, /Definir campos y validar registros en Rust[^<]*Lua/)
  assert.match(html, /Ajustar las propiedades de componentes de React[^<]*JSX/)
  for (const name of ['Nexo', 'SeatFlow', 'Physics Lab', 'Forma']) {
    assert.ok(html.includes('<h3>' + name + '</h3>'), name)
  }
  for (const href of [
    'https://github.com/kevinSC',
    'https://www.linkedin.com/in/kevin-cufino',
    'https://github.com/kevinSC/portfolio',
    'https://github.com/kevinSC/nexo',
    'https://seatflow.amplify.app',
    'https://github.com/kevinSC/seatflow',
    'https://physics-lab.amplify.app',
    'https://github.com/kevinSC/physics-lab',
    'https://forma.amplify.app',
    'https://github.com/kevinSC/forma',
  ]) {
    assert.ok(html.includes(`href="${href}"`), href)
  }
})
