import test from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { once } from 'node:events'
import { preview } from 'vite'

// Chromium's debugging pipe uses NUL-delimited JSON and opens no debugging port.
function connect(browser) {
  let id = 0
  let buffer = ''
  const pending = new Map()
  browser.stdio[4].setEncoding('utf8').on('data', chunk => {
    const messages = (buffer + chunk).split('\0')
    buffer = messages.pop()
    for (const message of messages) {
      const reply = JSON.parse(message)
      pending.get(reply.id)?.(reply)
      pending.delete(reply.id)
    }
  })
  return (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    pending.set(++id, ({ result, error }) => error ? reject(Error(error.message)) : resolve(result))
    browser.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0')
  })
}

test('production landing page: responsive layout and bilingual keyboard navigation', { timeout: 15000 }, async t => {
  const server = await preview({ preview: { host: '127.0.0.1', port: 5178, strictPort: true } })
  t.after(() => server.close())
  const profile = mkdtempSync(join(tmpdir(), 'chrome-'))
  let browser, closed
  t.after(async () => {
    try {
      if (browser?.pid && browser.exitCode === null && browser.signalCode === null) browser.kill()
      await closed
    } finally {
      rmSync(profile, { recursive: true, force: true })
    }
  })
  browser = spawn(process.env.CHROME_BIN || 'chromium', [
    '--headless', '--disable-background-networking', '--no-first-run', '--remote-debugging-pipe',
    `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'inherit', 'pipe', 'pipe'] })
  // 'close' also fires after a failed launch, which need not emit 'exit'.
  closed = new Promise(resolve => browser.once('close', resolve))
  await once(browser, 'spawn')
  const send = connect(browser)
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' })
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
  const page = (method, params) => send(method, params, sessionId)
  async function evaluate(expression) {
    const { result, exceptionDetails } = await page('Runtime.evaluate', { expression, returnByValue: true })
    assert.equal(exceptionDetails, undefined, result.description)
    return result.value
  }
  async function key(key, windowsVirtualKeyCode) {
    for (const type of ['keyDown', 'keyUp']) {
      const text = type === 'keyDown' && key === 'Enter' ? '\r' : ''
      await page('Input.dispatchKeyEvent', { type, key, windowsVirtualKeyCode, text })
    }
  }
  for (const width of [320, 768, 1440]) {
    await page('Emulation.setDeviceMetricsOverride', { width, height: 720, deviceScaleFactor: 1, mobile: width < 768 })
    await page('Page.navigate', { url: `http://127.0.0.1:5178/?width=${width}` })
    await page('Runtime.evaluate', { expression: `new Promise(resolve => {
      function ready() {
        if (location.search === '?width=${width}' && document.querySelector('article')) resolve(true)
        else requestAnimationFrame(ready)
      }
      ready()
    })`, awaitPromise: true })
    assert.deepEqual(await evaluate('[...document.querySelectorAll("article h3")].map(h => h.innerText)'),
      ['Nexo', 'SeatFlow', 'Physics Lab', 'Forma'])
    assert.equal(await evaluate('document.documentElement.lang'), 'es')
    const body = await evaluate('document.body.innerText')
    assert.match(body, /6 años en TI, 4 en desarrollo full stack/)
    assert.match(body, /Capacidades/)
    assert.match(body, /Formación/)
    assert.doesNotMatch(body, /Experiencia|Maquicardan|Ver proyectos/)
    assert.equal(await evaluate('document.querySelector(\'.actions a[href^="mailto:"]\')?.getAttribute("href")'),
      'mailto:cufinoks@gmail.com')
    assert.equal(await evaluate('document.querySelector(\'a[href="#projects"]\') === null'), true)
    assert.equal(await evaluate('document.querySelector("h2").innerText'), 'Capacidades')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll("article .links a")].map(a => a.getAttribute("href"))`), [
      'https://github.com/kevinSC/nexo',
      'https://seatflow.amplify.app',
      'https://github.com/kevinSC/seatflow',
      'https://physics-lab.amplify.app',
      'https://github.com/kevinSC/physics-lab',
      'https://forma.amplify.app',
      'https://github.com/kevinSC/forma',
    ])
    assert.deepEqual(await evaluate('[...document.querySelectorAll("article .stack")].map(p => p.innerText)'), [
      'Rust · Lua · PostgreSQL',
      'React · TypeScript · Vite',
      'React · TypeScript · Vite',
      'React · TypeScript · Vite',
    ])
    assert.ok(await evaluate(`[...document.querySelectorAll('a[target="_blank"]')].every(a => a.rel === 'noreferrer')`))
    assert.equal(await evaluate('document.querySelector("footer a[href=\\"https://github.com/kevinSC/portfolio\\"]") !== null'), true)
    assert.equal(await evaluate('document.querySelector("footer a[href=\\"mailto:cufinoks@gmail.com\\"]") !== null'), true)
    const fits = 'document.documentElement.scrollWidth === document.documentElement.clientWidth'
    assert.ok(await evaluate(fits))
    assert.equal(await evaluate('getComputedStyle(document.querySelector(".grid")).gridTemplateColumns.split(" ").length'),
      width === 320 ? 1 : width === 768 ? 2 : 4)
    if (width === 1440) {
      const cardTops = await evaluate(`['.stack', '.links'].map(selector =>
        new Set([...document.querySelectorAll('article ' + selector)]
          .map(el => Math.round(el.getBoundingClientRect().top))).size)`)
      assert.deepEqual(cardTops, [1, 1])
    }
    await key('Tab', 9)
    await key('Tab', 9)
    assert.equal(await evaluate('document.activeElement.lang'), 'en')
    await key('Enter', 13)
    assert.equal(await evaluate('document.documentElement.lang'), 'en')
    assert.equal(await evaluate('document.activeElement.getAttribute("aria-pressed")'), 'true')
    const englishBody = await evaluate('document.body.innerText')
    assert.match(englishBody, /6 years in IT, 4 in full-stack development/)
    assert.match(englishBody, /Capabilities/)
    assert.doesNotMatch(englishBody, /Experience|View projects/)
    assert.equal(await evaluate('document.querySelector("h2").innerText'), 'Capabilities')
    assert.match(await evaluate('document.querySelector("article p").innerText'), /Rust.*Lua/)
    assert.match(await evaluate('document.querySelector("article:last-child p").innerText'), /React.*JSX/)
    assert.ok(await evaluate(fits))
    await key('Tab', 9)
    assert.equal(await evaluate('document.activeElement.getAttribute("href")'), 'mailto:cufinoks@gmail.com')
    await evaluate('document.querySelector("button").click()')
    assert.equal(await evaluate('document.documentElement.lang'), 'es')
    assert.equal(await evaluate('document.querySelector("h2").innerText'), 'Capacidades')
    assert.match(await evaluate('document.title'), /Portafolio/)
    assert.match(await evaluate('document.title'), /Desarrollador y arquitecto de sistemas/)
    assert.equal(await evaluate('document.querySelectorAll(".capabilities > li").length'), 4)
    assert.equal(await evaluate('document.querySelectorAll(".electron").length'), 3)
    assert.equal(await evaluate('document.querySelectorAll(".orbit-ring").length'), 6)
    assert.equal(await evaluate('document.querySelectorAll(".ring-back").length'), 3)
    assert.equal(await evaluate('document.querySelectorAll(".ring-front").length'), 3)
    assert.equal(await evaluate('document.querySelectorAll("radialGradient").length'), 0)
    assert.equal(await evaluate('document.querySelector(".nucleus").getAttribute("fill")'), 'currentColor')
    assert.equal(await evaluate('getComputedStyle(document.querySelector(".orbit-dotted")).animationName'), 'orbit-dash')
    assert.equal(await evaluate('getComputedStyle(document.querySelector(".orbit-axes")).animationName'), 'orbit-axes-turn')
    assert.equal(await evaluate(`[
      '.nexo-links', '.nexo-node', '.seat', '.seat-selected',
      '.physics-compare', '.physics-ball',
      '.forma-circle', '.forma-rect', '.forma-filled'
    ].every(selector => {
      const el = document.querySelector(selector)
      return el && getComputedStyle(el).animationName !== 'none'
    })`), true)
    const electronFills = await evaluate('[...document.querySelectorAll(".electron")].map(el => el.getAttribute("fill"))')
    assert.equal(electronFills.filter(fill => fill === 'var(--gold)').length, 1)
    assert.ok(electronFills.every(fill => fill === 'var(--gold)' || fill === 'var(--ink)'))
    assert.equal(await evaluate(`(() => {
      const atom = document.querySelector('.nucleus').parentElement
      const children = [...atom.children]
      const nucleus = children.indexOf(atom.querySelector('.nucleus'))
      const backs = [...atom.querySelectorAll('.ring-back')].map(el => children.indexOf(el))
      const fronts = [...atom.querySelectorAll('.ring-front')].map(el => children.indexOf(el))
      return backs.every(i => i < nucleus) && fronts.every(i => i > nucleus)
    })()`), true)
    if (width === 1440) {
      const snapshot = `(() => ({
        positions: [...document.querySelectorAll('.electron')].map(el => [el.getAttribute('cx'), el.getAttribute('cy')]),
        radii: [...document.querySelectorAll('.electron')].map(el => el.getAttribute('r')),
        rings: [...document.querySelectorAll('.orbit-ring')].map(el => el.getAttribute('d')),
        ballX: getComputedStyle(document.querySelector('.physics-ball')).cx,
      }))()`
      const start = await evaluate(snapshot)
      await page('Runtime.evaluate', { expression: 'new Promise(resolve => setTimeout(resolve, 500))', awaitPromise: true })
      const end = await evaluate(snapshot)
      assert.notDeepEqual(end.positions, start.positions)
      assert.notDeepEqual(end.radii, start.radii)
      assert.notDeepEqual(end.rings, start.rings)
      assert.notEqual(end.ballX, start.ballX)
    }
    await evaluate('document.querySelector(".capabilities").scrollIntoView()')
    const revealResult = await page('Runtime.evaluate', {
      expression: `new Promise(resolve => {
        const started = performance.now()
        function check() {
          const list = document.querySelector('.capabilities')
          const last = list?.lastElementChild?.querySelector('.tags > li:last-child')
          if (list?.classList.contains('is-visible') && last && getComputedStyle(last).opacity === '1') resolve(true)
          else if (performance.now() - started > 2500) resolve(false)
          else setTimeout(check, 40)
        }
        check()
      })`,
      awaitPromise: true,
      returnByValue: true,
    })
    assert.equal(revealResult.result.value, true)
  }
  await page('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
  await page('Page.navigate', { url: 'http://127.0.0.1:5178/?reduced=1' })
  const reducedResult = await page('Runtime.evaluate', {
    expression: `new Promise(resolve => {
      const started = performance.now()
      let first = null
      function snapshot() {
        return JSON.stringify({
          positions: [...document.querySelectorAll('.electron')].map(el => [el.getAttribute('cx'), el.getAttribute('cy')]),
          rings: [...document.querySelectorAll('.orbit-ring')].map(el => el.getAttribute('d')),
        })
      }
      function check() {
        const electrons = [...document.querySelectorAll('.electron')]
        const rings = [...document.querySelectorAll('.orbit-ring')]
        const tags = document.querySelector('.tags li')
        const dotted = document.querySelector('.orbit-dotted')
        const axes = document.querySelector('.orbit-axes')
        const ready = electrons.length === 3 && rings.length === 6 && tags && dotted && axes
        if (!ready) {
          if (performance.now() - started > 1500) resolve(false)
          else setTimeout(check, 40)
          return
        }
        const visible = getComputedStyle(tags).opacity === '1'
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
        const guidesStill = getComputedStyle(dotted).animationName === 'none'
          && getComputedStyle(axes).animationName === 'none'
        const projectArt = [...document.querySelectorAll(
          '.nexo-links, .nexo-node, .seat, .physics-compare, .physics-ball, .forma-shape, .forma-filled, .forma-rect')]
        const projectsStill = projectArt.length > 0 && projectArt.every(el => getComputedStyle(el).animationName === 'none')
        if (!first) {
          first = snapshot()
          setTimeout(check, 400)
          return
        }
        resolve(visible && reduced && guidesStill && projectsStill && snapshot() === first)
      }
      check()
    })`,
    awaitPromise: true,
    returnByValue: true,
  })
  assert.equal(reducedResult.result.value, true)
})
