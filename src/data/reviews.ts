export type Review = {
  id: string;
  author: string;
  location?: string;
  rating: number | null;
  date: string;
  title: string;
  body: string;
  bodyEs: string;
  verified: boolean;
  theme: 'mechanical' | 'fees' | 'title' | 'positive';
};

export const REVIEW_SOURCE = 'PissedConsumer';
export const REVIEW_SOURCE_URL = 'https://sauls-motor.pissedconsumer.com/review.html';

export const RATING_BREAKDOWN: Record<number, number> = { 5: 3, 4: 0, 3: 0, 2: 1, 1: 10 };

export const reviews: Review[] = [
  {
    id: 'pc-6871919',
    author: 'Donis N.',
    rating: 1,
    date: '2025-09-22',
    title: 'Sold me a trash car',
    body:
      'Once I drove off the lot with the truck, the check engine light came on. ... They kept the vehicle over a month. ... The check engine light came back on. ... Ron Monk would never put Saul on the phone, and ... he always told me that Saul wouldn\u2019t even consider giving me a refund of $1800.',
    bodyEs:
      'Apenas sal\u00ed del lote con la troca, se encendi\u00f3 la luz de check engine. ... Se quedaron con el veh\u00edculo m\u00e1s de un mes. ... La luz volvi\u00f3 a encenderse. ... Nunca me pusieron a Sa\u00fal al tel\u00e9fono y ... me dijeron que no considerar\u00eda devolverme los $1,800.',
    verified: true,
    theme: 'mechanical'
  },
  {
    id: 'pc-1182606',
    author: 'Anonymous',
    location: 'Smithfield, NC',
    rating: null,
    date: '2018-02-04',
    title: 'I been knowing Cathy and Mr Saul for a Long time',
    body:
      'I brought two vehicles from saul motor i never had no problem with my vehicle i driving my f150 right now ... saul motor been very good to me',
    bodyEs:
      'Compr\u00e9 dos veh\u00edculos en Sauls Motor y nunca tuve problema con mi veh\u00edculo; ahora mismo ando mi F-150 ... Sauls Motor ha sido muy bueno conmigo.',
    verified: false,
    theme: 'positive'
  },
  {
    id: 'pc-1232743',
    author: 'Anonymous',
    rating: 1,
    date: '2018-04-17',
    title: 'More like FACTS \u201cwouldn\u2019t say pissed consumers\u201d',
    body:
      'They say that they\u2019ll help you finance a vehicle easily but as soon as one little thing they think goes wrong with the car, they will come to get it and then throw repo fees and other hidden fees at you. They lie to your face ...',
    bodyEs:
      'Dicen que te ayudan a financiar un veh\u00edculo f\u00e1cil, pero en cuanto creen que algo sali\u00f3 mal con el carro, vienen por \u00e9l y te tiran cargos de reposici\u00f3n y otros cargos escondidos. Te mienten en la cara ...',
    verified: false,
    theme: 'fees'
  },
  {
    id: 'pc-1013107',
    author: 'Anonymous',
    rating: 5,
    date: '2018-01-14',
    title: 'Good experience',
    body:
      'I found out my Lincoln had a salvage title after i switched insurance company, but the car did not give me any real problems. Mrs. Kathy was always nice and friendly to me. ... I paid my car off, and i still have it. I will go back to buy me a newer Lincoln in the near future.',
    bodyEs:
      'Descubr\u00ed que mi Lincoln ten\u00eda t\u00edtulo salvage despu\u00e9s de cambiar de aseguradora, pero el carro no me dio problemas reales. La se\u00f1ora Kathy siempre fue amable conmigo. ... Termin\u00e9 de pagar el carro y todav\u00eda lo tengo. Voy a volver a comprar un Lincoln m\u00e1s nuevo.',
    verified: false,
    theme: 'positive'
  },
  {
    id: 'pc-20180508',
    author: 'Anonymous',
    location: 'Smithfield, NC',
    rating: 1,
    date: '2018-05-08',
    title: 'DONT GIVE THEM YOUR BUSINESS!',
    body:
      'Your insurance will drop you. You will have many hidden issues with your car or truck. They will come take your vehicle in a heart beat.',
    bodyEs:
      'Tu aseguradora te va a dejar. Vas a tener muchos problemas escondidos con tu carro o troca. Vienen por tu veh\u00edculo en un abrir y cerrar de ojos.',
    verified: false,
    theme: 'title'
  },
  {
    id: 'pc-866228',
    author: 'Anonymous',
    location: 'Waynesboro, VA',
    rating: 5,
    date: '2016-12-09',
    title: 'Excellent experience',
    body:
      'If you are looking for a good place to get a used vehicle shop here first. I had the best treatment in obtaining a truck from them and they were excellent in working with me to get it. ... Most dealers in the area I have tried working with would not even give you a second look.',
    bodyEs:
      'Si buscas un buen lugar para comprar un veh\u00edculo usado, empieza aqu\u00ed. Me trataron de la mejor manera para sacar una troca y fueron excelentes para ayudarme a lograrlo. ... La mayor\u00eda de los dealers de la zona ni siquiera me miraban dos veces.',
    verified: false,
    theme: 'positive'
  }
];

export function reviewDate(iso: string, lang: 'es' | 'en') {
  return new Date(`${iso}T12:00:00`).toLocaleDateString(lang === 'es' ? 'es-US' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export const REVIEW_THEMES: Record<Review['theme'], { es: string; en: string; fixEs: string; fixEn: string }> = {
  mechanical: {
    es: 'Falla mec\u00e1nica',
    en: 'Mechanical failure',
    fixEs: 'Revisi\u00f3n mec\u00e1nica antes de entrega y estado del t\u00edtulo por escrito en la ficha.',
    fixEn: 'Mechanical inspection before delivery and written title status on every listing.'
  },
  fees: {
    es: 'Cargos y pagos',
    en: 'Fees and payments',
    fixEs: 'Precio y cargos explicados por escrito antes de firmar; n\u00famero de caso si algo no cuadra.',
    fixEn: 'Price and fees explained in writing before signing; a case number if something does not add up.'
  },
  title: {
    es: 'T\u00edtulo del veh\u00edculo',
    en: 'Vehicle title',
    fixEs: 'Cada unidad muestra limpio, reconstruido o salvage antes de hablar de precio. VIN verificado.',
    fixEn: 'Every unit shows clean, rebuilt or salvage before we talk price. VIN verified.'
  },
  positive: {
    es: 'Buena experiencia',
    en: 'Good experience',
    fixEs: 'Lo que funcion\u00f3 se mantiene: trato directo, financiamiento propio y seguimiento.',
    fixEn: 'What worked stays: direct service, in-house financing and follow-up.'
  }
};
