import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  days,
  hotels,
  cities,
  flights,
  trains,
  excursions,
  flightMinutes,
  hotelNights,
  dateLabel,
} from "../public/viajes/europa-2027/data.js";

test("sixteen consecutive days and fourteen hotel nights cover the trip", () => {
  assert.equal(days.length, 16);
  assert.equal(cities.length, 6);
  assert.equal(hotels.length, 6);
  assert.equal(
    hotels.reduce((sum, hotel) => sum + hotelNights(hotel), 0),
    14,
  );
  days.forEach((day, index) => {
    assert.equal(day.number, index + 1);
    assert.equal(
      day.date,
      new Date(Date.UTC(2027, 2, 19 + index)).toISOString().slice(0, 10),
    );
    assert(day.activities.length);
    (day.routes || []).forEach((id) =>
      assert(
        [...flights, ...trains, ...excursions].some(
          (route) => route.id === id && route.day === day.number,
        ),
      ),
    );
    if (day.hotel) {
      const hotel = hotels.find((item) => item.id === day.hotel);
      assert(hotel);
      assert.equal(hotel.city, day.city);
      assert(day.date >= hotel.checkIn && day.date < hotel.checkOut);
    }
  });
  hotels.forEach((hotel, index) => {
    assert.equal(hotel.city, cities[index].id);
    if (index) assert.equal(hotels[index - 1].checkOut, hotel.checkIn);
  });
});

test("booked flights preserve exact airports and local times across the overnight flight and DST", () => {
  assert.deepEqual(
    flights.map((flight) => [
      flight.number,
      flight.from,
      flight.to,
      flight.departure,
      flight.arrival,
    ]),
    [
      [
        "AF179",
        "MEX",
        "CDG",
        "2027-03-19T19:55:00-06:00",
        "2027-03-20T13:25:00+01:00",
      ],
      [
        "AF1294",
        "CDG",
        "BUD",
        "2027-03-20T14:55:00+01:00",
        "2027-03-20T17:10:00+01:00",
      ],
      [
        "KL1356",
        "PRG",
        "AMS",
        "2027-03-26T14:30:00+01:00",
        "2027-03-26T16:00:00+01:00",
      ],
      [
        "AF178",
        "CDG",
        "MEX",
        "2027-04-03T13:10:00+02:00",
        "2027-04-03T16:55:00-06:00",
      ],
    ],
  );
  assert(flights.every((flight) => flight.booked));
  assert.deepEqual(flights.map(flightMinutes), [630, 135, 90, 705]);
  assert.equal(
    (Date.parse(flights[1].departure) - Date.parse(flights[0].arrival)) / 60000,
    90,
  );
  const label = dateLabel("2027-03-19");
  for (const tz of ["America/Mexico_City", "Asia/Tokyo", "Pacific/Honolulu"]) {
    process.env.TZ = tz;
    assert.equal(dateLabel("2027-03-19"), label);
  }
});

test("four trains and both excursions match the source schedule", () => {
  assert.deepEqual(
    trains.map((train) => [
      train.from,
      train.to,
      train.departureTime,
      train.arrivalTime,
    ]),
    [
      ["budapest", "vienna", "10:30", "13:20"],
      ["vienna", "prague", "13:10", "17:16"],
      ["amsterdam", "brussels", "12:10", "14:30"],
      ["brussels", "paris", "11:13", "12:35"],
    ],
  );
  assert(trains.every((train) => !train.booked));
  assert.deepEqual(
    excursions.map((route) => route.places.map((place) => place.name)),
    [
      ["Ámsterdam", "Zaanse Schans", "Edam", "Volendam", "Marken", "Ámsterdam"],
      ["Bruselas", "Gante", "Brujas", "Bruselas"],
    ],
  );
});

test("version 4 replaces Vienna and Prague hotels and specifies double rooms", () => {
  const vienna = hotels.find((hotel) => hotel.city === "vienna");
  const prague = hotels.find((hotel) => hotel.city === "prague");
  assert.equal(vienna.name, "Hotel Royal");
  assert.match(vienna.address, /Singerstraße 3/);
  assert.equal(prague.name, "K+K Hotel Central");
  assert.match(prague.address, /Hybernská 10/);
  assert.deepEqual(
    hotels.filter((hotel) => hotel.similar).map((hotel) => hotel.city),
    ["brussels"],
  );
  assert(hotels.every((hotel) => !hotel.provisional && !hotel.booked));
  assert(hotels.every((hotel) => hotel.rooms === "2 habitaciones dobles"));
});

test("version 4 adds tour appointments, clarifies the station transfer and schedules Catacombs on arrival day", () => {
  const budapest = days.find((day) => day.number === 3).activities[0];
  assert.equal(budapest.time, "10:00");
  assert.equal(budapest.duration, "4 horas");
  assert.match(budapest.meeting, /Cityrama.*Báthory utca 19.*1054/);
  const vienna = days
    .find((day) => day.number === 5)
    .activities.find(
      (activity) => activity.title === "Visita guiada por Viena",
    );
  assert.equal(vienna.time, "14:30");
  assert.equal(vienna.meeting, "Albertinaplatz");
  assert.doesNotMatch(vienna.text, /Hora de inicio no indicada/);
  const prague = days.find((day) => day.number === 7).activities[0];
  assert.equal(prague.time, "09:30");
  assert.equal(prague.meeting, "Na Florenci 1413/33, Praga 1");
  assert.match(
    days.find((day) => day.number === 6).activities[0].text,
    /traslado por cuenta propia a Wien Hauptbahnhof/,
  );
  assert.match(
    trains.find((train) => train.from === "vienna").note,
    /Traslados a la estación en Viena y al hotel en Praga por cuenta propia/,
  );
  const arrivalDay = days.find((day) => day.date === "2027-04-01");
  const catacombs = arrivalDay.activities.find(
    (activity) => activity.title === "Catacumbas de París",
  );
  assert.equal(catacombs.time, "15:30");
  assert.equal(catacombs.duration, undefined);
  assert.equal(catacombs.meeting, undefined);
  assert.match(catacombs.text, /Duración y punto de encuentro pendientes/);
  assert.deepEqual(
    days
      .filter((day) =>
        day.activities.some(
          (activity) => activity.title === "Catacumbas de París",
        ),
      )
      .map((day) => day.date),
    ["2027-04-01"],
  );
});

test("trip has noindex metadata and HTTP policy without a homepage catalog entry", () => {
  const html = readFileSync(
    new URL("../public/viajes/europa-2027/index.html", import.meta.url),
    "utf8",
  );
  const hosting = JSON.parse(
    readFileSync(new URL("../firebase.json", import.meta.url)),
  ).hosting;
  assert.match(html, /name="robots" content="noindex, nofollow, noarchive"/);
  assert(
    hosting.headers.some(
      (rule) =>
        rule.source === "/viajes/europa-2027{,/**}" &&
        rule.headers.some(
          (header) =>
            header.key === "X-Robots-Tag" &&
            header.value === "noindex, nofollow, noarchive",
        ),
    ),
  );
  assert.doesNotMatch(
    readFileSync(new URL("../src/content.ts", import.meta.url), "utf8"),
    /viajes\/europa-2027/,
  );
});
