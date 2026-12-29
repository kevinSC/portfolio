import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('renders developer positioning, animated capabilities, education and all four projects in the default Spanish view', async t => {
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())
  const { App } = await vite.ssrLoadModule('/src/main.tsx')
  const html = renderToStaticMarkup(createElement(App))
  assert.match(html, /Kevin Steven Cufiño Robayo/)
  assert.match(html, /<h1>Desarrollador y <em>arquitecto de sistemas<\/em><span>\.<\/span><\/h1>/)
  assert.match(html, /6 años en TI, 4 en desarrollo full stack/)
  assert.match(html, /interfaces con React y TypeScript, servicios con Rust y PostgreSQL, automatizaciones y despliegues en Linux/)
  assert.doesNotMatch(html, /Ver proyectos|Frontend con React|Frontend with React/)
  assert.doesNotMatch(html, /href="#projects"/)
  assert.match(html, /<h2 id="capabilities"[^>]*>Capacidades<\/h2>/)
  assert.match(html, /<ul class="capabilities">/)
  assert.match(html, /<ul class="tags">/)
  assert.doesNotMatch(html, /class="chips"|class="experience"/)
  assert.match(html, /<h2 id="projects"[^>]*>Proyectos<\/h2>/)
  assert.match(html, /<h2 id="education"[^>]*>Formación<\/h2>/)
  assert.doesNotMatch(html, /Experiencia|Experience|Maquicardan|Fenalco/)
  assert.doesNotMatch(html, /preparar propuestas de boda a medida/)
  assert.match(html, /Ingeniería Física — Universidad Nacional de Colombia/)
  assert.match(html, /Análisis de Datos — MinTIC \/ IU Training, 159 h/)
  assert.match(html, /Introduction to Linux \(LFS101x\)/)
  assert.match(html, /Núcleo en Rust independiente del dominio: Lua propone datos y vistas, Rust los valida y PostgreSQL/)
  assert.match(html, /Elegir un componente de React, ajustar sus propiedades y copiar el JSX correspondiente/)
  assert.ok(html.includes('<p class="stack">Rust · Lua · PostgreSQL</p>'))
  assert.equal((html.match(/<p class="stack">React · TypeScript · Vite<\/p>/g) || []).length, 3)
  for (const keyword of ['React', 'TypeScript', 'Rust', 'PostgreSQL', 'Linux', 'Docker', 'Vitest', 'RAG']) {
    assert.ok(html.includes(keyword), keyword)
  }
  for (const name of ['Nexo', 'SeatFlow', 'Physics Lab', 'Forma']) {
    assert.ok(html.includes('<h3>' + name + '</h3>'), name)
  }
  for (const href of [
    'mailto:cufinoks@gmail.com',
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
