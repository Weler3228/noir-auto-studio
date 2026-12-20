import { useRef, useState } from 'react'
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
        <a className="brand" href="#top" onClick={close}>{nav.brand}<span>{nav.descriptor}</span></a>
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

function PhotoControls({ move }) {
  return (
    <div className="controls">
      {[-1, 1].map(step => (
        <button key={step} type="button" aria-label={step < 0 ? portfolio.prev : portfolio.next}
          onClick={() => move(step)}>
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true">
            <path d="M2 10h22m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </button>
      ))}
    </div>
  )
}

function usePhoto() {
  const [index, select] = useState(0)
  const count = portfolio.projects.length
  const move = step => select(i => (i + step + count) % count)
  return { photo: portfolio.projects[index], move, select }
}

function Hero() {
  const { photo, move } = usePhoto()
  return (
    <main>
      <img className="hero-photo" src={photo.image} alt="" fetchPriority="high" />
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
        <div className="hero-caption">
          <span aria-live="polite">{photo.car}</span>
          <PhotoControls move={move} />
        </div>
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
          <h2 className="eyebrow">{servicesHeading}</h2>
          {services.map(service => (
            <details key={service.id} className="service">
              <summary>
                <h3>{service.title}</h3>
                <span>{service.description}</span>
                <strong>{service.price}</strong>
              </summary>
              <div>
                <ul>
                  {service.features.map(feature => <li key={feature}>{feature}</li>)}
                </ul>
                <a className="button" href={cta.href}>{cta.label}</a>
              </div>
            </details>
          ))}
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
  const viewer = useRef(null)
  const { photo, select, move } = usePhoto()

  return (
    <section id="realizacje" className="container block">
      <p className="eyebrow">{portfolio.note}</p>
      <h2>{portfolio.title}</h2>
      <div className="projects">
        {portfolio.projects.map((project, index) => (
          <button key={project.image} aria-haspopup="dialog" onClick={() => {
            select(index)
            viewer.current.showModal()
          }}>
            <span className="project-preview">
              <img src={project.image} alt="" loading="lazy" decoding="async" />
            </span>
            {project.car}
          </button>
        ))}
      </div>
      <dialog ref={viewer} aria-label={portfolio.title} onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
        <button className="close" aria-label={portfolio.close} onClick={() => viewer.current.close()}>
          <svg width="24" height="24" aria-hidden="true">
            <path d="M3 3l18 18M3 21 21 3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        <img src={photo.image} alt={photo.car} />
        <div className="hero-caption">
          <span aria-live="polite">{photo.car}</span>
          <PhotoControls move={move} />
        </div>
      </dialog>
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
    event.currentTarget.reset()
    setSubmitted(true)
  }

  return (
    <section id="kontakt" className="container block contact">
      <div>
        <p className="eyebrow">{contact.eyebrow}</p>
        <h2>{contact.title}</h2>
        <p className="subtitle">{contact.description}</p>
      </div>
      <form autoComplete="off" onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
        <label>{contact.name}<input name="name" required /></label>
        <label>{contact.tel}<input name="phone" type="tel" pattern="(?:[+ ]*[0-9]){7,15} *" required /></label>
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
          <a className="brand" href="#top">{nav.brand}<span>{nav.descriptor}</span></a>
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
