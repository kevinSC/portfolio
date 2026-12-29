import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const email = 'mailto:cufinoks@gmail.com'

const projects = [
  {
    name: 'Nexo',
    stack: 'Rust · Lua · PostgreSQL',
    es: ['Plataforma configurable', 'Núcleo en Rust independiente del dominio: Lua propone datos y vistas, Rust los valida y PostgreSQL aplica las restricciones de persistencia.'],
    en: ['Configurable platform', 'Domain-neutral Rust core: Lua proposes data and views, Rust validates them and PostgreSQL enforces persistence constraints.'],
    repo: 'https://github.com/kevinSC/nexo',
    art: <><path className="nexo-links" d="M25 56 60 24 95 56 60 88Z M25 56H95" />
      {[[25,56],[60,24],[95,56],[60,88]].map(([x,y], i) =>
        <circle key={y+x} className="nexo-node" style={{ '--i': i } as CSSProperties}
          cx={x} cy={y} r="9" fill="var(--ink)" />)}</>,
  },
  {
    name: 'SeatFlow',
    stack: 'React · TypeScript · Vite',
    es: ['Reservas', 'Elegir asientos en un mapa de la sala y revisar la selección antes de reservar en una demo de concierto ficticio con precios en COP y retención de 1 minuto.'],
    en: ['Bookings', 'Pick seats on a venue map and review the selection before booking in a fictional concert demo with COP prices and a 1-minute hold.'],
    demo: 'https://seatflow.amplify.app',
    repo: 'https://github.com/kevinSC/seatflow',
    art: <>{Array.from({ length: 12 }, (_, i) =>
      <rect key={i} className={i === 5 || i === 6 ? 'seat seat-selected' : 'seat'}
        style={{ '--i': i } as CSSProperties}
        x={16 + i%4 * 23} y={25 + Math.floor(i/4)*23}
        width="16" height="16" rx="4" fill={i === 5 || i === 6 ? 'currentColor' : 'none'} />)}</>,
  },
  {
    name: 'Physics Lab',
    stack: 'React · TypeScript · Vite',
    es: ['Simulación', 'Ajustar el ángulo y la velocidad de lanzamiento para comparar trayectorias; los gráficos de trayectoria, altura y velocidad comparten un cursor.'],
    en: ['Simulation', 'Adjust the launch angle and speed to compare trajectories; trajectory, height and velocity plots share a playhead.'],
    demo: 'https://physics-lab.amplify.app',
    repo: 'https://github.com/kevinSC/physics-lab',
    art: <><path d="M12 90H108 M15 90Q60 -42 105 90" />
      <path className="physics-compare" d="M15 90Q55 12 95 90" strokeDasharray="4 5" />
      <circle className="physics-ball" cx="60" cy="24" r="7" fill="currentColor" /></>,
  },
  {
    name: 'Forma',
    stack: 'React · TypeScript · Vite',
    es: ['Diseño de interfaces', 'Elegir un componente de React, ajustar sus propiedades y copiar el JSX correspondiente.'],
    en: ['Interface design', 'Choose a React component, adjust its properties and copy the matching JSX.'],
    demo: 'https://forma.amplify.app',
    repo: 'https://github.com/kevinSC/forma',
    art: <><circle className="forma-shape forma-circle" cx="40" cy="36" r="16" />
      <rect className="forma-shape forma-rect" x="61" y="20" width="32" height="32" rx="5" />
      <path className="forma-shape forma-triangle" d="M22 91 40 59 58 91Z" />
      <circle className="forma-filled" cx="77" cy="76" r="16" fill="currentColor" /></>,
  },
]

const capabilities = [
  {
    title: 'Frontend',
    items: ['React (enfoque principal)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'UX/UI responsiva y accesible', 'PWA', 'Bases de Angular y Vue.js'],
  },
  {
    title: 'Backend y datos',
    items: ['Rust', 'Axum', 'Python', 'PostgreSQL', 'SQL', 'APIs REST', 'ETL y pipelines de datos'],
  },
  {
    title: 'Infraestructura y automatización',
    items: ['Linux', 'Docker', 'Nginx', 'Bash', 'Git', 'GitHub', 'CI/CD con Amplify'],
  },
  {
    title: 'Pruebas, datos e IA',
    items: ['Vitest', 'Playwright', 'Análisis de datos', 'Asistentes conversacionales con RAG'],
  },
]

const capabilitiesEn = [
  {
    title: 'Frontend',
    items: ['React (primary focus)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive accessible UX', 'PWA', 'Basics of Angular and Vue.js'],
  },
  {
    title: 'Backend & data',
    items: ['Rust', 'Axum', 'Python', 'PostgreSQL', 'SQL', 'REST APIs', 'ETL & data pipelines'],
  },
  {
    title: 'Infrastructure & automation',
    items: ['Linux', 'Docker', 'Nginx', 'Bash', 'Git', 'GitHub', 'CI/CD with Amplify'],
  },
  {
    title: 'Testing, data & AI',
    items: ['Vitest', 'Playwright', 'Data analysis', 'Conversational assistants with RAG'],
  },
]

const education = [
  {
    es: 'Ingeniería Física — Universidad Nacional de Colombia, Medellín (en curso)',
    en: 'Physics Engineering — Universidad Nacional de Colombia, Medellín (in progress)',
  },
  {
    es: 'Análisis de Datos — MinTIC / IU Training, 159 h (2025)',
    en: 'Data Analysis — MinTIC / IU Training, 159 h (2025)',
  },
  {
    es: 'Introduction to Linux (LFS101x) — The Linux Foundation / edX (2014)',
    en: 'Introduction to Linux (LFS101x) — The Linux Foundation / edX (2014)',
  },
]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

const DEG = Math.PI / 180
const ORBIT_RADIUS = 160
const ORBIT_TILT = 68 * DEG
const PERSPECTIVE = 900
const SPIN_SECONDS = 18
const WORLD_TILT = -8 * DEG

const orbits = [
  { angle: 0, radius: 10, fill: 'var(--gold)', period: 8, offset: 0, direction: 1 },
  { angle: 60, radius: 7, fill: 'var(--ink)', period: 10, offset: 3.5, direction: -1 },
  { angle: 120, radius: 7, fill: 'var(--ink)', period: 12, offset: 7, direction: 1 },
]

type Point = [number, number, number]
type ScreenPoint = { x: number; y: number; z: number }

function rotate(p: Point, axis: 'x' | 'y' | 'z', angle: number): Point {
  const [x, y, z] = p
  const c = Math.cos(angle), s = Math.sin(angle)
  if (axis === 'x') return [x, y * c - z * s, y * s + z * c]
  if (axis === 'y') return [x * c + z * s, y, -x * s + z * c]
  return [x * c - y * s, x * s + y * c, z]
}

function orbitPoint(angle: number, u: number, spin: number): Point {
  let p: Point = [ORBIT_RADIUS * Math.cos(u), ORBIT_RADIUS * Math.sin(u), 0]
  p = rotate(p, 'x', ORBIT_TILT)
  p = rotate(p, 'z', angle * DEG)
  p = rotate(p, 'y', spin)
  return rotate(p, 'x', WORLD_TILT)
}

function project(p: Point) {
  const scale = PERSPECTIVE / (PERSPECTIVE - p[2])
  return { x: p[0] * scale, y: p[1] * scale, z: p[2], scale }
}

function segmentsToPath(segments: { from: ScreenPoint; to: ScreenPoint }[]): string {
  let d = ''
  let previous: ScreenPoint | null = null
  for (const { from, to } of segments) {
    if (!previous || previous.x !== from.x || previous.y !== from.y) {
      d += ` M ${from.x.toFixed(1)} ${from.y.toFixed(1)}`
    }
    d += ` L ${to.x.toFixed(1)} ${to.y.toFixed(1)}`
    previous = to
  }
  return d.trim()
}

function ringHalves(angle: number, spin: number) {
  const samples = 72
  const points = Array.from({ length: samples }, (_, i) =>
    project(orbitPoint(angle, (i / samples) * Math.PI * 2, spin)))
  const back: { from: ScreenPoint; to: ScreenPoint }[] = []
  const front: { from: ScreenPoint; to: ScreenPoint }[] = []
  for (let i = 0; i < samples; i++) {
    const a = points[i]
    const b = points[(i + 1) % samples]
    const aBack = a.z < 0
    const bBack = b.z < 0
    if (aBack === bBack) {
      (aBack ? back : front).push({ from: a, to: b })
    } else {
      const t = a.z / (a.z - b.z)
      const crossing = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: 0 }
      if (aBack) {
        back.push({ from: a, to: crossing })
        front.push({ from: crossing, to: b })
      } else {
        front.push({ from: a, to: crossing })
        back.push({ from: crossing, to: b })
      }
    }
  }
  return { back: segmentsToPath(back), front: segmentsToPath(front) }
}

function atomFrame(timeSeconds: number) {
  const spin = (timeSeconds / SPIN_SECONDS) * Math.PI * 2
  const rings = orbits.map(({ angle }) => ringHalves(angle, spin))
  const electrons = orbits.map(({ angle, radius, period, offset, direction }) => {
    const u = direction * Math.PI * 2 * ((timeSeconds + offset) / period)
    const p = project(orbitPoint(angle, u, spin))
    return { x: p.x, y: p.y, r: radius * p.scale, z: p.z }
  })
  return { rings, electrons }
}

const initialFrame = atomFrame(0)

function Orbit() {
  const reduced = usePrefersReducedMotion()
  const atomRef = useRef<SVGGElement>(null)
  const nucleusRef = useRef<SVGCircleElement>(null)
  const backRingRefs = useRef<(SVGPathElement | null)[]>([])
  const frontRingRefs = useRef<(SVGPathElement | null)[]>([])
  const electronRefs = useRef<(SVGCircleElement | null)[]>([])

  useEffect(() => {
    const paint = (elapsed: number) => {
      const frame = atomFrame(elapsed)
      frame.rings.forEach((ring, i) => {
        backRingRefs.current[i]?.setAttribute('d', ring.back)
        frontRingRefs.current[i]?.setAttribute('d', ring.front)
      })
      frame.electrons.forEach((electron, i) => {
        const node = electronRefs.current[i]
        if (!node) return
        node.setAttribute('cx', electron.x.toFixed(2))
        node.setAttribute('cy', electron.y.toFixed(2))
        node.setAttribute('r', electron.r.toFixed(2))
        if (atomRef.current && nucleusRef.current) {
          if (electron.z < 0) atomRef.current.insertBefore(node, nucleusRef.current)
          else atomRef.current.appendChild(node)
        }
      })
    }
    if (reduced) {
      paint(0)
      return
    }
    const started = performance.now()
    let raf = 0
    const tick = (now: number) => {
      paint((now - started) / 1000)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  return <svg className="orbit" aria-hidden="true" viewBox="-200 -180 400 360" fill="none">
    <g stroke="currentColor">
      <circle className="orbit-dotted" r="142" strokeDasharray="2 6" />
      <path className="orbit-axes" d="M-198 0H198 M0 -158V158" opacity=".25" />
    </g>
    <g ref={atomRef}>
      {orbits.map(({ angle }, i) =>
        <path key={`ring-back-${angle}`} className="orbit-ring ring-back" ref={el => { backRingRefs.current[i] = el }}
          d={initialFrame.rings[i].back} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />)}
      <circle className="nucleus" ref={nucleusRef} r="27" fill="currentColor" />
      {orbits.map(({ angle }, i) =>
        <path key={`ring-front-${angle}`} className="orbit-ring ring-front" ref={el => { frontRingRefs.current[i] = el }}
          d={initialFrame.rings[i].front} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />)}
      {orbits.map(({ angle, fill }, i) =>
        <circle key={`electron-${angle}`} className="electron" ref={el => { electronRefs.current[i] = el }}
          cx={initialFrame.electrons[i].x.toFixed(2)} cy={initialFrame.electrons[i].y.toFixed(2)}
          r={initialFrame.electrons[i].r.toFixed(2)} fill={fill} stroke="none" />)}
    </g>
  </svg>
}

export function App() {
  const [lang, setLang] = useState<'es' | 'en'>('es')
  const es = lang === 'es'
  const brand = es ? 'Portafolio' : 'Portfolio'
  const title = es ? 'Desarrollador y arquitecto de sistemas' : 'Developer and systems architect'
  const groups = es ? capabilities : capabilitiesEn
  const capabilitiesRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `${brand} · ${title}`
  }, [lang, brand, title])

  useEffect(() => {
    const list = capabilitiesRef.current
    if (!list) return
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      list.classList.add('is-visible')
      return
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        list.classList.add('is-visible')
        observer.disconnect()
      }
    }, { threshold: 0.15 })
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  return <>
    <header>
      <strong><span aria-hidden="true">&lt;/&gt;</span> {brand}</strong>
      <div role="group" aria-label={es ? 'Idioma' : 'Language'}>
        {(['es', 'en'] as const).map(code =>
          <button key={code} lang={code} aria-label={code === 'es' ? 'Español' : 'English'}
            aria-pressed={lang === code} onClick={() => setLang(code)}>{code.toUpperCase()}</button>)}
      </div>
    </header>
    <main>
      <div className="hero">
        <div>
          <p className="byline">Kevin Steven Cufiño Robayo</p>
          <h1>
            {es ? <>Desarrollador y <em>arquitecto de sistemas</em></> : <>Developer and <em>systems architect</em></>}
            <span>.</span>
          </h1>
          <p>{es
            ? '6 años en TI, 4 en desarrollo full stack. Construyo interfaces con React y TypeScript, servicios con Rust y PostgreSQL, automatizaciones y despliegues en Linux.'
            : '6 years in IT, 4 in full-stack development. I build interfaces with React and TypeScript, services with Rust and PostgreSQL, automation and Linux deployments.'}</p>
          <div className="actions">
            <a className="contact" href={email}>{es ? 'Contacto' : 'Contact'}</a>
            <a href="https://github.com/kevinSC" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/kevin-cufino" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <Orbit />
      </div>
      <section aria-labelledby="capabilities">
        <h2 id="capabilities">{es ? 'Capacidades' : 'Capabilities'}</h2>
        <ul className="capabilities" ref={capabilitiesRef}>
          {groups.map(({ title, items }, i) =>
            <li key={title} style={{ transitionDelay: `${i * 80}ms` }}>
              <h3>{title}</h3>
              <ul className="tags">
                {items.map((item, j) =>
                  <li key={item} style={{ '--delay': `${110 + i * 80 + j * 40}ms` } as CSSProperties}>{item}</li>)}
              </ul>
            </li>)}
        </ul>
      </section>
      <section aria-labelledby="projects">
        <h2 id="projects" tabIndex={-1}>{es ? 'Proyectos' : 'Projects'}</h2>
        <div className="grid">
          {projects.map(({ name, stack, art, demo, repo, ...copy }, i) =>
            <article key={name}>
              <svg viewBox="0 0 120 112" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5">{art}</svg>
              <small>0{i+1} / {copy[lang][0]}</small>
              <h3>{name}</h3>
              <p>{copy[lang][1]}</p>
              <p className="stack">{stack}</p>
              <div className="links">
                {demo && <a href={demo} target="_blank" rel="noreferrer"
                  aria-label={`${es ? 'Abrir demo de' : 'Open demo of'} ${name}`}>{es ? 'Ver demo' : 'View demo'}</a>}
                <a href={repo} target="_blank" rel="noreferrer"
                  aria-label={`${es ? 'Abrir código de' : 'Open code of'} ${name}`}>{es ? 'Código' : 'Code'}</a>
              </div>
            </article>)}
        </div>
      </section>
      <section aria-labelledby="education">
        <h2 id="education">{es ? 'Formación' : 'Education'}</h2>
        <ul className="education-list">
          {education.map(item => <li key={item.es}>{item[lang]}</li>)}
        </ul>
      </section>
    </main>
    <footer>
      <span>Kevin Steven Cufiño Robayo</span>
      <nav aria-label={es ? 'Perfil, código y contacto' : 'Profile, code and contact'}>
        <a href="https://github.com/kevinSC" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/kevin-cufino" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com/kevinSC/portfolio" target="_blank" rel="noreferrer">
          {es ? 'Código del portafolio' : 'Portfolio code'}
        </a>
        <a href={email}>{es ? 'Contacto' : 'Contact'}</a>
      </nav>
    </footer>
  </>
}

if (!import.meta.env.SSR) createRoot(document.getElementById('root')!).render(<App />)
