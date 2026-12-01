// La ficha "proximamente" sigue con placeholder: no hay destino ni fotos confirmadas.
import placeholder from '../assets/images/destinations/placeholder.jpg';
import europaClasicaCover from '../assets/images/destinations/europa-clasica.jpg';
import europaClasica01 from '../assets/images/destinations/europa-clasica/01.jpg';
import europaClasica02 from '../assets/images/destinations/europa-clasica/02.jpg';
import europaClasica03 from '../assets/images/destinations/europa-clasica/03.jpg';
import europaClasica04 from '../assets/images/destinations/europa-clasica/04.jpg';
import japonCover from '../assets/images/destinations/japon-nueva-york.jpg';
import japon01 from '../assets/images/destinations/japon-nueva-york/01.jpg';
import japon02 from '../assets/images/destinations/japon-nueva-york/02.jpg';
import japon03 from '../assets/images/destinations/japon-nueva-york/03.jpg';
import japon04 from '../assets/images/destinations/japon-nueva-york/04.jpg';
import egiptoCover from '../assets/images/destinations/egipto.jpg';
import egipto01 from '../assets/images/destinations/egipto/01.jpg';
import egipto02 from '../assets/images/destinations/egipto/02.jpg';
import europaCentralCover from '../assets/images/destinations/europa-central.jpg';
import europaCentral01 from '../assets/images/destinations/europa-central/01.jpg';
import europaCentral02 from '../assets/images/destinations/europa-central/02.jpg';
import europaCentral03 from '../assets/images/destinations/europa-central/03.jpg';
import franciaCover from '../assets/images/destinations/francia-bretana.jpg';
import francia01 from '../assets/images/destinations/francia-bretana/01.jpg';
import francia02 from '../assets/images/destinations/francia-bretana/02.jpg';
import francia03 from '../assets/images/destinations/francia-bretana/03.jpg';
import londresCover from '../assets/images/hero/hero-londres.jpg';
import flyerCartagena from '../assets/images/flyers/flyer-cartagena.jpeg';
import flyerJapon from '../assets/images/flyers/flyer-japon.jpeg';
import flyerEuropa from '../assets/images/flyers/flyer-europa.jpeg';

function gallery(photos) {
  return photos.map(([src, alt]) => ({ src, alt }));
}

const packages = [
  {
    id: 'europa-clasica',
    slug: 'europa-clasica',
    title: 'Europa Clásica',
    shortDescription:
      'Recorré París, Roma, Viena, Praga y Budapest en un viaje en grupo, con la coordinación de Molinari de principio a fin.',
    description:
      'Un recorrido por algunas de las capitales más lindas de Europa: los bulevares de París, la historia viva de Roma, los palacios de Viena, el casco antiguo de Praga y el Danubio a su paso por Budapest. Viajás en grupo y con la coordinación de Molinari, para disfrutar cada ciudad sin ocuparte de la organización.',
    image: europaClasicaCover,
    imageAlt: 'La torre Eiffel al atardecer, junto al Sena y un puente de París.',
    gallery: gallery([
      [europaClasica01, 'La torre Eiffel al atardecer, junto al Sena y un puente de París.'],
      [europaClasica02, 'Una góndola frente a la basílica de Santa Maria della Salute, en Venecia.'],
      [europaClasica03, 'Un grupo de viajeros de espaldas, mirando el Coliseo de Roma.'],
      [europaClasica04, 'El Gran Canal de Venecia y la basílica de Santa Maria della Salute.'],
    ]),
    destinations: ['París', 'Roma', 'Viena', 'Praga', 'Budapest'],
    departureDate: 'A confirmar',
    duration: 'A confirmar',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: true,
    status: 'disponible',
    itinerary: [
      {
        day: 1,
        title: 'Llegada a París',
        description:
          'Encuentro con el grupo y primer paseo por la ciudad.',
      },
      {
        day: 2,
        title: 'París',
        description:
          'Tiempo para recorrer el centro, los museos y los barrios de la ciudad.',
      },
      {
        day: 3,
        title: 'Roma',
        description:
          'Traslado y paseo por el centro histórico.',
      },
      {
        day: 4,
        title: 'Viena',
        description:
          'Un día para conocer el centro y algunos de sus palacios.',
      },
      {
        day: 5,
        title: 'Praga',
        description:
          'Recorrido por la ciudad vieja y sus miradores.',
      },
      {
        day: 6,
        title: 'Budapest',
        description:
          'Cierre del viaje, con tiempo libre antes del regreso.',
      },
    ],
    included: [
      'Acompañamiento de un coordinador durante el viaje.',
      'Alojamiento según el programa que se confirme.',
      'Traslados previstos entre las ciudades del recorrido.',
      'Desayunos.',
    ],
    excluded: [
      'Vuelos, salvo que el programa confirmado los incluya.',
      'Comidas no detalladas en el programa.',
      'Gastos personales.',
      'Todo lo que no esté escrito en el programa confirmado.',
    ],
    importantInfo:
      'Fechas, documentación, horarios y servicios se confirman con Molinari antes de reservar. Los valores y las formas de pago se consultan directamente con la agencia.',
    faq: [
      {
        question: '¿Cuáles son las próximas fechas?',
        answer:
          'La agencia comunica las fechas de salida cuando el programa está cerrado. Escribinos por WhatsApp y te avisamos.',
      },
      {
        question: '¿El itinerario es el programa final?',
        answer:
          'El recorrido muestra el espíritu del viaje. El programa día por día se confirma con la agencia antes de reservar.',
      },
      {
        question: '¿Dónde consulto el valor y la forma de pago?',
        answer:
          'Escribinos por WhatsApp y te pasamos los valores y las formas de pago.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'japon-nueva-york',
    slug: 'japon-nueva-york',
    title: 'Japón y Nueva York',
    shortDescription:
      'Veintiún días entre Nueva York y lo mejor de Japón: Tokio, el Monte Fuji, Kioto, Nara, Hiroshima y Miyajima, en tren bala y con acompañamiento desde Buenos Aires.',
    description:
      'Un viaje que une dos mundos. Empezamos y terminamos en Nueva York, a metros de Times Square, y en el medio recorremos Japón con guías de habla hispana: Tokio y su museo de arte digital teamLab, el Lago Ashi con el Monte Fuji de fondo, dos noches en un hotel tradicional japonés en Hakone, los templos de Kioto, los ciervos de Nara, el torii que parece flotar sobre el mar en Miyajima e Hiroshima. Entre ciudades viajamos en tren bala y las valijas grandes van por camión, para que el recorrido sea más liviano. El grupo sale de Buenos Aires el 10 de marzo de 2027, acompañado por Héctor y Mónica.',
    image: japonCover,
    imageAlt: 'La torre de Tokio y el Empire State de Nueva York, iluminados al anochecer.',
    flyer: flyerJapon,
    flyerAlt:
      'Flyer del viaje a Japón y Nueva York, salida en marzo de 2027 con extensión a Nueva York.',
    gallery: gallery([
      [japon01, 'Torii rojos entre cerezos en flor, con visitantes recorriendo el sendero.'],
      [japon02, 'El Empire State y el skyline de Nueva York al atardecer.'],
      [japon03, 'La torre de Tokio iluminada, con el monte Fuji detrás.'],
      [japon04, 'Una pagoda, el monte Fuji y el Coliseo entre cerezos en flor.'],
    ]),
    destinations: ['Nueva York', 'Tokio', 'Hakone', 'Kioto', 'Nara', 'Hiroshima', 'Miyajima'],
    departureDate: '10/03/2027',
    duration: '21 días',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: true,
    status: 'disponible',
    departures: [{ city: 'Buenos Aires', date: '10/03/2027', price: 'USD 12.595' }],
    itinerary: [
      {
        day: 1,
        title: 'Trelew – Buenos Aires (opcional)',
        description:
          'Para quienes suman el tramo aéreo Trelew – Buenos Aires – Trelew, se puede agregar la noche en el Hotel Cyan, con desayuno.',
      },
      {
        day: 2,
        title: 'Buenos Aires – Nueva York',
        description:
          'Encuentro en el Hotel Cyan a las 14:30 y bus a Ezeiza (quienes viajan por su cuenta se presentan en el aeropuerto a las 16:00). Vuelo de American Airlines a Nueva York a las 21:10. Noche a bordo.',
      },
      {
        day: 3,
        title: 'Llegada a Nueva York',
        description:
          'Llegada al aeropuerto JFK a las 6:00 y traslado al hotel con guía. Tarde libre para caminar por la Séptima Avenida hasta Central Park, a siete cuadras. Alojamiento en el Crowne Plaza Times Square.',
      },
      {
        day: 4,
        title: 'Nueva York – Tokio',
        description: 'Desayuno y traslado al aeropuerto para volar a Tokio. Noche a bordo.',
      },
      {
        day: 5,
        title: 'Llegada a Tokio',
        description:
          'Llegada al aeropuerto de Haneda a las 14:35 y traslado con asistente de habla hispana. Primera caminata grupal para conocer los alrededores. Alojamiento en el Hotel New Otani, Garden Tower.',
      },
      {
        day: 6,
        title: 'Tokio',
        description:
          'Mirador de la Torre de Tokio, el Santuario Meiji y su bosque, y el barrio de Harajuku. Almuerzo incluido. Por la tarde, el Templo Senso-ji en Asakusa, el más antiguo de la ciudad, y la calle comercial Nakamise.',
      },
      {
        day: 7,
        title: 'Tokio: teamLab Borderless',
        description:
          'Visita a teamLab Borderless, el museo de arte digital donde las paredes reaccionan a tu cuerpo y una flor se abre dentro de tu taza de té. Regreso al hotel caminando entre parques, unos 35 minutos.',
      },
      {
        day: 8,
        title: 'Tokio – Hakone',
        description:
          'Las valijas viajan aparte hasta Kioto; para Hakone alcanza con una mochila. Mini crucero por el Lago Ashi con vista al Monte Fuji, el Santuario de Hakone y el antiguo puesto de control Sekisho. Almuerzo y cena incluidos. Noche en hotel tradicional japonés, en habitación japonesa.',
      },
      {
        day: 9,
        title: 'Hakone',
        description:
          'Teleférico de Hakone sobre el valle volcánico de Owakudani, con vistas al Fuji y al lago. Almuerzo incluido. Por la tarde, el Museo al Aire Libre de Hakone, con esculturas de Rodin y Henry Moore. Cena incluida.',
      },
      {
        day: 10,
        title: 'Hakone – Kioto – Nara',
        description:
          'Tren bala a Kioto y bus privado a Nara: el Templo Todai-ji con su Gran Buda de bronce, el parque de los ciervos que saludan inclinando la cabeza y el Santuario Kasuga. Almuerzo incluido. Alojamiento en el Kyoto Tokyu Hotel, habitación superior.',
      },
      {
        day: 11,
        title: 'Kioto',
        description:
          'El bosque de bambú de Arashiyama, el Templo Tenryu-ji y el Pabellón Dorado. Almuerzo incluido. Por la tarde, el Santuario Fushimi Inari y su camino de miles de torii rojos.',
      },
      {
        day: 12,
        title: 'Kioto',
        description:
          'El Castillo Nijo, el Templo Sanjusangendo y sus 1.001 estatuas, y el Templo Kiyomizu-dera. Almuerzo incluido. Cierre del día en Gion, el barrio histórico de las geishas.',
      },
      {
        day: 13,
        title: 'Kioto – Miyajima – Hiroshima',
        description:
          'Tren bala a Hiroshima y cruce en barco a la isla sagrada de Miyajima, con su santuario y el torii que parece flotar sobre el mar. Almuerzo libre. Alojamiento en el Hotel Granvia Hiroshima.',
      },
      {
        day: 14,
        title: 'Hiroshima',
        description:
          'Visita guiada al Parque y Museo Conmemorativo de la Paz y a la Cúpula de la Bomba Atómica. Almuerzo incluido. Tarde libre.',
      },
      {
        day: 15,
        title: 'Hiroshima – Tokio',
        description:
          'Tren bala a Tokio y visita al Mercado Exterior de Tsukiji, la cocina de la ciudad (almuerzo libre). Por la tarde, el distrito de Ginza.',
      },
      {
        day: 16,
        title: 'Tokio',
        description: 'Día libre para recorrer la ciudad a tu ritmo.',
      },
      {
        day: 17,
        title: 'Tokio – Nueva York',
        description:
          'Vuelo a Nueva York por la tarde; por la diferencia horaria se llega el mismo día. Traslado al hotel con guía de habla hispana.',
      },
      {
        day: 18,
        title: 'Nueva York',
        description:
          'Excursión guiada de día completo: Central Park, Harlem, la Quinta Avenida, Rockefeller Center, Chelsea y el High Line, Little Italy, Chinatown y la Zona Cero. Incluye la entrada a la Estatua de la Libertad.',
      },
      {
        day: 19,
        title: 'Nueva York',
        description: 'Día libre para museos, compras o un espectáculo de Broadway.',
      },
      {
        day: 20,
        title: 'Nueva York – Buenos Aires',
        description:
          'Día libre con el equipaje guardado en el hotel. A las 19:00, traslado al aeropuerto para el vuelo nocturno a Buenos Aires.',
      },
      {
        day: 21,
        title: 'Llegada a Buenos Aires',
        description:
          'Llegada a Ezeiza a las 10:45. Para quienes suman el aéreo a Trelew, la fecha se define con la agencia.',
      },
    ],
    included: [
      'Pasajes aéreos internacionales con American Airlines, en clase turista: Buenos Aires – Nueva York – Tokio – Nueva York – Buenos Aires.',
      'Alojamiento en habitación doble en los hoteles previstos o similares: Crowne Plaza Times Square (Nueva York), New Otani Garden Tower (Tokio), Hakone Yunohana Prince en habitación japonesa (Hakone), Kyoto Tokyu (Kioto) y Granvia (Hiroshima).',
      'Desayuno diario. En Japón, además, 7 almuerzos y 2 cenas.',
      'Excursiones y entradas del itinerario con guía de habla hispana, incluida la Estatua de la Libertad.',
      'Tren bala en clase turista reservada: Odawara – Kioto, Kioto – Hiroshima e Hiroshima – Tokio.',
      'Traslados en Nueva York y en Japón con guía o asistente de habla hispana.',
      'Envío del equipaje principal por camión entre Tokio y Kioto, ida y vuelta.',
      'Bus del Hotel Cyan a Ezeiza, ida y vuelta.',
      'Acompañamiento de Héctor y Mónica durante todo el viaje.',
    ],
    excluded: [
      'Tramo aéreo Trelew – Buenos Aires – Trelew y noche en el Hotel Cyan (opcionales).',
      'Almuerzos en Miyajima y en Tsukiji, y comidas no detalladas.',
      'Equipaje adicional (más de una valija por pasajero).',
      'Llamadas telefónicas y gastos personales.',
      'Todo servicio no detallado como incluido.',
    ],
    importantInfo:
      'Valor por persona en habitación doble: USD 10.990 más USD 1.605 de impuestos (USD 12.595 en total). Suplemento por habitación single: USD 2.990. El orden de las visitas puede cambiar por razones operativas o climáticas, siempre cumpliendo los servicios incluidos. Los pasajes aéreos no son reembolsables ni transferibles: consultanos la política de cancelación antes de reservar.',
    faq: [
      {
        question: '¿Cuándo sale y cuándo vuelve el grupo?',
        answer:
          'El grupo sale de Buenos Aires el miércoles 10 de marzo de 2027 y vuelve a Ezeiza el lunes 29 de marzo. Si viajás desde Trelew, podés sumar el tramo aéreo y la noche previa en el Hotel Cyan.',
      },
      {
        question: '¿Qué documentación necesito?',
        answer:
          'Pasaporte vigente, con al menos seis meses de validez desde la fecha de regreso. Para Estados Unidos necesitás visa vigente, también para hacer tránsito. Para Japón, con pasaporte argentino no hace falta visa en estadías de turismo de hasta 90 días.',
      },
      {
        question: '¿Cómo se manejan las valijas en Japón?',
        answer:
          'Para las dos noches en Hakone y las dos en Hiroshima, la valija grande viaja aparte en camión y vos llevás solo una mochila con lo necesario. Así los traslados en tren bala son mucho más cómodos.',
      },
      {
        question: '¿Puedo viajar en habitación single?',
        answer: 'Sí, con un suplemento de USD 2.990 sobre el valor por persona.',
      },
      {
        question: '¿Dónde consulto las formas de pago?',
        answer: 'Escribinos por WhatsApp y te pasamos las formas de pago y la disponibilidad.',
      },
    ],
    isDemo: false,
  },
  {
    id: 'egipto',
    slug: 'egipto',
    title: 'Egipto',
    shortDescription:
      'Las pirámides, los templos de Luxor y Asuán y la navegación por el Nilo, en un viaje en grupo coordinado por Molinari.',
    description:
      'El Egipto de siempre en un solo viaje: El Cairo y sus pirámides, los templos de Luxor y Asuán y un tramo navegando el Nilo. Viajás en grupo y con la coordinación de Molinari, para recorrer cada lugar con tranquilidad.',
    image: egiptoCover,
    imageAlt: 'Las pirámides de Guiza con camellos en el desierto.',
    gallery: gallery([
      [egipto01, 'Las pirámides de Guiza con camellos en primer plano.'],
      [egipto02, 'Las pirámides de Guiza en el desierto, bajo un cielo despejado.'],
    ]),
    destinations: ['El Cairo', 'Luxor', 'Asuán', 'Crucero por el Nilo'],
    departureDate: 'A confirmar',
    duration: 'A confirmar',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: true,
    status: 'disponible',
    itinerary: [
      {
        day: 1,
        title: 'Llegada a El Cairo',
        description:
          'Llegada y encuentro con el grupo.',
      },
      {
        day: 2,
        title: 'El Cairo',
        description:
          'Visita a las pirámides y al museo de la ciudad.',
      },
      {
        day: 3,
        title: 'Luxor',
        description:
          'Traslado y visita a los templos de la zona.',
      },
      {
        day: 4,
        title: 'Crucero por el Nilo',
        description:
          'Navegación entre los templos de la ribera.',
      },
      {
        day: 5,
        title: 'Asuán',
        description:
          'Un día en la ciudad y sus alrededores.',
      },
      {
        day: 6,
        title: 'Regreso',
        description:
          'Cierre del viaje y regreso.',
      },
    ],
    included: [
      'Acompañamiento de un coordinador durante el viaje.',
      'Alojamiento según el programa que se confirme.',
      'Tramo en crucero por el Nilo, si queda incluido en el programa final.',
      'Desayunos.',
    ],
    excluded: [
      'Vuelos, salvo que el programa confirmado los incluya.',
      'Comidas no detalladas en el programa.',
      'Gastos personales.',
      'Todo lo que no esté escrito en el programa confirmado.',
    ],
    importantInfo:
      'Fechas, documentación, horarios y servicios se confirman con Molinari antes de reservar. Los valores y las formas de pago se consultan directamente con la agencia.',
    faq: [
      {
        question: '¿Cuáles son las próximas fechas?',
        answer:
          'La agencia comunica las fechas de salida cuando el programa está cerrado. Escribinos por WhatsApp y te avisamos.',
      },
      {
        question: '¿El crucero por el Nilo ya está incluido?',
        answer:
          'Forma parte del recorrido propuesto y se confirma junto con el resto del programa.',
      },
      {
        question: '¿Dónde consulto el valor y la forma de pago?',
        answer:
          'Escribinos por WhatsApp y te pasamos los valores y las formas de pago.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'europa-central',
    slug: 'europa-central',
    title: 'Europa Central',
    shortDescription:
      'Madrid, Berlín, Dresde, Praga, Viena y Salzburgo, con cierre en Venecia y Roma: un recorrido por Europa en septiembre de 2027.',
    description:
      'Un recorrido por Madrid, Berlín, Dresde, Praga, Viena y Salzburgo, con cierre en Venecia y Roma. Salida en septiembre de 2027, en grupos cerrados de la empresa. Molinari te asesora en cada paso para que lo disfrutes sin preocupaciones.',
    image: europaCentralCover,
    imageAlt: 'El Coliseo de Roma al atardecer, entre cipreses.',
    flyer: flyerEuropa,
    flyerAlt: 'Flyer del viaje a Europa Central, salida en septiembre de 2027.',
    gallery: gallery([
      [europaCentral01, 'El Coliseo de Roma al atardecer, entre cipreses.'],
      [europaCentral02, 'La torre Eiffel al atardecer, junto al Sena y un puente de París.'],
      [europaCentral03, 'Una góndola frente a la basílica de Santa Maria della Salute, en Venecia.'],
    ]),
    destinations: ['Madrid', 'Berlín', 'Dresde', 'Praga', 'Viena', 'Salzburgo', 'Venecia', 'Roma'],
    departureDate: 'Septiembre 2027',
    duration: 'A confirmar',
    modality: 'Salida acompañada',
    accompanied: true,
    featured: false,
    status: 'disponible',
    itinerary: [],
    included: [
      'Aéreo.',
      'Hoteles céntricos en cada ciudad.',
      'Desayunos y cenas.',
      'Acompañamiento.',
      'Asistencia.',
    ],
    excluded: [],
    importantInfo:
      'Salida en septiembre de 2027. Grupos cerrados de la empresa. Consultanos por disponibilidad.',
    faq: [
      {
        question: '¿Es una salida acompañada?',
        answer:
          'Sí. Incluye acompañamiento y es un grupo cerrado de la empresa. Consultanos por disponibilidad.',
      },
      {
        question: '¿Qué ciudades recorre?',
        answer:
          'Madrid, Berlín, Dresde, Praga, Viena, Salzburgo, Venecia y Roma.',
      },
      {
        question: '¿Dónde consulto el valor y la forma de pago?',
        answer:
          'Escribinos por WhatsApp y te pasamos los valores y las formas de pago.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'francia-bretana',
    slug: 'francia-bretana',
    title: 'Francia y Bretaña',
    shortDescription:
      'De París al Mont Saint-Michel, Saint-Malo y Avallon: la Francia de los grandes íconos y de los pueblos con encanto.',
    description:
      'Un viaje que combina la elegancia de París con la Francia más pintoresca: la abadía del Mont Saint-Michel, las murallas de Saint-Malo frente al mar y los pueblos del interior, como Avallon. Molinari te asesora en cada paso para que lo disfrutes sin preocupaciones.',
    image: franciaCover,
    imageAlt: 'Mont Saint-Michel iluminado al anochecer, sobre el islote y la playa.',
    gallery: gallery([
      [francia01, 'Mont Saint-Michel iluminado al anochecer, sobre el islote y la playa.'],
      [francia02, 'El Gran Canal de Venecia y la basílica de Santa Maria della Salute.'],
      [francia03, 'Aurora boreal verde sobre montañas nevadas y un lago.'],
    ]),
    destinations: ['París', 'Mont Saint-Michel', 'Saint-Malo', 'Avallon'],
    departureDate: 'A confirmar',
    duration: 'A confirmar',
    modality: 'A confirmar',
    accompanied: false,
    featured: false,
    status: 'disponible',
    itinerary: [
      {
        day: 1,
        title: 'Llegada a París',
        description: 'Llegada y primer paseo por la ciudad.',
      },
      {
        day: 2,
        title: 'París',
        description: 'Tiempo para el centro y sus barrios.',
      },
      {
        day: 3,
        title: 'Mont Saint-Michel',
        description: 'Traslado y visita a la abadía y su entorno.',
      },
      {
        day: 4,
        title: 'Saint-Malo',
        description: 'Un día en la ciudad amurallada.',
      },
      {
        day: 5,
        title: 'Avallon',
        description: 'Escala en el interior de Francia.',
      },
      {
        day: 6,
        title: 'Cierre del recorrido',
        description:
          'Regreso. El punto de salida se confirma con el programa.',
      },
    ],
    included: [
      'Alojamiento según el programa que se confirme.',
      'Traslados previstos entre las ciudades del recorrido.',
      'Desayunos.',
    ],
    excluded: [
      'Vuelos, salvo que el programa confirmado los incluya.',
      'Comidas no detalladas en el programa.',
      'Gastos personales.',
      'Todo lo que no esté escrito en el programa confirmado.',
    ],
    importantInfo:
      'La modalidad del viaje, las fechas y los servicios se confirman con Molinari antes de reservar. Los valores y las formas de pago se consultan directamente con la agencia.',
    faq: [
      {
        question: '¿Es una salida acompañada?',
        answer:
          'La modalidad se confirma con la agencia. Escribinos por WhatsApp y te contamos cómo se organiza.',
      },
      {
        question: '¿El itinerario es el programa final?',
        answer:
          'El recorrido muestra el espíritu del viaje. El programa día por día se confirma con la agencia antes de reservar.',
      },
      {
        question: '¿Dónde consulto el valor y la forma de pago?',
        answer:
          'Escribinos por WhatsApp y te pasamos los valores y las formas de pago.',
      },
    ],
    isDemo: true,
  },
  {
    id: 'cartagena',
    slug: 'cartagena',
    title: 'Cartagena de Indias',
    shortDescription:
      'Siete noches all inclusive en el Hotel Cartagena Plaza: una escapada al Caribe con el respaldo y la atención de Molinari Viajes.',
    description:
      'Cartagena de Indias, con siete noches all inclusive en el Hotel Cartagena Plaza. Una escapada al Caribe con el respaldo y la atención de Molinari Viajes.',
    // Portada provisoria: no hay foto de Cartagena. Es la aurora de la galería de Francia y Bretaña.
    image: francia03,
    imageAlt: 'Aurora boreal verde sobre montañas nevadas y un lago. Foto provisoria, a reemplazar por una de Cartagena.',
    flyer: flyerCartagena,
    flyerAlt:
      'Flyer del viaje a Cartagena, 7 noches all inclusive, salidas enero y febrero 2027.',
    gallery: [],
    destinations: ['Cartagena de Indias'],
    departureDate: '22/01, 26/01 y 05/02/2027',
    duration: '7 noches',
    modality: 'A confirmar',
    accompanied: false,
    featured: false,
    status: 'disponible',
    departures: [
      { city: 'Córdoba', date: '05/02/2027', price: 'USD 1.520' },
      { city: 'Buenos Aires', date: '26/01/2027', price: 'USD 1.690' },
      { city: 'Mendoza', date: '22/01/2027', price: 'USD 1.570' },
    ],
    itinerary: [],
    included: ['Aéreo.', 'Hotel Cartagena Plaza.', 'All inclusive.', 'Traslados.', 'Asistencia.'],
    excluded: [],
    importantInfo: 'Precios por persona. Consultanos por disponibilidad.',
    faq: [],
    isDemo: false,
  },
  {
    id: 'tras-la-huella-de-la-mimosa',
    slug: 'tras-la-huella-de-la-mimosa',
    title: 'Tras la huella de la Mimosa',
    shortDescription:
      'Escocia, Inglaterra y Gales en un viaje pensado para la comunidad galesa del Chubut: del puerto de donde zarpó la Mimosa a los pueblos de los primeros colonos.',
    description:
      'Este no es un recorrido de castillos: es un viaje de regreso. Al puerto de Liverpool de donde zarpó la Mimosa en 1865, a los pueblos de donde salieron los primeros colonos, a Bala, donde Michael D. Jones soñó una Gales al otro lado del océano, a Caernarfon, ciudad natal de Lewis Jones, y a las tierras que le dieron nombre a Puerto Madryn. Escocia e Inglaterra enmarcan el viaje; Gales, de norte a sur, es el corazón.',
    // Foto provisoria: reemplazar por una de Gales (por ejemplo, el castillo de Caernarfon).
    image: londresCover,
    imageAlt: 'El Big Ben y el Parlamento de Londres junto al Támesis.',
    gallery: [],
    destinations: [
      'Edimburgo',
      'Tierras Altas',
      'Inverness',
      'Glasgow',
      'Liverpool',
      'Caernarfon',
      'Aberystwyth',
      'Cardiff',
      'Stonehenge',
      'Londres',
    ],
    departureDate: 'A confirmar',
    duration: '18 días',
    modality: 'Grupo con guía de habla hispana',
    accompanied: false,
    featured: false,
    status: 'proximamente',
    story: [
      {
        place: 'Liverpool',
        text: 'El punto de partida de toda la historia. De su puerto zarpó la Mimosa el 28 de mayo de 1865, y ahí vivían los organizadores de la emigración, entre ellos Lewis Jones. El grupo tendrá un momento de homenaje propio frente al Mersey.',
      },
      {
        place: 'Bala',
        text: 'El pueblo de Michael D. Jones, el pastor que imaginó una pequeña Gales más allá de Gales. Sin su idea, la colonia del Chubut no habría existido.',
      },
      {
        place: 'Caernarfon y la península de Llŷn',
        text: 'La ciudad natal de Lewis Jones, fundador de Trelew, y las tierras de Love Jones-Parry, que le dio nombre a Puerto Madryn. En Nant Gwrtheyrn se enseña y se cuida la lengua galesa.',
      },
      {
        place: 'Aberystwyth',
        text: 'En la Biblioteca Nacional de Gales está la memoria escrita de la colonia: Y Drafod, cartas, fotografías y libros impresos en el Chubut. Varias familias pueden encontrar ahí rastros de los suyos.',
      },
      {
        place: 'Aberdare y Mountain Ash',
        text: 'Los dos pueblos del valle del Cynon que más pasajeros aportaron a la Mimosa. Muy cerca, la mina Big Pit muestra el trabajo que muchos de ellos dejaron atrás.',
      },
      {
        place: 'Cardiff',
        text: 'El museo St Fagans reconstruye la Gales del siglo XIX, la misma que los colonos recrearon en el valle del Chubut con sus capillas y sus chacras.',
      },
    ],
    itinerary: [
      {
        day: 1,
        title: 'Llegada a Edimburgo',
        description: 'Recepción en el aeropuerto con el guía acompañante de habla hispana y traslado al hotel.',
      },
      {
        day: 2,
        title: 'Edimburgo',
        description:
          'Recorrido por la Ciudad Vieja y la Royal Mile, visita al Castillo de Edimburgo, la catedral de St Giles y el Palacio de Holyrood, y paseo por la Ciudad Nueva. Tarde libre.',
      },
      {
        day: 3,
        title: 'Edimburgo',
        description:
          'Día libre. Excursión de medio día al Castillo de Stirling, con parada en los Kelpies, las dos cabezas de caballo de acero de treinta metros.',
      },
      {
        day: 4,
        title: 'Edimburgo – Tierras Altas – Inverness',
        description:
          'Rumbo al norte por Pitlochry, con visita a una destilería de whisky, y el Parque Nacional de Cairngorms. Antes de llegar a Inverness, el campo de batalla de Culloden.',
      },
      {
        day: 5,
        title: 'Inverness – Lago Ness – Glencoe – Glasgow',
        description:
          'El Lago Ness y el Castillo de Urquhart, las esclusas de Fort Augustus, el Ben Nevis, el valle de Glencoe y el Lago Lomond. Jornada larga de ruta, compensada por el paisaje.',
      },
      {
        day: 6,
        title: 'Glasgow',
        description:
          'La catedral y la Necrópolis, George Square, la Merchant City y el Riverside Museum, a orillas del Clyde. Tarde libre.',
      },
      {
        day: 7,
        title: 'Glasgow – Distrito de los Lagos – Liverpool',
        description:
          'Cruce a Inglaterra y navegación por el lago Windermere, en el Distrito de los Lagos. Por la tarde, llegada a Liverpool.',
      },
      {
        day: 8,
        title: 'Liverpool, el puerto de la Mimosa',
        description:
          'Uno de los días centrales del viaje. Momento de homenaje del grupo frente al Mersey, el Museo Marítimo y su sala de la emigración, y las Welsh Streets de Toxteth, con su Madryn Street. También, el Liverpool de los Beatles.',
      },
      {
        day: 9,
        title: 'Liverpool – Llangollen – Bala – Caernarfon',
        description:
          'Entrada a Gales por el acueducto de Pontcysyllte y llegada a Bala, el pueblo de Michael D. Jones. Por la tarde, el Parque Nacional de Eryri.',
      },
      {
        day: 10,
        title: 'Caernarfon y la península de Llŷn',
        description:
          'El castillo de Caernarfon y la ciudad amurallada, las tierras de Madryn y almuerzo en Nant Gwrtheyrn, el centro de la lengua galesa.',
      },
      {
        day: 11,
        title: 'Caernarfon – Eryri – Aberystwyth',
        description:
          'Tren de cremallera a la cumbre del Snowdon (según la temporada y el clima), Beddgelert y Machynlleth, donde se reunió el último parlamento de una Gales independiente.',
      },
      {
        day: 12,
        title: 'Aberystwyth',
        description:
          'Presentación en la Biblioteca Nacional de Gales del material sobre la colonia del Chubut. Por la tarde, funicular de Constitution Hill y paseo marítimo.',
      },
      {
        day: 13,
        title: 'Aberystwyth – Aberdare – Blaenavon – Cardiff',
        description:
          'Los valles mineros del sur: Aberdare y Mountain Ash, los pueblos que más colonos aportaron, y descenso a la mina Big Pit guiado por antiguos mineros.',
      },
      {
        day: 14,
        title: 'Cardiff',
        description:
          'El museo al aire libre St Fagans, el castillo y la bahía de Cardiff. Por la noche, cena de cocina galesa con coro.',
      },
      {
        day: 15,
        title: 'Cardiff – Stonehenge – Londres',
        description: 'Visita a Stonehenge y su centro de interpretación, y llegada a Londres.',
      },
      {
        day: 16,
        title: 'Londres',
        description:
          'Westminster, el Big Ben, la Abadía, el Palacio de Buckingham, Trafalgar Square, la Torre de Londres y el Tower Bridge. Tarde libre.',
      },
      {
        day: 17,
        title: 'Londres',
        description: 'Día libre, con excursión de medio día a Oxford y sus colegios universitarios.',
      },
      {
        day: 18,
        title: 'Salida de Londres',
        description: 'Traslado al aeropuerto para el vuelo de regreso.',
      },
    ],
    included: [
      'Aéreo internacional Buenos Aires – Londres – Buenos Aires.',
      '18 noches de alojamiento en los hoteles previstos o similares, con desayuno diario.',
      'Bus privado durante todo el recorrido y guía acompañante de habla hispana del día 1 al 18.',
      'Visitas del itinerario con guía de habla hispana.',
      'Entradas: Castillo de Edimburgo, destilería en Pitlochry, Culloden, Castillo de Urquhart, lago Windermere, Museo Marítimo de Liverpool, Castillo de Caernarfon, Nant Gwrtheyrn, Biblioteca Nacional de Gales, funicular de Constitution Hill, Big Pit, St Fagans y Stonehenge.',
      'Almuerzo en Nant Gwrtheyrn.',
      'Traslados de llegada en Edimburgo y de salida en Londres.',
    ],
    excluded: [
      'Comidas no indicadas como incluidas.',
      'Excursiones opcionales.',
      'Propinas a guías y choferes.',
      'Autorización electrónica de viaje (ETA) del Reino Unido.',
      'Todo servicio no indicado como incluido.',
    ],
    importantInfo:
      'Recorrido en preparación: las fechas, el valor, los hoteles y los encuentros especiales (la presentación en la Biblioteca Nacional de Gales y el homenaje en Liverpool) están sujetos a confirmación. Los días 5, 7, 9, 11 y 13 tienen varias horas de bus. Para viajar necesitás pasaporte vigente y la autorización electrónica de viaje (ETA) del Reino Unido, que se tramita online.',
    faq: [
      {
        question: '¿Cuándo sale y cuánto cuesta?',
        answer:
          'Estamos terminando de armar el recorrido. Escribinos por WhatsApp y te avisamos apenas estén confirmadas las fechas y el valor.',
      },
      {
        question: '¿Por qué es un viaje especial para el Chubut?',
        answer:
          'Cada parada en Gales y en Liverpool está elegida por su vínculo con la colonia galesa: el puerto de la Mimosa, el pueblo de Michael D. Jones, la ciudad de Lewis Jones, las tierras de Madryn y el archivo de la colonia en la Biblioteca Nacional de Gales.',
      },
      {
        question: '¿Qué documentación necesito?',
        answer:
          'Pasaporte vigente y la autorización electrónica de viaje (ETA) del Reino Unido, que se tramita online antes de viajar. Te recomendamos verificar los requisitos vigentes al momento de reservar.',
      },
    ],
    isDemo: false,
  },
  {
    id: 'proximamente',
    slug: 'proximamente',
    title: 'Destino a confirmar',
    shortDescription:
      'Estamos preparando nuevas salidas. Escribinos y te avisamos apenas esté confirmado el próximo destino.',
    description:
      'Muy pronto se suman nuevos destinos. Escribinos y te avisamos apenas esté confirmada la próxima salida.',
    image: placeholder,
    imageAlt: 'Imagen ilustrativa para una próxima salida, todavía sin destino confirmado.',
    gallery: gallery([
      [placeholder, 'Imagen ilustrativa para una próxima salida, todavía sin destino confirmado.'],
    ]),
    destinations: [],
    departureDate: 'A confirmar',
    duration: 'A confirmar',
    modality: 'A confirmar',
    accompanied: false,
    featured: false,
    status: 'proximamente',
    itinerary: [],
    included: [],
    excluded: [],
    importantInfo:
      'El destino, las fechas y el programa se publican cuando Molinari los confirme.',
    faq: [],
    isDemo: true,
  },
];

// La home muestra los tres paquetes con flyer. El flag `featured` no cambia: el catálogo lo usa para ordenar.
const featuredSlugs = ['cartagena', 'japon-nueva-york', 'europa-central'];

export function getAllPackages() {
  return packages;
}

export function getFeaturedPackages() {
  return featuredSlugs
    .map((slug) => packages.find((item) => item.slug === slug))
    .filter(Boolean)
    .slice(0, 3);
}

export function getPackageBySlug(slug) {
  return packages.find((item) => item.slug === slug) ?? null;
}

export function getRelatedPackages(slug) {
  return packages.filter((item) => item.slug !== slug);
}
