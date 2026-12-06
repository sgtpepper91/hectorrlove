// Sources: “EUROPA IMPERIAL Y FLANDES 4” in Pages; booked flights supplied by
// the traveller on 18 October 2026; Catacombs on 1 April at 15:30 confirmed by
// the traveller on 7 November 2026. Timetables below are itinerary information,
// not a live service. Dates are local calendar dates, never browser-local instants.
export const cities = [
  {
    id: "budapest",
    name: "Budapest",
    country: "Hungría",
    coords: [47.4979, 19.0402],
    dates: "20–22 marzo",
    number: 1,
  },
  {
    id: "vienna",
    name: "Viena",
    country: "Austria",
    coords: [48.2082, 16.3738],
    dates: "22–24 marzo",
    number: 2,
  },
  {
    id: "prague",
    name: "Praga",
    country: "Chequia",
    coords: [50.0875, 14.4213],
    dates: "24–26 marzo",
    number: 3,
  },
  {
    id: "amsterdam",
    name: "Ámsterdam",
    country: "Países Bajos",
    coords: [52.3676, 4.9041],
    dates: "26–29 marzo",
    number: 4,
  },
  {
    id: "brussels",
    name: "Bruselas",
    country: "Bélgica",
    coords: [50.8466, 4.3528],
    dates: "29 marzo–1 abril",
    number: 5,
  },
  {
    id: "paris",
    name: "París",
    country: "Francia",
    coords: [48.8566, 2.3522],
    dates: "1–3 abril",
    number: 6,
  },
];

export const airports = {
  MEX: {
    name: "Ciudad de México · Benito Juárez",
    city: "CDMX",
    coords: [19.4361, -99.0719],
  },
  CDG: {
    name: "París · Charles de Gaulle",
    city: "París",
    coords: [49.0097, 2.5479],
  },
  BUD: {
    name: "Budapest · Ferenc Liszt",
    city: "Budapest",
    coords: [47.4298, 19.2611],
  },
  PRG: {
    name: "Praga · Václav Havel",
    city: "Praga",
    coords: [50.1008, 14.26],
  },
  AMS: {
    name: "Ámsterdam · Schiphol",
    city: "Ámsterdam",
    coords: [52.3105, 4.7683],
  },
};

export const hotels = [
  {
    id: "zenit",
    city: "budapest",
    name: "Zenit Budapest Palace",
    address: "Apáczai Csere János utca 7, 1052 Budapest, Hungría",
    coords: [47.49484, 19.05012],
    checkIn: "2027-03-20",
    checkOut: "2027-03-22",
    rooms: "2 habitaciones dobles",
    source: "https://budapest.zenithoteles.com/en/",
    coordinateSource: "https://www.openstreetmap.org/node/2435122733",
  },
  {
    id: "royal",
    city: "vienna",
    name: "Hotel Royal",
    address: "Singerstraße 3, 1010 Viena, Austria",
    coords: [48.20788, 16.37232],
    checkIn: "2027-03-22",
    checkOut: "2027-03-24",
    rooms: "2 habitaciones dobles",
    source: "https://www.hotelroyal.at/en/",
    coordinateSource: "https://www.openstreetmap.org/node/956430138",
  },
  {
    id: "kk-central",
    city: "prague",
    name: "K+K Hotel Central",
    address: "Hybernská 10, 110 00 Praga 1, Chequia",
    coords: [50.08682, 14.43085],
    checkIn: "2027-03-24",
    checkOut: "2027-03-26",
    rooms: "2 habitaciones dobles",
    source: "https://www.kkhotels.com/hotel/kk-hotel-central-prague/",
    coordinateSource: "https://www.openstreetmap.org/way/30751783",
  },
  {
    id: "barbizon",
    city: "amsterdam",
    name: "NH Collection Amsterdam Barbizon Palace",
    address: "Prins Hendrikkade 59–72, 1012 AD Ámsterdam, Países Bajos",
    coords: [52.3763414, 4.8999733],
    checkIn: "2027-03-26",
    checkOut: "2027-03-29",
    rooms: "2 habitaciones dobles",
    source:
      "https://www.nh-hotels.com/en/hotel/nh-collection-amsterdam-barbizon-palace",
    coordinateSource:
      "https://www.nh-hotels.com/en/hotel/nh-collection-amsterdam-barbizon-palace/map",
  },
  {
    id: "novotel",
    city: "brussels",
    name: "Novotel Brussels off Grand Place",
    address: "120, rue du Marché aux Herbes, 1000 Bruselas, Bélgica",
    coords: [50.846302, 4.354746],
    checkIn: "2027-03-29",
    checkOut: "2027-04-01",
    similar: true,
    rooms: "2 habitaciones dobles",
    source: "https://all.accor.com/hotel/1030/index.es.shtml",
    coordinateSource: "https://all.accor.com/hotel/1030/index.es.shtml",
  },
  {
    id: "rochester",
    city: "paris",
    name: "Rochester Champs-Élysées",
    address: "92, rue La Boétie, 75008 París, Francia",
    coords: [48.87235, 2.3093],
    checkIn: "2027-04-01",
    checkOut: "2027-04-03",
    rooms: "2 habitaciones dobles",
    source: "https://www.hrochester.com/en/",
    coordinateSource: "https://www.openstreetmap.org/node/3780950462",
  },
];

export const flights = [
  {
    id: "af179",
    mode: "flight",
    airline: "Air France",
    number: "AF179",
    from: "MEX",
    to: "CDG",
    departure: "2027-03-19T19:55:00-06:00",
    arrival: "2027-03-20T13:25:00+01:00",
    day: 1,
    booked: true,
    note: "Noche a bordo. Llegada al día siguiente, 20 de marzo.",
  },
  {
    id: "af1294",
    mode: "flight",
    airline: "Air France",
    number: "AF1294",
    from: "CDG",
    to: "BUD",
    departure: "2027-03-20T14:55:00+01:00",
    arrival: "2027-03-20T17:10:00+01:00",
    day: 2,
    booked: true,
    note: "Conexión en CDG tras el vuelo AF179. Escala: 1 h 30 min.",
  },
  {
    id: "kl1356",
    mode: "flight",
    airline: "KLM",
    number: "KL1356",
    from: "PRG",
    to: "AMS",
    departure: "2027-03-26T14:30:00+01:00",
    arrival: "2027-03-26T16:00:00+01:00",
    day: 8,
    booked: true,
    note: "El documento incluye una maleta de 23 kg.",
  },
  {
    id: "af178",
    mode: "flight",
    airline: "Air France",
    number: "AF178",
    from: "CDG",
    to: "MEX",
    departure: "2027-04-03T13:10:00+02:00",
    arrival: "2027-04-03T16:55:00-06:00",
    day: 16,
    booked: true,
    note: "Salida y llegada el 3 de abril, en la hora local de cada aeropuerto.",
  },
];

export const trains = [
  {
    id: "train-bud-vie",
    mode: "train",
    from: "budapest",
    to: "vienna",
    date: "2027-03-22",
    departureTime: "10:30",
    arrivalTime: "13:20",
    day: 4,
    note: "Clase Standard. Traslados de salida y llegada a la estación por cuenta propia.",
  },
  {
    id: "train-vie-prg",
    mode: "train",
    from: "vienna",
    to: "prague",
    date: "2027-03-24",
    departureTime: "13:10",
    arrivalTime: "17:16",
    day: 6,
    note: "Salida desde Wien Hauptbahnhof. Tren directo, categoría Standard. Traslados a la estación en Viena y al hotel en Praga por cuenta propia.",
  },
  {
    id: "train-ams-bru",
    mode: "train",
    from: "amsterdam",
    to: "brussels",
    date: "2027-03-29",
    departureTime: "12:10",
    arrivalTime: "14:30",
    day: 11,
    note: "Salida desde Amsterdam Centraal. Categoría Standard. Taxi a la estación y traslado al hotel por cuenta propia.",
  },
  {
    id: "train-bru-par",
    mode: "train",
    from: "brussels",
    to: "paris",
    date: "2027-04-01",
    departureTime: "11:13",
    arrivalTime: "12:35",
    day: 14,
    note: "Salida desde Bruxelles-Midi. Categoría Standard. Traslados a la estación y al hotel por cuenta propia.",
  },
];

export const excursions = [
  {
    id: "waterland",
    mode: "excursion",
    day: 9,
    city: "amsterdam",
    name: "Molinos y pueblos de Waterland",
    places: [
      { name: "Ámsterdam", coords: [52.3676, 4.9041] },
      { name: "Zaanse Schans", coords: [52.4736, 4.8167] },
      { name: "Edam", coords: [52.5123, 5.048] },
      { name: "Volendam", coords: [52.4939, 5.0703] },
      { name: "Marken", coords: [52.4584, 5.1064] },
      { name: "Ámsterdam", coords: [52.3676, 4.9041] },
    ],
  },
  {
    id: "flanders",
    mode: "excursion",
    day: 13,
    city: "brussels",
    name: "Gante y Brujas",
    places: [
      { name: "Bruselas", coords: [50.8466, 4.3528] },
      { name: "Gante", coords: [51.0543, 3.7174] },
      { name: "Brujas", coords: [51.2093, 3.2247] },
      { name: "Bruselas", coords: [50.8466, 4.3528] },
    ],
  },
];

export const days = [
  {
    number: 1,
    date: "2027-03-19",
    title: "Empieza la aventura",
    location: "Ciudad de México → París",
    routes: ["af179"],
    summary: "Salida de México y noche a bordo.",
    activities: [
      {
        title: "Rumbo a Europa",
        text: "Cita en el aeropuerto de Ciudad de México para abordar el vuelo Air France AF179 hacia París. Salida a las 19:55, hora de CDMX. Noche a bordo; llegada a París el 20 de marzo.",
      },
    ],
  },
  {
    number: 2,
    date: "2027-03-20",
    title: "Bienvenidos a Budapest",
    location: "París → Budapest",
    city: "budapest",
    routes: ["af1294"],
    hotel: "zenit",
    summary: "Conexión en París, llegada y traslado al hotel.",
    activities: [
      {
        title: "Escala en Charles de Gaulle",
        time: "13:25–14:55",
        text: "Llegada del AF179 a las 13:25 y conexión con AF1294 a las 14:55. Escala de 1 h 30 min en CDG; horarios locales de París.",
      },
      {
        title: "Llegada a Budapest",
        time: "17:10",
        text: "Llegada del vuelo AF1294. Traslado aeropuerto–hotel incluido. Alojamiento en Budapest.",
      },
    ],
  },
  {
    number: 3,
    date: "2027-03-21",
    title: "A orillas del Danubio",
    location: "Budapest",
    city: "budapest",
    hotel: "zenit",
    summary: "Buda, Pest y el Parlamento húngaro.",
    activities: [
      {
        title: "Visita de Budapest y Parlamento",
        time: "10:00",
        duration: "4 horas",
        meeting:
          "Oficina de Cityrama, Báthory utca 19, Budapest 1054 · distrito V",
        text: "Después del desayuno, recorrido por el Distrito del Castillo, Iglesia de Matías, Bastión de los Pescadores y colina Gellért. Continuación por el puente Elisabeth, Mercado Central, Gran Sinagoga, City Park y Plaza de los Héroes; Ópera, Basílica de San Esteban y Parlamento. La visita descrita del Parlamento incluye la escalera central, los pasillos y el Gran Salón con la Santa Corona Húngara.",
      },
    ],
  },
  {
    number: 4,
    date: "2027-03-22",
    title: "Próxima parada: Viena",
    location: "Budapest → Viena",
    city: "vienna",
    routes: ["train-bud-vie"],
    hotel: "royal",
    summary: "Viaje en tren y tarde libre en la ciudad imperial.",
    activities: [
      {
        title: "De Budapest a Viena",
        text: "Desayuno y traslado por cuenta propia a la estación. Tren a las 10:30, llegada a Viena a las 13:20. Traslado al hotel por cuenta propia. Tarde libre para actividades personales y alojamiento.",
      },
    ],
  },
  {
    number: 5,
    date: "2027-03-23",
    title: "La Viena imperial",
    location: "Viena",
    city: "vienna",
    hotel: "royal",
    summary:
      "Palacio de Schönbrunn a las 10:30 y visita por Viena a las 14:30.",
    activities: [
      {
        title: "Visita guiada por el Palacio de Schönbrunn",
        time: "10:30",
        meeting: "Fuente Ehrenhof, en el exterior del Palacio de Schönbrunn",
        booked: true,
        text: "Después del desayuno, visita guiada para 4 personas.",
      },
      {
        title: "Visita guiada por Viena",
        time: "14:30",
        duration: "2 horas",
        meeting: "Albertinaplatz",
        text: "Inicio en los alrededores de Albertinaplatz, seguido por la Ópera y la Academia de Bellas Artes. El recorrido contempla Naschmarkt o los exteriores del Museo Sisí y la Escuela Española de Equitación, y continúa por la Secesión de Viena, el Musikverein y la Iglesia de San Carlos.",
      },
    ],
  },
  {
    number: 6,
    date: "2027-03-24",
    title: "Camino a Praga",
    location: "Viena → Praga",
    city: "prague",
    routes: ["train-vie-prg"],
    hotel: "kk-central",
    summary: "Tren directo desde Wien Hauptbahnhof.",
    activities: [
      {
        title: "De Viena a Praga",
        text: "Desayuno y traslado por cuenta propia a Wien Hauptbahnhof. Salida a las 13:10 y llegada directa a Praga a las 17:16. Traslado al hotel por cuenta propia y alojamiento.",
      },
    ],
  },
  {
    number: 7,
    date: "2027-03-25",
    title: "La ciudad de las cien torres",
    location: "Praga",
    city: "prague",
    hotel: "kk-central",
    summary: "Panorámica en autobús y paseo por la ciudad histórica.",
    activities: [
      {
        title: "Visita panorámica y a pie",
        time: "09:30",
        duration: "3 horas",
        meeting: "Na Florenci 1413/33, Praga 1",
        text: "Después del desayuno, una hora en autobús por el Museo Nacional, Casa Danzante, puente de Carlos, Teatro Nacional y Rudolfinum. Recorrido a pie por los alrededores del castillo de Praga y continuación por la calle París, plaza de la Ciudad Vieja, barrio judío y torre de la Pólvora. Final en la plaza de Wenceslao.",
      },
    ],
  },
  {
    number: 8,
    date: "2027-03-26",
    title: "Destino: los canales",
    location: "Praga → Ámsterdam",
    city: "amsterdam",
    routes: ["kl1356"],
    hotel: "barbizon",
    summary: "Vuelo KLM y llegada a Ámsterdam.",
    activities: [
      {
        title: "De Praga a Ámsterdam",
        text: "Desayuno y traslado al aeropuerto Václav Havel (Ruzyně) de Praga; el documento no especifica si este traslado está incluido. Vuelo KL1356 a las 14:30, llegada a Schiphol a las 16:00. Traslado de llegada aeropuerto–hotel incluido. Alojamiento.",
      },
    ],
  },
  {
    number: 9,
    date: "2027-03-27",
    title: "Molinos, queso y Waterland",
    location: "Zaanse Schans · Edam · Volendam · Marken",
    city: "amsterdam",
    routes: ["waterland"],
    hotel: "barbizon",
    summary: "Excursión por los pueblos y paisajes neerlandeses.",
    activities: [
      {
        title: "Zaanse Schans, Edam, Volendam y Marken",
        time: "08:45",
        duration: "6 h 50 min",
        meeting: "De Ruijterkade 151, Ámsterdam, Países Bajos",
        text: "Desayuno. Molinos de Zaanse Schans, lugares históricos de Edam y su plaza del Mercado del Queso. Cerca de Volendam, visita a un productor de quesos Gouda y Edam y a una fábrica de zuecos. En Marken, casas de pescadores, puerto e iglesia protestante.",
      },
      {
        title: "Información de la excursión",
        text: "El orden y las visitas pueden variar. Marken puede sustituirse por seguridad si hay mal tiempo. Según el documento, se permite dejar el equipaje en el autobús privado durante las visitas.",
      },
    ],
  },
  {
    number: 10,
    date: "2027-03-28",
    title: "La memoria de Ámsterdam",
    location: "Ámsterdam",
    city: "amsterdam",
    hotel: "barbizon",
    summary: "Barrio Judío, historia de Ana Frank y tarde libre.",
    activities: [
      {
        title: "Barrio Judío y la historia de Ana Frank",
        time: "10:30",
        duration: "2 horas",
        meeting: "Nieuwe Amstelstraat 1, entrada del Museo Judío",
        text: "Desayuno. Paseo histórico por el antiguo barrio judío, Sinagoga Portuguesa, Hollandsche Schouwburg y antigua sede del Consejo Judío, hasta la Casa de Ana Frank. Historias de la ocupación, la resistencia, la huelga de febrero de 1941 y el invierno de 1944–1945. El recorrido no especifica entrada al interior de la Casa de Ana Frank. Tarde libre y alojamiento.",
      },
    ],
  },
  {
    number: 11,
    date: "2027-03-29",
    title: "De los canales a la Grand Place",
    location: "Ámsterdam → Bruselas",
    city: "brussels",
    routes: ["train-ams-bru"],
    hotel: "novotel",
    summary: "Tren a Bruselas y llegada al hotel.",
    activities: [
      {
        title: "De Ámsterdam a Bruselas",
        text: "Desayuno. Taxi por cuenta propia a Amsterdam Centraal. Salida en tren a las 12:10 y llegada a Bruselas a las 14:30. Traslado por cuenta propia al hotel y alojamiento.",
      },
    ],
  },
  {
    number: 12,
    date: "2027-03-30",
    title: "Bruselas a tu ritmo",
    location: "Bruselas",
    city: "brussels",
    hotel: "novotel",
    summary: "Autobús panorámico y Belgian Beer World Experience.",
    activities: [
      {
        title: "Tootbus · Autobús panorámico",
        time: "Desde las 10:00",
        duration: "Pase de 2 días",
        meeting: "Rue du Cardinal Mercier 33, Bruselas · parada Gare Centrale",
        text: "Desayuno. Autobús descapotable con posibilidad de subir y bajar. Ruta Roja: Estación Central; Grand-Place y Manneken Pis (rue du Lombard 68); Poelaert, Louise y Palacio de Justicia (rue des 4 Bras); Luxemburgo (Place du Luxembourg 2); Cincuentenario (rue des Nerviens 131); Place Royale (rue de la Régence 2). Ruta Azul: Estación Central; Rogier (avenue du Boulevard 21); Atomium y Mini Europe (boulevard du Centenaire); De Brouckère (rue de l’Évêque 7). Entre los lugares descritos también están Mont des Arts, Coudenberg, Museos Reales, catedral de San Miguel y Santa Gúdula, Centro Belga del Cómic y Jardín Botánico.",
      },
      {
        title: "Belgian Beer World Experience",
        time: "10:00–18:00, según documento",
        meeting: "Boulevard Anspach 80, 1000 Bruselas · Brasserie de la Bourse",
        text: "Acceso incluido en la actividad descrita: patrimonio y elaboración de cerveza belga, con cata en el Beer Lab. El documento la identifica como parada 9; consultar el servicio vigente antes de viajar.",
      },
      {
        title: "Información del servicio",
        text: "Audioguía disponible en español, entre 11 idiomas. Auriculares incluidos; se pueden llevar los propios. Los paseos Tootwalk de la aplicación permiten explorar Manneken Pis, Grand Place, murales de cómic, patrimonio Art Nouveau y Barrio Europeo. El pase de 2 días permite repartir la visita, teniendo en cuenta la excursión a Flandes del día siguiente.",
      },
    ],
  },
  {
    number: 13,
    date: "2027-03-31",
    title: "Un día en Flandes",
    location: "Bruselas → Gante → Brujas → Bruselas",
    city: "brussels",
    routes: ["flanders"],
    hotel: "novotel",
    summary: "Ciudades medievales, canales y patrimonio flamenco.",
    activities: [
      {
        title: "Excursión a Gante y Brujas",
        time: "09:00",
        duration: "10 h 30 min",
        meeting: "Boulevard de Berlaimont 16, Bruselas, Bélgica",
        text: "Desayuno. En Gante: catedral de San Bavón, conocida por el Cordero Místico, campanario, Iglesia de San Nicolás y Castillo de los Condes. En Brujas: Lago del Amor e Iglesia de Nuestra Señora, con la Madonna y el Niño de Miguel Ángel. Paseo opcional en barco por los canales. Regreso a Bruselas.",
      },
    ],
  },
  {
    number: 14,
    date: "2027-04-01",
    title: "Bonjour, París",
    location: "Bruselas → París",
    city: "paris",
    routes: ["train-bru-par"],
    hotel: "rochester",
    summary: "Tren desde Bruxelles-Midi, hotel y Catacumbas a las 15:30.",
    activities: [
      {
        title: "De Bruselas a París",
        text: "Desayuno. Traslado por cuenta propia a Bruxelles-Midi. Tren a las 11:13 y llegada a París a las 12:35. Traslado al hotel por cuenta propia y alojamiento.",
      },
      {
        title: "Catacumbas de París",
        time: "15:30",
        text: "Visita incluida, después de la llegada a París a las 12:35 y del paso por el hotel para hacer check-in. Día y horario confirmados por el viajero. Duración y punto de encuentro pendientes de confirmar.",
      },
    ],
  },
  {
    number: 15,
    date: "2027-04-02",
    title: "París desde las alturas",
    location: "París",
    city: "paris",
    hotel: "rochester",
    summary: "Torre Eiffel y tarde libre para disfrutar París.",
    activities: [
      {
        title: "Torre Eiffel",
        time: "10:15",
        duration: "3 horas",
        meeting: "Place Sydney, París",
        text: "Desayuno. Visita descrita a la segunda planta de la Torre Eiffel, con acceso también al primer piso y su plataforma de cristal. Vistas de Montmartre, Sacré-Cœur, Campo de Marte y Trocadero. Tarde libre para actividades personales y alojamiento.",
      },
    ],
  },
  {
    number: 16,
    date: "2027-04-03",
    title: "Hasta el próximo viaje",
    location: "París → Ciudad de México",
    city: "paris",
    routes: ["af178"],
    summary: "Traslado a Charles de Gaulle y regreso a casa.",
    activities: [
      {
        title: "Regreso a México",
        text: "Desayuno. Traslado hotel–aeropuerto Charles de Gaulle incluido. Vuelo Air France AF178 a las 13:10, hora de París; llegada a México a las 16:55, hora de CDMX. Fin del viaje.",
      },
    ],
  },
];

export function dateLabel(date) {
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(date.slice(0, 10) + "T12:00:00Z"));
}

export function durationLabel(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return (
    [hours ? hours + " h" : "", rest ? rest + " min" : ""]
      .filter(Boolean)
      .join(" ") || "0 min"
  );
}

export function flightMinutes(flight) {
  return (Date.parse(flight.arrival) - Date.parse(flight.departure)) / 60000;
}

export function hotelNights(hotel) {
  return (
    (Date.parse(hotel.checkOut + "T12:00:00Z") -
      Date.parse(hotel.checkIn + "T12:00:00Z")) /
    86400000
  );
}
