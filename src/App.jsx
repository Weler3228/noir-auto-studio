import { useState } from 'react'
import { nav, cta, hero, services, servicesHeading } from './content.js'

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
    </div>
  )
}
