export const lang = 'pl'

export const nav = {
  brand: 'NOIR AUTO STUDIO',
  menu: 'Menu główne',
  links: [
    { label: 'Usługi', href: '#uslugi' },
    { label: 'Realizacje', href: '#realizacje' },
    { label: 'Cennik', href: '#cennik' },
    { label: 'Kontakt', href: '#kontakt' },
  ],
}

export const cta = { label: 'Umów wizytę', href: '#kontakt' }

export const hero = {
  eyebrow: 'Noir Auto Studio',
  title: 'Auto detailing premium',
  subtitle:
    'Korekta lakieru, powłoki ceramiczne i folie ochronne PPF. Kompleksowa pielęgnacja wnętrza i nadwozia.',
  primaryCta: cta,
  secondaryCta: { label: 'Zobacz realizacje', href: '#realizacje' },
  stats: [
    { value: '12+', label: 'lat doświadczenia' },
    { value: '500+', label: 'realizacji' },
    { value: '100%', label: 'satysfakcji' },
  ],
}

export const servicesHeading = { eyebrow: 'Usługi', title: 'Pakiety detailingu' }

export const services = [
  {
    id: 'korekta',
    title: 'Korekta lakieru',
    description: 'Usuwamy rysy, hologramy i matowienie. Przywracamy głębię i lustro lakieru.',
    features: ['Ocena stanu lakieru', 'Korekta jedno- lub dwuetapowa', 'Zabezpieczenie powierzchni'],
    price: 'od 1200 zł',
    cta: 'Umów wizytę',
  },
  {
    id: 'ceramika',
    title: 'Powłoka ceramiczna',
    description: 'Trwała ochrona lakieru na lata. Hydrofobowość, połysk i odporność na zabrudzenia.',
    features: ['Przygotowanie i dekontaminacja', 'Powłoka ceramiczna 5-letnia', 'Pielęgnacja po aplikacji'],
    price: 'od 2800 zł',
    cta: 'Umów wizytę',
  },
  {
    id: 'ppf',
    title: 'Folia ochronna PPF',
    description: 'Bezbarwna folia chroniąca lakier przed kamieniami, zarysowaniami i owadami.',
    features: ['Folia premium self-healing', 'Precyzyjny montaż bez cięcia', 'Ochrona przodu i progów'],
    price: 'od 4500 zł',
    cta: 'Umów wizytę',
  },
]
