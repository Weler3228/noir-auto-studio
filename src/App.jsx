import { useState } from 'react'
import {
  nav, cta, hero, services, servicesHeading, portfolio, pricing, contact, copyright,
} from './content.js'

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header onKeyDown={event => {
      if (event.key === 'Escape') close()
    }}>
      <div className="container bar">
        <a className="brand" href="#top" onClick={close}>{nav.brand}</a>
        <a className="button booking" href={cta.href} onClick={close}>{cta.label}</a>
        <button
          className="burger"
          type="button"
          aria-label={nav.menu}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(value => !value)}
        >
          <span />
          <span />
        </button>
        <nav id="navigation" aria-label={nav.menu} className={open ? 'open' : ''}>
          {nav.links.map(link => (
            <a key={link.href} href={link.href} onClick={close}>{link.label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <main>
      <div className="container hero">
        <div className="intro">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>{hero.title}</h1>
          <p className="subtitle">{hero.subtitle}</p>
          <div className="actions">
            <a className="button primary" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M3 15 15 3M4 3h11v11" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </a>
            <a className="button" href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
          </div>
        </div>
        <ul className="stats">
          {hero.stats.map(stat => (
            <li key={stat.label}><strong>{stat.value}</strong>{stat.label}</li>
          ))}
        </ul>
      </div>
    </main>
  )
}

export default function App() {
  return (
    <div id="top" lang="pl">
      <Header />
      <Hero />
      <section id="uslugi" className="services">
        <div className="container">
          <p className="eyebrow">{servicesHeading.eyebrow}</p>
          <h2>{servicesHeading.title}</h2>
          <div className="services-grid">
            {services.map(service => (
              <article key={service.id} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.features.map(feature => <li key={feature}>{feature}</li>)}
                </ul>
                <p className="service-price">{service.price}</p>
                <a className="button" href={cta.href}>{service.cta}</a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Portfolio />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  )
}

function Portfolio() {
  return (
    <section id="realizacje" className="container block">
      <p className="eyebrow">{portfolio.eyebrow}</p>
      <h2>{portfolio.title}</h2>
      <div className="projects">
        {portfolio.projects.map(project => (
          <article key={project.id}>
            <div className="project-preview">
              <span>{project.id}</span>
              <img
                key={project.image}
                src={project.image}
                alt={project.car}
                loading="lazy"
                onLoad={event => { event.currentTarget.hidden = false }}
                onError={event => { event.currentTarget.hidden = true }}
              />
              <span>{project.note}</span>
            </div>
            <div className="project-caption">
              <h3>{project.car}</h3>
              <time>{project.year}</time>
            </div>
            <p>{project.service}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="cennik" className="container block">
      <p className="eyebrow">{pricing.eyebrow}</p>
      <h2 id="pricing-title">{pricing.title}</h2>
      <table className="prices" aria-labelledby="pricing-title">
        <thead>
          <tr>{pricing.columns.map(label => <th key={label} scope="col">{label}</th>)}</tr>
        </thead>
        <tbody>
          {pricing.rows.map(([service, sedan, suv]) => (
            <tr key={service}>
              <th scope="row">{service}</th>
              <td>{sedan}</td>
              <td>{suv}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="price-note">{pricing.note}</p>
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="kontakt" className="container block contact">
      <div>
        <p className="eyebrow">{contact.eyebrow}</p>
        <h2>{contact.title}</h2>
        <p className="subtitle">{contact.description}</p>
        <address>
          <a href={`tel:${contact.phone.replaceAll(' ', '')}`}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <p>{contact.address}</p>
          <p>{contact.weekdays}<br />{contact.saturday}</p>
        </address>
      </div>
      <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
        <label>{contact.name}<input name="name" autoComplete="given-name" required /></label>
        <label>{contact.tel}<input name="phone" type="tel" autoComplete="tel" required /></label>
        <label>{contact.model}<input name="model" required /></label>
        <label>{contact.message}<textarea name="message" rows={4} required /></label>
        <button type="submit" className="button primary">{contact.submit}</button>
        {submitted && <p role="status">{contact.success}</p>}
      </form>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-row">
          <a className="brand" href="#top">{nav.brand}</a>
          <ul>
            {nav.links.map(link => (
              <li key={link.href}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </div>
        <small>{copyright}</small>
      </div>
    </footer>
  )
}
