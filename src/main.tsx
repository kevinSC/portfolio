import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const projects = [
  {
    name: 'Nexo',
    es: ['Plataforma configurable', 'Definir campos y validar registros en Rust. Verificar los resultados esperados de los módulos Lua.'],
    en: ['Configurable platform', 'Define fields and validate records in Rust. Check the expected output of Lua modules.'],
    repo: 'https://github.com/kevinSC/nexo',
    art: <><path d="M25 56 60 24 95 56 60 88Z M25 56H95" />
      {[[25,56],[60,24],[95,56],[60,88]].map(([x,y]) =>
        <circle key={y+x} cx={x} cy={y} r="9" fill="var(--ink)" />)}</>,
  },
  {
    name: 'SeatFlow',
    es: ['Reservas', 'Elegir asientos en un mapa de la sala y revisar la selección antes de reservar.'],
    en: ['Bookings', 'Pick seats on a venue map and review the selection before booking.'],
    demo: 'https://seatflow.amplify.app',
    repo: 'https://github.com/kevinSC/seatflow',
    art: <>{Array.from({ length: 12 }, (_, i) =>
      <rect key={i} x={16 + i%4 * 23} y={25 + Math.floor(i/4)*23}
        width="16" height="16" rx="4" fill={i === 5 || i === 6 ? 'currentColor' : 'none'} />)}</>,
  },
  {
    name: 'Physics Lab',
    es: ['Simulación', 'Cambiar el ángulo y la velocidad de un lanzamiento para comparar trayectorias.'],
    en: ['Simulation', 'Adjust the launch angle and speed to compare trajectories.'],
    demo: 'https://physics-lab.amplify.app',
    repo: 'https://github.com/kevinSC/physics-lab',
    art: <><path d="M12 90H108 M15 90Q60 -42 105 90" />
      <path d="M15 90Q55 12 95 90" strokeDasharray="4 5" />
      <circle cx="75" cy="31" r="7" fill="currentColor" /></>,
  },
  {
    name: 'Forma',
    es: ['Diseño de interfaces', 'Ajustar las propiedades de componentes de React y ver los cambios en el código JSX.'],
    en: ['Interface design', 'Adjust React component properties and see the changes in the JSX code.'],
    demo: 'https://forma.amplify.app',
    repo: 'https://github.com/kevinSC/forma',
    art: <><circle cx="40" cy="36" r="16" /><rect x="61" y="20" width="32" height="32" rx="5" />
      <path d="M22 91 40 59 58 91Z" /><circle cx="77" cy="76" r="16" fill="currentColor" /></>,
  },
]

function Orbit() {
  return <svg className="orbit" aria-hidden="true" viewBox="-200 -160 400 320" fill="none">
    <g stroke="currentColor">
      <circle r="142" strokeDasharray="2 6" />
      <path d="M-198 0H198 M0 -158V158" opacity=".25" />
      {[0, 60, 120].map(angle =>
        <ellipse key={angle} rx="160" ry="59" transform={`rotate(${angle})`} strokeWidth="3" />)}
    </g>
    <circle r="27" fill="currentColor" />
    <circle cx="160" r="10" fill="var(--gold)" />
    <circle cx="-80" cy="-138.56" r="7" fill="var(--ink)" />
    <circle cx="-80" cy="138.56" r="7" fill="var(--ink)" />
  </svg>
}

export function App() {
  const [lang, setLang] = useState<'es' | 'en'>('es')
  const es = lang === 'es'
  const brand = es ? 'Portafolio' : 'Portfolio'
  const title = es ? 'Frontend con' : 'Frontend with'

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `${brand} · ${title} React`
  }, [lang, brand, title])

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
          <h1>{title}<br /><em>React</em><span>.</span></h1>
          <p>{es ? 'Desarrollo full stack con énfasis en interfaces accesibles y fáciles de usar.'
            : 'Full-stack development with a focus on accessible, easy-to-use interfaces.'}</p>
          <div className="actions">
            <a href="#projects">{es ? 'Ver proyectos' : 'View projects'} <span aria-hidden="true">↓</span></a>
            <a href="https://github.com/kevinSC" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/kevin-cufino" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <Orbit />
      </div>
      <section aria-labelledby="projects">
        <h2 id="projects" tabIndex={-1}>{es ? 'Proyectos' : 'Projects'}</h2>
        <div className="grid">
          {projects.map(({ name, art, demo, repo, ...copy }, i) =>
            <article key={name}>
              <svg viewBox="0 0 120 112" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5">{art}</svg>
              <small>0{i+1} / {copy[lang][0]}</small>
              <h3>{name}</h3>
              <p>{copy[lang][1]}</p>
              <div className="links">
                {demo && <a href={demo} target="_blank" rel="noreferrer"
                  aria-label={`${es ? 'Abrir demo de' : 'Open demo of'} ${name}`}>{es ? 'Ver demo' : 'View demo'}</a>}
                <a href={repo} target="_blank" rel="noreferrer"
                  aria-label={`${es ? 'Abrir código de' : 'Open code of'} ${name}`}>{es ? 'Código' : 'Code'}</a>
              </div>
            </article>)}
        </div>
      </section>
    </main>
    <footer>
      <span>Kevin Steven Cufiño Robayo</span>
      <nav aria-label={es ? 'Perfil y código' : 'Profile and code'}>
        <a href="https://github.com/kevinSC" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/kevin-cufino" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com/kevinSC/portfolio" target="_blank" rel="noreferrer">
          {es ? 'Código del portafolio' : 'Portfolio code'}
        </a>
      </nav>
    </footer>
  </>
}

if (!import.meta.env.SSR) createRoot(document.getElementById('root')!).render(<App />)
