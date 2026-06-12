const services = [
  'Custom Web Apps',
  'Enterprise Laravel Platforms',
  'Cross-Platform Mobile Apps',
  'API Integration & Backends',
  'Performance & SEO Optimization',
]

const projects = [
  {
    title: 'PrimeCart Laravel Commerce',
    image: '/projects/primecart-real.jpg',
    challenge:
      'The company was losing sales because their old store was slow, inventory updates were delayed, and checkout errors happened during peak hours.',
    solution:
      'I rebuilt the platform in Laravel with queue-based inventory sync, Redis caching, and a streamlined checkout flow. Result: faster pages and a stable buying experience.',
    stack: 'Laravel, MySQL, Redis, Vue',
  },
  {
    title: 'MediLine Appointments System',
    image: '/projects/mediline-real.jpg',
    challenge:
      'A healthcare company managed appointments manually, causing double-booking, missed reminders, and poor reporting visibility.',
    solution:
      'I delivered a Laravel API with role-based dashboards and a Flutter app for booking and reminders. This reduced conflicts and improved team response time.',
    stack: 'Laravel, Flutter, Firebase Cloud Messaging',
  },
  {
    title: 'BuildFlow Company Portal',
    image: '/projects/buildflow-real.jpg',
    challenge:
      'The operations team used disconnected spreadsheets for projects, invoices, and field reports, which delayed decisions and caused data mistakes.',
    solution:
      'I built a centralized Laravel portal with secure role permissions, live KPI widgets, and automated PDF reporting. Teams got one trusted source of truth.',
    stack: 'Laravel, Livewire, PostgreSQL',
  },
]

function App() {
  return (
    <main className="portfolio">
      <header className="hero">
        <p className="eyebrow">Freelance Web & App Developer</p>
        <h1>Mohammad Mazloum</h1>
        <p className="lead">
          I design and build high-performance web and mobile products that look
          modern, load fast, and convert visitors into clients.
        </p>
        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href="https://wa.me/96176809258"
            target="_blank"
            rel="noreferrer"
          >
            Contact on WhatsApp
          </a>
          <a className="btn btn-ghost" href="tel:+96176809258">
            Call: +96176809258
          </a>
        </div>
      </header>

      <section className="section">
        <h2>What I Do</h2>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service} className="card service-card">
              <h3>{service}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="section laravel-section">
        <h2>Laravel Mastery</h2>
        <p>
          I am master in Laravel projects, from architecture and secure APIs to
          scalable dashboards, background jobs, payment integrations, and
          long-term maintainable code.
        </p>
      </section>

      <section className="section">
        <h2>Project Case Studies</h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="card project-card">
              <img src={project.image} alt={project.title} className="project-image" />
              <h3>{project.title}</h3>
              <p>
                <strong>Problem:</strong> {project.challenge}
              </p>
              <p>
                <strong>Solution:</strong> {project.solution}
              </p>
              <span>{project.stack}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact-section">
        <h2>Let&apos;s Build Your Next Product</h2>
        <p>
          Ready to launch a professional website or app? Send me a message and
          I&apos;ll get back to you quickly.
        </p>
        <a
          className="btn btn-primary"
          href="https://wa.me/96176809258"
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp: +96176809258
        </a>
      </section>
    </main>
  )
}

export default App
