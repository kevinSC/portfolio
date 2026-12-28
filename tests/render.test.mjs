import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('shows all four projects in the default Spanish view', async t => {
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())
  const { App } = await vite.ssrLoadModule('/src/main.tsx')
  const html = renderToStaticMarkup(createElement(App))
  assert.match(html, /Desarrollo full stack con énfasis en interfaces accesibles/)
  assert.match(html, /Ver propuestas/)
  assert.match(html, /Definir campos y validar registros en Rust[^<]*Lua/)
  assert.match(html, /Ajustar las propiedades de componentes de React[^<]*JSX/)
  for (const name of ['Nexo', 'SeatFlow', 'Physics Lab', 'Forma']) {
    assert.ok(html.includes('<h3>' + name + '</h3>'), name)
  }
})
