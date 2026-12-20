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

export const portfolio = {
  eyebrow: 'Realizacje',
  title: 'Wybrane projekty',
  projects: [
    { id: '01', car: 'Porsche 911 GT3 RS', image: '/projects/porsche-911.jpg', service: 'Korekta dwuetapowa + ceramika 5-letnia', year: 2025, note: 'Lakier' },
    { id: '02', car: 'BMW M3 (F80)', image: '/projects/bmw-m3.jpg', service: 'Folia ochronna PPF Full Front', year: 2025, note: 'Przód auta' },
    { id: '03', car: 'Audi RS6 Avant', image: '/projects/audi-rs6.jpg', service: 'Pełna ochrona PPF + pielęgnacja wnętrza', year: 2024, note: 'Nadwozie i wnętrze' },
    { id: '04', car: 'Mercedes-AMG G63', image: '/projects/mercedes-amg-g63.jpg', service: 'Powłoka ceramiczna + detale wnętrza', year: 2024, note: 'Lakier i wnętrze' },
  ],
}

export const pricing = {
  eyebrow: 'Cennik',
  title: 'Orientacyjne ceny',
  columns: ['Usługa', 'Hatchback/Sedan', 'SUV/Kombi'],
  rows: [
    ['Korekta lakieru (1-etapowa)', 'od 1200 zł', 'od 1500 zł'],
    ['Korekta lakieru (2-etapowa)', 'od 1800 zł', 'od 2200 zł'],
    ['Powłoka ceramiczna (3 lata)', 'od 2200 zł', 'od 2600 zł'],
    ['Powłoka ceramiczna (5 lat)', 'od 2800 zł', 'od 3400 zł'],
    ['Folia PPF (Full Front)', 'od 4500 zł', 'od 5200 zł'],
    ['Pielęgnacja wnętrza', 'od 600 zł', 'od 800 zł'],
  ],
  note: 'Ceny mają charakter orientacyjny. Ostateczna wycena po oględzinach auta.',
}

export const contact = {
  eyebrow: 'Kontakt',
  title: 'Umów wizytę',
  description: 'Opisz stan auta i napisz, jaka usługa Cię interesuje. Dobierzemy pakiet i ustalimy termin wizyty.',
  phone: '+48 500 000 000',
  email: 'kontakt@noirautostudio.pl',
  address: 'ul. Przykładowa 12, Poznań',
  weekdays: 'Pn–Pt: 09:00–18:00',
  saturday: 'Sb: 10:00–14:00',
  name: 'Imię',
  tel: 'Telefon',
  model: 'Model auta',
  message: 'Wiadomość',
  submit: 'Wyślij zapytanie',
  success: 'Dziękujemy. Zapytanie zostało zapisane — skontaktujemy się wkrótce.',
}

export const copyright = '© 2026 Noir Auto Studio. Wszelkie prawa zastrzeżone.'
