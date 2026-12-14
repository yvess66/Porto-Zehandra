import { useEffect, useState } from 'react'
import heroImg from './assets/FOTO2.jpg'
import reactLogo from './assets/react.png'
import phpLogo from './assets/PHP.png'
import flutterLogo from './assets/Flutter.png'
import laravelLogo from './assets/Laravel.png'
import pythonLogo from './assets/Python.png'
import dartLogo from './assets/Dart.png'
import welthImage from './assets/Welth1.png'
import welthUiImage from './assets/Welthui.png'
import './App.css'

const projects = [
  { slug: 'tiba-tiba-website', title: 'TTW', type: 'Website development', year: '2023', tone: 'sage', image: 'https://tibatibawebsite.vercel.app/assets/img/hero-bg.jpg', url: 'https://tibatibawebsite.vercel.app/' },
  { slug: 'sidik-mitra-sejahtera', title: 'Company', type: 'Company profile website', year: '2025', tone: 'clay', image: 'https://companyprofile-gamma.vercel.app/images/about-us.jpg', url: 'https://companyprofile-gamma.vercel.app/' },
  { slug: 'welth', title: 'Welth', type: 'Mobile application', year: '2026', tone: 'blue', image: welthImage, detailImage: welthUiImage, description: 'Welth is a health app that helps users monitor and manage their daily calorie intake. It makes tracking meals, understanding nutrition and building healthier habits simple through a clear, friendly mobile experience.' },
]

const services = [
  ['01', 'Digital design', 'Websites, Product interfaces, Design systems, Prototypes'],
  ['02', 'Brand direction', 'Identity systems, Art direction, Campaigns, Editorial'],
  ['03', 'Creative partnership', 'Workshops, Creative strategy, Mentoring, Consultancy'],
]

const experience = [
  ['Laravel Developer', 'Intern', '(March - July 2025)', 'Developed a dynamic news-style article website and custom CMS using Laravel and PHP, featuring responsive UI (Bootstrap, CSS, JavaScript) and a relational MySQL database to manage articles, categories, tags, and user roles.'],
  ['Mobile Application Developer', 'Community Service Grant - Universitas Mercu Buana', '(Oct 2025)', 'Developed a cross-platform calorie tracking app using Flutter and Dart for a community health initiative, implementing a hybrid SQLite/Cloud Firestore architecture for offline access and real-time sync.'],
]

const stack = [
  ['React', 'Frontend development', reactLogo],
  ['Laravel', 'Backend development', laravelLogo],
  ['PHP', 'Server-side scripting', phpLogo],
  ['Flutter', 'Mobile app development', flutterLogo],
  ['Python', 'Data processing and automation', pythonLogo],
  ['Dart', 'Cross-platform app language', dartLogo],
]

function Reveal({ children, className = '' }) {
  return <div className={`reveal ${className}`}>{children}</div>
}

function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('kima-theme') !== 'light')
  const [detail, setDetail] = useState(() => window.location.pathname.split('/').pop())

  // Sync theme to <html data-theme> and localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('kima-theme', dark ? 'dark' : 'light')
  }, [dark])

  // Animate sections into view as they enter the viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [detail])

  const goToProject = (slug) => (event) => {
    event.preventDefault()
    window.history.pushState({}, '', `/projects/${slug}`)
    setDetail(slug)
  }

  const goHome = () => {
    window.history.pushState({}, '', '/')
    setDetail('')
  }

  const selected = projects.find((project) => project.slug === detail)
  if (selected) return <ProjectDetail project={selected} onBack={goHome} />

  return (
    <div className="site-shell">
      <aside className="profile-panel" id="intro">
        <div className="profile-top">
          <div className="profile-identity">
            <img className="profile-avatar" src={heroImg} alt="Zehandra Gibran Nugroho" />
            <div>
              <h2>Zehandra Gibran Nugroho</h2>
              <p>Software Engineer</p>
            </div>
          </div>
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? '☼' : '◐'}
          </button>
        </div>

        <div className="profile-copy">
          <p className="intro-copy">
          I build full-stack web and mobile applications — from clean, functional interfaces to the systems and logic that power them — focused on solving real problems with practical, user-friendly solutions.
          </p>
          <p className="availability">
            <span /> Available for work
          </p>
          <a className="button" href="#profile-contact">Get in touch</a>
        </div>

        <div className="client-strip" aria-label="Technologies used">
          <div className="tech-track">
            <div className="tech-group" aria-hidden="true">
              <img className="tech-logo" src={reactLogo} alt="" />
              <img className="tech-logo" src={phpLogo} alt="" />
              <img className="tech-logo" src={flutterLogo} alt="" />
              <img className="tech-logo" src={laravelLogo} alt="" />
              <img className="tech-logo" src={pythonLogo} alt="" />
              <img className="tech-logo" src={dartLogo} alt="" />
            </div>
            <div className="tech-group" aria-hidden="true">
              <img className="tech-logo" src={reactLogo} alt="" />
              <img className="tech-logo" src={phpLogo} alt="" />
              <img className="tech-logo" src={flutterLogo} alt="" />
              <img className="tech-logo" src={laravelLogo} alt="" />
              <img className="tech-logo" src={pythonLogo} alt="" />
              <img className="tech-logo" src={dartLogo} alt="" />
            </div>
          </div>
        </div>

        <section className="profile-about">
          <h3><strong>About me.</strong></h3>
          <p1>A recent Informatics Engineering graduate with hands-on experience in full-stack web and mobile application development, as well as IT governance. Proficient in HTML, CSS, JavaScript, PHP, Python, Flutter, Dart, SQLite, and MySQL. 
              Passionate about problem-solving and building user-friendly applications, I am seeking an opportunity to contribute to a dynamic team while delivering impactful real-world solutions.</p1>
        </section>

        <section className="profile-stack">
          <h3>Stack.</h3>
          <div className="stack-list">
            {stack.map(([name, description, logo]) => (
              <div className="stack-item" key={name}>
                <span className="stack-icon">
                  <img src={logo} alt="" />
                </span>
                <div><strong>{name}</strong><span>{description}</span></div>
              </div>
            ))}
          </div>
        </section>

        <section className="profile-experience">
          <h3>Experience.</h3>
          {experience.map(([title, company, years, description]) => (
            <article className="profile-experience-item" key={title}>
              <h4>{title} <span>· {company} · {years}</span></h4>
              <p>{description}</p>
            </article>
          ))}
        </section>

        <section className="profile-contact" id="profile-contact">
          <h3>Reach out.</h3>
          <p>Let's work together to bring your ideas to life.</p>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=zehandrag@gmail.com" target="_blank" rel="noreferrer">zehandrag@gmail.com</a>
          <div className="social-links">
            <a href="https://www.instagram.com/zehandragibran/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.linkedin.com/in/zehandragibran/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </section>

        <p className="location">Based in Depok · Working worldwide</p>
      </aside>

      <main className="content-column">
        <Reveal>
          <section className="section about-section" id="about">
            <p className="section-label">01 / About</p>
            <div className="section-intro">
              <h2>
                Designing with
                <br />
                <em>intention.</em>
              </h2>
              <div>
                <p className="large-copy">
                  I'm a multidisciplinary designer with a soft spot for clear ideas, bold type and the details that
                  make a brand feel human.
                </p>
                <p>
                  For over 11 years, I've helped ambitious teams turn complex thoughts into simple, memorable
                  experiences. I work across identity, digital and direction.
                </p>
              </div>
            </div>
            <div className="stats">
              <div>
                <strong>
                  11<span>+</span>
                </strong>
                <small>Years of experience</small>
              </div>
              <div>
                <strong>
                  60<span>+</span>
                </strong>
                <small>Clients worldwide</small>
              </div>
              <div>
                <strong>
                  100<span>+</span>
                </strong>
                <small>Projects delivered</small>
              </div>
              <div>
                <strong>
                  97<span>%</span>
                </strong>
                <small>Client satisfaction</small>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="section" id="services">
            <p className="section-label">02 / Services</p>
            <h2 className="section-title">What I do.</h2>
            <div className="service-list">
              {services.map(([number, title, items]) => (
                <div className="service-row" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{items}</p>
                  <b>↗</b>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="section experience" id="experience">
            <p className="section-label">03 / Experience</p>
            <h2 className="section-title">Selected chapters.</h2>
            {experience.map(([title, company, years]) => (
              <div className="experience-row" key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{company}</p>
                </div>
                <span>{years}</span>
              </div>
            ))}
          </section>
        </Reveal>

        <Reveal>
          <section className="section work-section" id="work">
            <div className="work-heading">
              <div>
                <p className="section-label">Selected projects</p>
                <h2 className="section-title">
                  Projects I've
                  <br />
                  <em>worked on.</em>
                </h2>
              </div>
              <p>
                Scroll to explore
                <br />
                the archive ↓
              </p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <a
                  className={`project-card ${project.tone}`}
                  href={project.url || `/projects/${project.slug}`}
                  key={project.slug}
                  onClick={project.url ? undefined : goToProject(project.slug)}
                  target={project.url ? '_blank' : undefined}
                  rel={project.url ? 'noreferrer' : undefined}
                >
                  <div className="project-art" style={project.image ? { backgroundImage: `url(${project.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}>
                    <span>{project.title.split(' ')[0]}</span>
                  </div>
                  <div className="project-meta">
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.type}</p>
                    </div>
                    <span>{project.year} ↗</span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="contact-section" id="contact">
            <p className="section-label">05 / Contact</p>
            <h2>
              Have a good
              <br />
              <em>idea?</em>
            </h2>
            <p>Let's make it real. Drop me a line and tell me what you're working on.</p>
            <a className="email-link" href="https://mail.google.com/mail/?view=cm&fs=1&to=zehandrag@gmail.com" target="_blank" rel="noreferrer">
             zehandrag@gmail.com ↗
            </a>
            <footer>
              <span>© 2026 Zehandra </span>
              <span>Instagram: zehandragibran · LinkedIn · Are.na</span>
              <a href="#intro">Back to top ↑</a>
            </footer>
          </section>
        </Reveal>
      </main>
    </div>
  )
}

function ProjectDetail({ project, onBack }) {
  return (
    <main className="project-detail">
      <button className="back-link" onClick={onBack}>
        ← Back to work
      </button>

      <header className="detail-header">
        <p className="section-label">Project / {project.year}</p>
        <h1>{project.title}</h1>
        <p className="detail-type">{project.type}</p>
      </header>

      <div className="detail-body">
        <p className="detail-desc">
          {project.description || 'A considered visual language for a new way of seeing and making. This project brings strategy, identity and digital craft together in one clear experience.'}
        </p>
        <dl className="detail-meta">
          <div><dt>Year</dt><dd>{project.year}</dd></div>
          <div><dt>Type</dt><dd>{project.type}</dd></div>
          <div><dt>Role</dt><dd>Mobile Application Developer</dd></div>
        </dl>
      </div>

      <div className={`detail-art ${project.tone}`}>
        {project.detailImage
          ? <img src={project.detailImage} alt={`${project.title} interface`} />
          : <span>{project.title}</span>}
      </div>

      <button className="back-link next" onClick={onBack}>
        View all projects ↗
      </button>
    </main>
  )
}

export default App
