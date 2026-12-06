/* global document, window, localStorage, ResizeObserver */
import {
  cities,
  airports,
  hotels,
  flights,
  trains,
  excursions,
  days,
  dateLabel,
  durationLabel,
  flightMinutes,
  hotelNights,
} from "./data.js";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const cityById = Object.fromEntries(cities.map((city) => [city.id, city]));
const hotelById = Object.fromEntries(hotels.map((hotel) => [hotel.id, hotel]));
const routes = [...flights, ...trains, ...excursions];
const routeById = Object.fromEntries(routes.map((route) => [route.id, route]));
const escape = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const iconPaths = {
  flight: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="m22 2-11 11"/>',
  train:
    '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 10h14M9 3v7M15 3v7m-7 8-2 3m10-3 2 3M8 14h1m6 0h1"/>',
  hotel:
    '<path d="M3 18v-7h18v7M3 15h18M3 20v-2m18 2v-2M5 11V6h14v5M8 11V8h3v3m2 0V8h3v3"/>',
  excursion: '<path d="M3 17h18M5 17V7h14v10M8 7V4h8v3M7 20h1m8 0h1M8 11h8"/>',
};
const icon = (name) =>
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  iconPaths[name] +
  "</svg>";
const hotelRooms = (hotel) =>
  '<p class="transfer-note">' + escape(hotel.rooms) + "</p>";
const mapLink = (hotel) =>
  "https://www.openstreetmap.org/?mlat=" +
  hotel.coords[0] +
  "&mlon=" +
  hotel.coords[1] +
  "#map=18/" +
  hotel.coords.join("/");
const flightTime = (timestamp) => timestamp.slice(11, 16);
let map;
let groups;
const routeLines = new Map();
const hotelMarkers = new Map();
const cityMarkers = new Map();
let selectedRoute;
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function transferMarkup(route, popup = false) {
  const flight = route.mode === "flight";
  const from = flight ? airports[route.from] : cityById[route.from];
  const to = flight ? airports[route.to] : cityById[route.to];
  const departure = flight ? flightTime(route.departure) : route.departureTime;
  const arrival = flight ? flightTime(route.arrival) : route.arrivalTime;
  const date = flight ? route.departure : route.date;
  const minutes = flight
    ? flightMinutes(route)
    : Number(arrival.slice(0, 2)) * 60 +
      Number(arrival.slice(3)) -
      (Number(departure.slice(0, 2)) * 60 + Number(departure.slice(3)));
  return (
    '<article class="transfer ' +
    route.mode +
    '">' +
    '<div class="transfer-top"><span class="transfer-mode">' +
    icon(route.mode) +
    (flight
      ? escape(route.airline + " · " + route.number)
      : "Tren · Standard") +
    '</span><span class="badge' +
    (flight ? "" : " planned") +
    '">' +
    (flight ? "Reservado" : "Previsto") +
    "</span></div>" +
    '<div class="flight-cities"><span>' +
    escape(flight ? route.from : from.name) +
    (flight ? "<small>" + escape(from.city) + "</small>" : "") +
    '</span><span class="route-arrow" aria-hidden="true">→</span><span class="destination">' +
    escape(flight ? route.to : to.name) +
    (flight ? "<small>" + escape(to.city) + "</small>" : "") +
    "</span></div>" +
    '<div class="time-row"><div>' +
    departure +
    "<small>" +
    dateLabel(date) +
    " · " +
    escape(flight ? from.city : from.name) +
    "</small></div><div>" +
    arrival +
    "<small>" +
    dateLabel(flight ? route.arrival : date) +
    " · " +
    escape(flight ? to.city : to.name) +
    "</small></div></div>" +
    '<p class="transfer-note">' +
    durationLabel(minutes) +
    " · Horas locales</p>" +
    '<p class="transfer-note">' +
    escape(route.note) +
    "</p>" +
    (popup
      ? ""
      : '<button type="button" class="route-action" data-route="' +
        route.id +
        '">Ver trayecto en el mapa ↗</button>') +
    "</article>"
  );
}

function renderContent() {
  let lastCity;
  $("#days").innerHTML =
    '<p class="panel-intro">Tu viaje, día a día. Selecciona una etapa para explorar el mapa.</p>' +
    days
      .map((day) => {
        let cityHeading = "";
        if (day.city && day.city !== lastCity) {
          const city = cityById[day.city];
          cityHeading =
            '<button type="button" class="city-heading" data-city="' +
            city.id +
            '" aria-label="Ver ' +
            city.name +
            ' en el mapa"><span class="number">' +
            city.number +
            "</span><strong>" +
            city.name +
            "</strong><small>" +
            city.country +
            " ↗</small></button>";
          lastCity = day.city;
        }
        const hotel = hotelById[day.hotel];
        return (
          cityHeading +
          '<details class="day" id="day-' +
          day.number +
          '" data-day="' +
          day.number +
          '"><summary><span class="day-date"><strong>' +
          Number(day.date.slice(8)) +
          "</strong>" +
          (day.date.slice(5, 7) === "03" ? "MAR" : "ABR") +
          '</span><span class="day-heading"><span class="day-number">DÍA ' +
          String(day.number).padStart(2, "0") +
          "</span><h2>" +
          escape(day.title) +
          "</h2><p>" +
          escape(day.location) +
          '</p></span></summary><div class="day-content">' +
          day.activities
            .map(
              (activity) =>
                '<article class="activity"><h3>' +
                escape(activity.title) +
                "</h3>" +
                (activity.time || activity.duration || activity.booked
                  ? '<div class="activity-meta">' +
                    escape(
                      [activity.time, activity.duration]
                        .filter(Boolean)
                        .join(" · "),
                    ) +
                    (activity.booked
                      ? ' <span class="badge">Reservada</span>'
                      : "") +
                    "</div>"
                  : "") +
                (activity.meeting
                  ? '<span class="meeting">Punto de encuentro: ' +
                    escape(activity.meeting) +
                    "</span>"
                  : "") +
                "<p>" +
                escape(activity.text) +
                "</p></article>",
            )
            .join("") +
          (day.routes || [])
            .map((id) =>
              routeById[id].mode === "excursion"
                ? '<button type="button" class="excursion-action" data-route="' +
                  id +
                  '">' +
                  icon("excursion") +
                  " Ver recorrido de la excursión ↗</button>"
                : transferMarkup(routeById[id]),
            )
            .join("") +
          (hotel
            ? '<button type="button" class="hotel-link" data-hotel="' +
              hotel.id +
              '">' +
              icon("hotel") +
              "<span>Hotel previsto · " +
              escape(hotel.name) +
              "</span>↗</button>"
            : "") +
          "</div></details>"
        );
      })
      .join("");
  $("#hotels").innerHTML =
    '<p class="panel-intro">14 noches en seis ciudades. Hoteles previstos según el documento; su reserva no está confirmada aquí.</p>' +
    hotels
      .map(
        (hotel) =>
          '<article class="hotel-card" id="hotel-' +
          hotel.id +
          '"><span class="hotel-city">' +
          cityById[hotel.city].name +
          "</span><h2>" +
          escape(hotel.name) +
          '</h2><span class="badge planned">Previsto' +
          (hotel.similar ? " · o similar" : "") +
          "</span><address>" +
          escape(hotel.address) +
          '</address><div class="stay-dates"><strong>' +
          dateLabel(hotel.checkIn) +
          " → " +
          dateLabel(hotel.checkOut) +
          "</strong><span>" +
          hotelNights(hotel) +
          " noches</span></div>" +
          hotelRooms(hotel) +
          '<div class="hotel-actions"><button type="button" class="hotel-action" data-hotel="' +
          hotel.id +
          '">Ver en el mapa ↗</button><a href="' +
          mapLink(hotel) +
          '" target="_blank" rel="noopener noreferrer">Abrir ubicación ↗</a></div></article>',
      )
      .join("");
  $("#transfers").innerHTML =
    '<p class="panel-intro">Cuatro vuelos reservados y cuatro trayectos en tren previstos. Todas las salidas y llegadas usan la hora local de cada ciudad.</p>' +
    [...flights, ...trains]
      .sort((a, b) => a.day - b.day)
      .map(
        (route) =>
          '<p class="hotel-city">Día ' +
          route.day +
          " · " +
          dateLabel(route.departure || route.date) +
          "</p>" +
          transferMarkup(route),
      )
      .join("");
}

function showPanel(name) {
  const changed = $("#" + name).hidden;
  ["days", "hotels", "transfers"].forEach((id) => {
    $("#" + id).hidden = id !== name;
  });
  $$("[data-panel]").forEach((button) =>
    button.setAttribute("aria-pressed", String(button.dataset.panel === name)),
  );
  if (changed) $("#itinerary").scrollTop = 0;
}

function setMobileOpen(open) {
  document.body.classList.toggle("itinerary-open", open);
  const button = $("#mobile-toggle");
  button.setAttribute("aria-expanded", String(open));
  button.innerHTML = open
    ? 'Volver al mapa <span aria-hidden="true">↓</span>'
    : 'Explorar itinerario <span aria-hidden="true">↑</span>';
}

function setTheme(theme) {
  if (!["light", "dark", "sepia"].includes(theme)) theme = "light";
  document.documentElement.dataset.theme = theme;
  $$("button[data-theme]").forEach((button) =>
    button.setAttribute("aria-pressed", String(button.dataset.theme === theme)),
  );
  try {
    localStorage.setItem("europa-2027-theme", theme);
  } catch {
    /* Theme still works without storage. */
  }
  $('meta[name="theme-color"]').content = {
    light: "#f5f2eb",
    dark: "#17231f",
    sepia: "#eae0ca",
  }[theme];
}

function setLayer(mode, visible) {
  const button = $('[data-layer="' + mode + '"]');
  button.setAttribute("aria-pressed", String(visible));
  if (map && groups) {
    if (visible) groups[mode].addTo(map);
    else map.removeLayer(groups[mode]);
  }
}

function setMapTitle(title) {
  $("#map-title").textContent = title;
  $$(".view-controls button").forEach((button) =>
    button.setAttribute("aria-pressed", "false"),
  );
}

function frame(points, maxZoom = 12) {
  if (!map) return;
  const mobile = window.matchMedia("(max-width: 760px)").matches;
  map.fitBounds(points, {
    paddingTopLeft: [mobile ? 35 : 55, mobile ? 155 : 175],
    paddingBottomRight: [mobile ? 35 : 70, mobile ? 110 : 115],
    maxZoom,
    animate: !reducedMotion,
  });
}

function resetHighlight() {
  selectedRoute = undefined;
  routeLines.forEach((line, id) =>
    line.setStyle({
      weight: routeById[id].mode === "flight" ? 2.5 : 3,
      opacity: 0.8,
    }),
  );
  $$(".day.selected").forEach((day) => day.classList.remove("selected"));
}

function selectRoute(id, closeMobile = true) {
  const route = routeById[id];
  if (!route) return;
  resetHighlight();
  selectedRoute = id;
  setLayer(route.mode, true);
  routeLines.forEach((line, key) =>
    line.setStyle({
      opacity: key === id ? 1 : 0.22,
      weight: key === id ? 4 : 2,
    }),
  );
  const line = routeLines.get(id);
  if (line) {
    line.bringToFront();
    frame(line.getLatLngs(), route.mode === "excursion" ? 10 : 8);
    line.openPopup();
  }
  const day = $("#day-" + route.day);
  day?.classList.add("selected");
  setMapTitle(
    route.mode === "excursion"
      ? route.name
      : route.mode === "flight"
        ? route.number + " · " + route.from + " → " + route.to
        : cityById[route.from].name + " → " + cityById[route.to].name,
  );
  if (closeMobile) setMobileOpen(false);
}

function selectCity(id, closeMobile = true) {
  const city = cityById[id];
  if (!city) return;
  resetHighlight();
  frame(
    [
      city.coords,
      hotelById[hotels.find((hotel) => hotel.city === id).id].coords,
    ],
    12,
  );
  cityMarkers.get(id)?.openPopup();
  setMapTitle(city.name + " · " + city.dates);
  if (closeMobile) setMobileOpen(false);
}

function selectHotel(id) {
  const hotel = hotelById[id];
  if (!hotel) return;
  resetHighlight();
  setLayer("hotel", true);
  frame([hotel.coords], 15);
  hotelMarkers.get(id)?.openPopup();
  setMapTitle("Hotel · " + cityById[hotel.city].name);
  setMobileOpen(false);
}

function overview(world) {
  resetHighlight();
  map?.closePopup();
  frame(
    world
      ? [
          ...cities.map((city) => city.coords),
          ...Object.values(airports).map((airport) => airport.coords),
        ]
      : [
          ...cities.map((city) => city.coords),
          ...excursions.flatMap((route) =>
            route.places.map((place) => place.coords),
          ),
        ],
    world ? 4 : 6,
  );
  $("#map-title").textContent = world
    ? "De México al corazón de Europa"
    : "Europa, de un vistazo";
  $("#europe-view").setAttribute("aria-pressed", String(!world));
  $("#world-view").setAttribute("aria-pressed", String(world));
  setMobileOpen(false);
}

// Great-circle interpolation avoids drawing the Atlantic crossing as a straight
// line on a Mercator map. A small offset separates the two opposite flights.
function flightCurve(a, b, offset = 0) {
  const rad = Math.PI / 180;
  const vector = ([lat, lng]) => [
    Math.cos(lat * rad) * Math.cos(lng * rad),
    Math.cos(lat * rad) * Math.sin(lng * rad),
    Math.sin(lat * rad),
  ];
  const av = vector(a),
    bv = vector(b);
  const omega = Math.acos(
    Math.max(
      -1,
      Math.min(
        1,
        av.reduce((sum, x, i) => sum + x * bv[i], 0),
      ),
    ),
  );
  return Array.from({ length: 65 }, (_, i) => {
    const t = i / 64;
    const k =
      omega < 1e-8 ? 1 - t : Math.sin((1 - t) * omega) / Math.sin(omega);
    const l = omega < 1e-8 ? t : Math.sin(t * omega) / Math.sin(omega);
    const v = av.map((x, j) => k * x + l * bv[j]);
    return [
      Math.atan2(v[2], Math.hypot(v[0], v[1])) / rad +
        Math.sin(t * Math.PI) * offset,
      Math.atan2(v[1], v[0]) / rad,
    ];
  });
}

function initMap() {
  const L = window.L;
  if (!L) throw new Error("Leaflet unavailable");
  map = L.map("map", {
    zoomControl: false,
    scrollWheelZoom: true,
    worldCopyJump: false,
    minZoom: 2,
    maxZoom: 18,
    fadeAnimation: !reducedMotion,
    zoomAnimation: !reducedMotion,
  });
  L.control
    .zoom({
      position: "bottomright",
      zoomInTitle: "Acercar",
      zoomOutTitle: "Alejar",
    })
    .addTo(map);
  let failedTiles = 0;
  const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  }).addTo(map);
  tiles.on("tileerror", () => {
    if (++failedTiles >= 4) $("#map-error").hidden = false;
  });
  tiles.on("tileload", () => {
    failedTiles = 0;
    $("#map-error").hidden = true;
  });
  groups = Object.fromEntries(
    ["flight", "train", "excursion", "hotel"].map((name) => [
      name,
      L.layerGroup().addTo(map),
    ]),
  );
  const colors = { flight: "#377da1", train: "#ad5a3f", excursion: "#9c7a27" };
  routes.forEach((route) => {
    const points =
      route.mode === "flight"
        ? flightCurve(
            airports[route.from].coords,
            airports[route.to].coords,
            route.id === "af179" ? 0.6 : route.id === "af178" ? -0.6 : 0.18,
          )
        : route.mode === "train"
          ? [cityById[route.from].coords, cityById[route.to].coords]
          : route.places.map((place) => place.coords);
    const line = L.polyline(points, {
      color: colors[route.mode],
      weight: route.mode === "flight" ? 2.5 : 3,
      opacity: 0.8,
      dashArray:
        route.mode === "train"
          ? "7 5"
          : route.mode === "excursion"
            ? "2 6"
            : undefined,
      lineCap: "round",
    }).addTo(groups[route.mode]);
    line.bindPopup(
      route.mode === "excursion"
        ? '<span class="hotel-city">Excursión · Día ' +
            route.day +
            "</span><h2>" +
            escape(route.name) +
            "</h2><p>" +
            route.places.map((place) => place.name).join(" → ") +
            '</p><p class="transfer-note">Recorrido orientativo. Consulta el itinerario para los horarios y el punto de encuentro.</p>'
        : transferMarkup(route, true),
      { maxWidth: 300, autoPanPaddingTopLeft: [20, 160] },
    );
    line.on("click", () => {
      selectedRoute = route.id;
      routeLines.forEach((other, id) =>
        other.setStyle({
          opacity: id === selectedRoute ? 1 : 0.22,
          weight: id === selectedRoute ? 4 : 2,
        }),
      );
      setMapTitle(
        route.mode === "excursion"
          ? route.name
          : route.mode === "flight"
            ? route.number + " · " + route.from + " → " + route.to
            : cityById[route.from].name + " → " + cityById[route.to].name,
      );
    });
    routeLines.set(route.id, line);
    const mid = Math.floor(points.length / 2);
    // Train/excursion arrows belong to a segment, not a point at a corner.
    const a =
      points.length > 2 && route.mode === "flight"
        ? points[mid - 1]
        : points[0];
    const b =
      points.length > 2 && route.mode === "flight"
        ? points[mid + 1]
        : points[1];
    const position =
      route.mode === "flight"
        ? points[mid]
        : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const p = L.CRS.EPSG3857.project(L.latLng(a)),
      q = L.CRS.EPSG3857.project(L.latLng(b));
    const angle = (Math.atan2(-(q.y - p.y), q.x - p.x) * 180) / Math.PI;
    L.marker(position, {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: "direction-icon",
        iconSize: [16, 16],
        iconAnchor: [8, 8],
        html:
          '<svg viewBox="0 0 16 16" style="transform:rotate(' +
          angle +
          'deg)" aria-hidden="true"><path d="m3 3 10 5-10 5 3-5Z" fill="' +
          colors[route.mode] +
          '" stroke="var(--panel)" stroke-width="1"/></svg>',
      }),
    }).addTo(groups[route.mode]);
    if (route.mode === "excursion")
      route.places.slice(1, -1).forEach((place) =>
        L.marker(place.coords, {
          title: place.name,
          icon: L.divIcon({
            className: "",
            html: '<div class="excursion-dot"></div>',
            iconSize: [10, 10],
            iconAnchor: [5, 5],
          }),
        })
          .bindPopup(
            "<h2>" +
              place.name +
              "</h2><p>" +
              route.name +
              " · Día " +
              route.day +
              "</p>",
          )
          .bindTooltip(place.name)
          .addTo(groups.excursion),
      );
  });
  Object.entries(airports).forEach(([code, airport]) => {
    L.marker(airport.coords, {
      title: code + " · " + airport.name,
      icon: L.divIcon({
        className: "",
        html: '<span class="airport-dot">' + icon("flight") + "</span>",
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      }),
    })
      .bindTooltip(code + " · " + airport.name)
      .bindPopup(
        '<span class="hotel-city">Aeropuerto · ' +
          code +
          "</span><h2>" +
          escape(airport.name) +
          "</h2>",
      )
      .addTo(groups.flight);
  });
  hotels.forEach((hotel) => {
    const marker = L.marker(hotel.coords, {
      title: "Hotel · " + hotel.name,
      zIndexOffset: 200,
      icon: L.divIcon({
        className: "",
        html: '<span class="hotel-dot">' + icon("hotel") + "</span>",
        iconSize: [24, 24],
        iconAnchor: [12, -14],
      }),
    }).addTo(groups.hotel);
    marker
      .bindTooltip(hotel.name)
      .bindPopup(
        '<span class="hotel-city">Hotel previsto' +
          (hotel.similar ? " · o similar" : "") +
          "</span><h2>" +
          escape(hotel.name) +
          "</h2><p>" +
          escape(hotel.address) +
          "</p><p>" +
          dateLabel(hotel.checkIn) +
          " → " +
          dateLabel(hotel.checkOut) +
          " · " +
          hotelNights(hotel) +
          " noches</p>" +
          hotelRooms(hotel) +
          '<a href="' +
          mapLink(hotel) +
          '" target="_blank" rel="noopener noreferrer">Abrir ubicación ↗</a>',
        { autoPanPaddingTopLeft: [20, 155] },
      );
    marker.on("click", () => {
      setMapTitle("Hotel · " + cityById[hotel.city].name);
    });
    hotelMarkers.set(hotel.id, marker);
  });
  cities.forEach((city) => {
    const marker = L.marker(city.coords, {
      title: city.name,
      zIndexOffset: 400,
      icon: L.divIcon({
        className: "",
        html: '<span class="city-dot">' + city.number + "</span>",
        iconSize: [27, 27],
        iconAnchor: [13.5, 13.5],
      }),
    }).addTo(map);
    const left = city.id === "prague" || city.id === "paris";
    marker
      .bindTooltip(city.name, {
        permanent: true,
        direction: left ? "left" : "right",
        offset: [left ? -14 : 14, 0],
        className: "city-label",
      })
      .bindPopup(
        '<span class="hotel-city">' +
          city.country +
          "</span><h2>" +
          city.name +
          "</h2><p>" +
          city.dates +
          '</p><button type="button" class="hotel-action" data-hotel="' +
          hotels.find((hotel) => hotel.city === city.id).id +
          '">Ver hotel previsto ↗</button>',
      );
    cityMarkers.set(city.id, marker);
  });
  // At a continental zoom hotel and city coordinates overlap. City markers
  // take priority there; at city zoom the exact hotel pins take priority.
  map.on("zoomend", () =>
    hotelMarkers.forEach((marker) =>
      marker.setZIndexOffset(map.getZoom() >= 9 ? 600 : 200),
    ),
  );
  overview(false);
  new ResizeObserver(() => {
    map.invalidateSize({ pan: false });
    if ($("#europe-view").getAttribute("aria-pressed") === "true")
      overview(false);
    else if ($("#world-view").getAttribute("aria-pressed") === "true")
      overview(true);
  }).observe($("#map"));
}

renderContent();
$(".skip-link").addEventListener("click", () => {
  if (window.matchMedia("(max-width: 760px)").matches) setMobileOpen(true);
  $("#itinerary").focus({ preventScroll: true });
});
try {
  setTheme(localStorage.getItem("europa-2027-theme") || "light");
} catch {
  setTheme("light");
}
$("#days").addEventListener(
  "toggle",
  (event) => {
    const detail = event.target;
    if (!detail.matches(".day") || !detail.open) return;
    const day = days.find((item) => item.number === Number(detail.dataset.day));
    if (day.routes?.length) selectRoute(day.routes[0], false);
    else if (day.city) selectCity(day.city, false);
    detail.classList.add("selected");
    setMapTitle("Día " + day.number + " · " + day.location);
  },
  true,
);

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.panel) showPanel(button.dataset.panel);
  if (button.dataset.theme) setTheme(button.dataset.theme);
  if (button.dataset.layer)
    setLayer(
      button.dataset.layer,
      button.getAttribute("aria-pressed") !== "true",
    );
  if (button.dataset.route) selectRoute(button.dataset.route);
  if (button.dataset.hotel) selectHotel(button.dataset.hotel);
  if (button.dataset.city) selectCity(button.dataset.city);
});
$("#europe-view").addEventListener("click", () => overview(false));
$("#world-view").addEventListener("click", () => overview(true));
$("#mobile-toggle").addEventListener("click", () =>
  setMobileOpen(!document.body.classList.contains("itinerary-open")),
);
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    document.body.classList.contains("itinerary-open")
  ) {
    setMobileOpen(false);
    $("#mobile-toggle").focus();
  }
});
try {
  initMap();
} catch {
  $("#map-error").hidden = false;
}
