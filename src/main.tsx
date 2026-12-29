import { useEffect, useState } from 'react'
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

const experience = [
  {
    role: 'Desarrollador Full Stack',
    roleEn: 'Full-Stack Developer',
    org: 'Maquicardan · Freelance',
    orgEn: 'Maquicardan · Freelance',
    period: 'Feb 2026 – Dec 2026',
    es: [
      'Construí un ERP y CRM a medida con React, TypeScript, Rust y PostgreSQL para gestionar clientes y servicios.',
      'Simplifiqué el registro de servicios con formularios paso a paso en una PWA instalable para móvil y escritorio.',
    ],
    en: [
      'Built a custom ERP and CRM with React, TypeScript, Rust and PostgreSQL to manage customers and services.',
      'Simplified service registration with step-by-step forms in an installable PWA for mobile and desktop.',
    ],
  },
  {
    role: 'Analista de Soporte de Aplicaciones',
    roleEn: 'Application Support Analyst',
    org: 'Fenalco Antioquia',
    orgEn: 'Fenalco Antioquia',
    period: 'Oct 2020 – Feb 2026',
    es: [
      'Desarrollé aplicaciones web y el equipo automatizó la aprobación de facturas, reduciendo la espera de meses a dos horas.',
      'Apoyé la automatización de los reportes diarios de Fenalcobra (500 a 800 registros por día) y guié a clientes a conectar sus sistemas a Factible, usada por más de 1.200 empresas.',
    ],
    en: [
      'Built web applications and helped automate invoice approval, cutting the wait from months to two hours.',
      'Helped automate Fenalcobra daily reports (500 to 800 records per day) and guided clients to connect their systems to Factible, used by more than 1,200 companies.',
    ],
  },
  {
    role: 'Desarrollador de IA conversacional',
    roleEn: 'Conversational AI Developer',
    org: 'Freelance · Eventos y catering',
    orgEn: 'Freelance · Events and catering',
    period: 'Mar 2026 – May 2026',
    es: [
      'Construí un asistente conversacional con RAG para recopilar preferencias de clientes y preparar propuestas de boda a medida.',
    ],
    en: [
      'Built a conversational assistant with RAG to gather client preferences and help wedding planners tailor proposals.',
    ],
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
  const title = es ? 'Desarrollador y arquitecto de sistemas' : 'Developer and systems architect'
  const groups = es ? capabilities : capabilitiesEn

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `${brand} · ${title}`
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
        <ul className="capabilities">
          {groups.map(({ title, items }) =>
            <li key={title}>
              <h3>{title}</h3>
              <ul className="chips">
                {items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </li>)}
        </ul>
      </section>
      <section aria-labelledby="experience">
        <h2 id="experience">{es ? 'Experiencia' : 'Experience'}</h2>
        <ol className="experience">
          {experience.map(entry =>
            <li key={entry.role}>
              <div className="role">
                <h3>{es ? entry.role : entry.roleEn}</h3>
                <span className="period">{entry.period}</span>
              </div>
              <p className="org">{es ? entry.org : entry.orgEn}</p>
              <ul>
                {entry[lang].map(point => <li key={point}>{point}</li>)}
              </ul>
            </li>)}
        </ol>
        <div className="education">
          <h3>{es ? 'Formación' : 'Education'}</h3>
          <ul>
            {education.map(item => <li key={item.es}>{item[lang]}</li>)}
          </ul>
        </div>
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
