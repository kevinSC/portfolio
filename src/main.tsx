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
    art: <><path d="M25 56 60 24 95 56 60 88Z M25 56H95" />
      {[[25,56],[60,24],[95,56],[60,88]].map(([x,y]) =>
        <circle key={y+x} cx={x} cy={y} r="9" fill="var(--ink)" />)}</>,
  },
  {
    name: 'SeatFlow',
    stack: 'React · TypeScript · Vite',
    es: ['Reservas', 'Elegir asientos en un mapa de la sala y revisar la selección antes de reservar en una demo de concierto ficticio con precios en COP y retención de 1 minuto.'],
    en: ['Bookings', 'Pick seats on a venue map and review the selection before booking in a fictional concert demo with COP prices and a 1-minute hold.'],
    demo: 'https://seatflow.amplify.app',
    repo: 'https://github.com/kevinSC/seatflow',
    art: <>{Array.from({ length: 12 }, (_, i) =>
      <rect key={i} x={16 + i%4 * 23} y={25 + Math.floor(i/4)*23}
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
      <path d="M15 90Q55 12 95 90" strokeDasharray="4 5" />
      <circle cx="75" cy="31" r="7" fill="currentColor" /></>,
  },
  {
    name: 'Forma',
    stack: 'React · TypeScript · Vite',
    es: ['Diseño de interfaces', 'Elegir un componente de React, ajustar sus propiedades y copiar el JSX correspondiente.'],
    en: ['Interface design', 'Choose a React component, adjust its properties and copy the matching JSX.'],
    demo: 'https://forma.amplify.app',
    repo: 'https://github.com/kevinSC/forma',
    art: <><circle cx="40" cy="36" r="16" /><rect x="61" y="20" width="32" height="32" rx="5" />
      <path d="M22 91 40 59 58 91Z" /><circle cx="77" cy="76" r="16" fill="currentColor" /></>,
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

const orbits = [
  { angle: 0, radius: 10, color: 'var(--gold)', duration: '8s', begin: '0s', reverse: false },
  { angle: 60, radius: 7, color: 'var(--ink)', duration: '10s', begin: '-3.5s', reverse: true },
  { angle: 120, radius: 7, color: 'var(--ink)', duration: '12s', begin: '-7s', reverse: false },
]

function Orbit() {
  const reduced = usePrefersReducedMotion()
  return <svg className="orbit" aria-hidden="true" viewBox="-200 -180 400 360" fill="none">
    <g stroke="currentColor">
      <circle r="142" strokeDasharray="2 6" />
      <path d="M-198 0H198 M0 -158V158" opacity=".25" />
    </g>
    <circle r="27" fill="currentColor" />
    {orbits.map(({ angle, radius, color, duration, begin, reverse }) =>
      <g key={angle} transform={`rotate(${angle})`}>
        <ellipse rx="160" ry="59" stroke="currentColor" strokeWidth="3" />
        <circle className="electron" r={radius} cx={reduced ? 160 : 0} cy="0" fill={color} stroke="none">
          {!reduced &&
            <animateMotion dur={duration} begin={begin} repeatCount="indefinite"
              path={reverse
                ? 'M 160 0 A 160 59 0 1 0 -160 0 A 160 59 0 1 0 160 0'
                : 'M 160 0 A 160 59 0 1 1 -160 0 A 160 59 0 1 1 160 0'} />}
        </circle>
      </g>)}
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
