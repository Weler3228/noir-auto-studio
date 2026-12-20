export const lang = 'pl'

export const nav = {
  brand: 'NOIR', descriptor: 'AUTO STUDIO',
  menu: 'Menu główne',
  links: [
    { label: 'Usługi', href: '#uslugi' },
    { label: 'Galeria', href: '#realizacje' },
    { label: 'Cennik', href: '#cennik' },
    { label: 'Kontakt', href: '#kontakt' },
  ],
}

export const cta = { label: 'Umów wizytę', href: '#kontakt' }

export const hero = {
  eyebrow: 'Studio detailingu  /  Poznań',
  title: 'Auto\ndetailing',
  subtitle: 'Korekta lakieru, powłoki ceramiczne i ochrona nadwozia folią PPF.',
  primaryCta: { label: 'Poznaj usługi', href: '#uslugi' },
  secondaryCta: { label: 'Zobacz galerię', href: '#realizacje' },
}

export const servicesHeading = 'Usługi'

export const services = [
  {
    id: 'korekta',
    title: 'Korekta lakieru',
    description: 'Polerowanie jedno- lub dwuetapowe usuwa drobne rysy i hologramy.',
    features: ['Ocena stanu lakieru', 'Korekta jedno- lub dwuetapowa', 'Zabezpieczenie powierzchni'],
    price: 'od 1200 zł',
  },
  {
    id: 'ceramika',
    title: 'Powłoka ceramiczna',
    description: 'Pięcioletnia powłoka ułatwia mycie i ogranicza osadzanie się brudu.',
    features: ['Przygotowanie i dekontaminacja', 'Powłoka ceramiczna 5-letnia', 'Pielęgnacja po aplikacji'],
    price: 'od 2800 zł',
  },
  {
    id: 'ppf',
    title: 'Folia ochronna PPF',
    description: 'Bezbarwna folia chroniąca lakier przed kamieniami, zarysowaniami i owadami.',
    features: ['Folia premium self-healing', 'Precyzyjny montaż bez cięcia', 'Ochrona przodu i progów'],
    price: 'od 4500 zł',
  },
]

export const portfolio = {
  title: 'Galeria',
  note: 'Zdjęcia poglądowe',
  prev: 'Poprzednie zdjęcie',
  next: 'Następne zdjęcie',
  close: 'Zamknij galerię',
  projects: [
    { car: 'Porsche 911 GT3 RS', image: '/projects/porsche-911.jpg' },
    { car: 'BMW M3 (F80)', image: '/projects/bmw-m3.jpg' },
    { car: 'Mercedes-AMG G63', image: '/projects/mercedes-amg-g63.jpg' },
    { car: 'Audi RS6 Avant', image: '/projects/audi-rs6.jpg' },
  ],
}

export const pricing = {
  eyebrow: 'Cennik',
  title: 'Przykładowe ceny',
  columns: ['Usługa', 'Hatchback / Sedan', 'SUV / Kombi'],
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
  description: 'NOIR AUTO STUDIO to fikcyjna marka stworzona na potrzeby portfolio. Użyj przykładowych danych. Formularz nie wysyła ani nie zapisuje wiadomości.',
  name: 'Imię',
  tel: 'Telefon',
  model: 'Model auta',
  message: 'Wiadomość',
  submit: 'Przetestuj formularz',
  success: 'Test zakończony. Formularz został wyczyszczony.',
}

export const copyright = 'NOIR AUTO STUDIO — fikcyjny projekt portfolio.'
