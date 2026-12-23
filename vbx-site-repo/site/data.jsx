// Event data — upcoming + archive.
// Dates in ISO so sorting works. Venue codes kept short for the metadata rail.

// Resolve image path. When bundled as standalone HTML, window.__resources holds
// blob URLs; otherwise we use the on-disk relative path.
function _img(id, path) {
  const R = (typeof window !== 'undefined' && window.__resources) || {};
  return R[id] || path;
}

const UPCOMING = [
  // Add the next shows here (see HOW-TO-UPDATE-THE-WEBSITE.md).
  {
    id: 'evt-vbx-xv-2027',
    slug: 'vbx-xv-anniversary-2027',
    date: '2027-03-06',
    dateLabel: '06.03.27',
    day: 'SAT',
    city: 'Amsterdam',
    venue: 'SECRET WAREHOUSE',
    region: 'Local',
    title: 'VBX XV Anniversary (24h)',
    headliners: ['Paquita Gordon', 'Frank Haag', 'Francesco Del Garda', 'E.LINA', 'Dyed Soundorom', 'DJ Spence b2b PLO Man', 'Christian AB', 'Alexia Glensy'],
    support: ['More TBA'],
    doors: '21:00',
    close: '23:00',
    status: 'ON SALE',
    buyUrl: 'https://shop.weeztix.com/4830a0bf-a5df-4aef-8f5d-cfa3161a5091/events?shop_code=7mag5qtq',
    provider: 'Weeztix',
    blurb: 'Fifteen years of VBX. 24 hours in a secret warehouse, Saturday 21:00 to Sunday 23:00.',
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZjAzOTM1YWM4MDQ4Y2RkYjMyZmZhNWZhM2Q3M2ZhYWUzOTA1YzEyMC5qcGc=', label: 'VBX XV Anniversary — Amsterdam' },
  },
];

const ARCHIVE = [
  // DECEMBER 2026
  { date: '2026-12-11', dateLabel: '11.12.26', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX x Automatic', pick: true,
    blurb: 'VBX and Automatic team up at Shelter, with Sonja Moonear at the helm.',
    lineup: ['Sonja Moonear', 'Automatic Writing', 'Cap', 'E.LINA', 'Morgan', 'Noach', 'Voss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNmMzMjRkZTczZTU2Y2ZhODc2NjBhYmVjMTZmZmIzODYwMTYwMGFmZS5wbmc=', label: 'VBX x Automatic — Shelter' } },

  // NOVEMBER 2026
  { date: '2026-11-06', dateLabel: '06.11.26', day: 'FRI', venue: 'TILLATEC', city: 'Amsterdam', title: 'The Grand Finale: TILLATEC Closing Weekender', pick: true,
    blurb: 'One last marathon weekender before TILLATEC closed its doors for good.',
    lineup: ['Abstract Division', 'Alada', 'AMORAL', 'Amotik', 'Bastienne', 'Benny2', 'BIANKA', 'Boris', 'Candy Coup', 'CARISTA', 'Carl H', 'Carlos Valdes', 'Claudio PRC', 'Client', 'Cybersex', 'D.Dan', 'DIORA', 'Djooke', 'Eric (UA)', 'EVE', 'EVER', 'Frank Haag', 'Franziska Berns', 'GAZTAMBIDE', 'GHSTLN', 'Gian Battista', 'Hannecart', 'Ignez', 'Jackie Ong', 'Jaspol', 'JUAAN', 'Kameliia', 'LEELA X', 'Liam Reddan', 'lis', 'Loradeniz', 'Luna Ludmila', 'LYLO', 'Makam', 'MALLAURY', 'MAO', 'Maria Cue', 'Marie Malarie', 'Mario Picosso', 'Mars (FR)', 'Melis Köke', 'Moody Mehran', 'Moonchild', 'Mystral', 'Nacho', 'Prance', 'Radio Slave', 'Reiss', 'RIATURNUP', 'RICO RICA', 'Rosati', 'Saint Nia', 'SAMA', 'Selene', 'Slimfit', 'Sophie Phare', 'Spikey Lee', 'Stella K', 'STERAC', 'Swift Inc.', 'Technoslave_69', 'TEKNA', 'Terrakin', 'Thoms Traxx', 'Unai Trotti', 'UNAI', 'Valody', 'Venus X', 'Vinz Sosa', 'VSC', 'Vuur', 'Yakruna', 'YoungWoman', 'ZONDAX'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYjU4MTRiNDI0YmQwZjU0ZTQwOTNlNjg3Njc0NjkzMDJmZTMxNzQzYy5qcGc=', label: 'The Grand Finale: TILLATEC Closing Weekender — Tillatec' } },

  // OCTOBER 2026 — ADE week
  { date: '2026-10-26', dateLabel: '26.10.26', day: 'MON', venue: 'TILLATEC', city: 'Amsterdam', title: 'VBX x fabric x Loud-Contact', soldOut: true,
    blurb: 'ADE Monday, presented by TILLATEC. VBX x fabric x Loud-Contact from morning to midnight.',
    lineup: ['Alexia Glensy', 'Binh', 'BOBBY.', 'Christian AB', 'Dr Banana', 'Dresden', 'Frank Haag', 'Gabrielle Kwarteng', 'H-Foundation', 'Harry McCanna', 'ISAbella', 'Konduku', 'Lumiere', 'Magda', 'MATISA', 'Morgan', 'O.BEE', 'Reiss', 'Roza Terenzi', 'Tomas Station'],
    image: { src: 'site/assets/flyers/tillatec-fabric-loudcontact-2026.jpg', label: 'VBX x fabric x Loud-Contact — Tillatec, Amsterdam' } },
  { date: '2026-10-25', dateLabel: '25.10.26', day: 'SUN', venue: 'SHELTER', city: 'Amsterdam', title: 'Apollonia Curates VBX', soldOut: true,
    blurb: 'ADE Sunday night. Apollonia curates VBX at Shelter.',
    lineup: ['Apollonia', 'Yamour', 'Reiss', 'Reflex Blue', 'Noach', 'Mayell', 'MATISA', 'Jorg Kuning'],
    image: { src: 'site/assets/flyers/apollonia-ade-2026.jpg', label: 'Apollonia Curates VBX — Shelter, Amsterdam' } },
  { date: '2026-10-25', dateLabel: '25.10.26', day: 'SUN', venue: 'SECRET WAREHOUSE', city: 'Amsterdam', title: 'Jane Fitz Curates VBX',
    blurb: 'ADE Sunday daytime. Jane Fitz curates VBX at a secret warehouse.',
    lineup: ['Jane Fitz', 'Richard Fearless', 'Oriana', 'Michelle', 'Bitzer Maloney', 'Alexia Glensy'],
    image: { src: 'site/assets/flyers/jane-fitz-ade-2026.jpg', label: 'Jane Fitz Curates VBX — Amsterdam' } },
  { date: '2026-10-24', dateLabel: '24.10.26', day: 'SAT', venue: 'SECRET WAREHOUSE', city: 'Amsterdam', title: 'Can You Jigit? — VBX x Jigit x ReSolute', soldOut: true,
    blurb: 'ADE Saturday night. Music and art in a secret warehouse.',
    lineup: ['Adi', 'BOBBY.', 'e/tape', 'Garrett David', 'Jonny Rock', 'Max Sprauer', 'Mayell', 'Morgan', 'O.BEE', 'Remi Mazet', 'Rouge Mécanique', 'Samuel Rohrer', 'Shvili', 'Sibil', 'Stella Zekri', 'Tomas Station'],
    image: { src: 'site/assets/flyers/canyoujigit-2026.jpg', label: 'Can You Jigit? — Secret Warehouse, Amsterdam' } },
  { date: '2026-10-24', dateLabel: '24.10.26', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX — BRET', soldOut: true,
    blurb: 'ADE Saturday daytime at BRET.',
    lineup: ['Ion Ludwig', 'Grant Dell', 'H-Foundation', 'Desyn', 'Hannecart', 'Mayell', 'Cap'],
    image: { src: 'site/assets/flyers/bret-ade-2026.new.jpg', label: 'VBX — BRET, Amsterdam' } },
  { date: '2026-10-23', dateLabel: '23.10.26', day: 'FRI', venue: 'LOFI', city: 'Amsterdam', title: 'VBX — Lofi', soldOut: true,
    blurb: 'ADE Friday at Lofi. An all-night VBX session running through to morning.',
    lineup: ['Paquita Gordon', 'Marco Shuttle', 'Dresden', 'Francesco Del Garda', 'Christian AB', 'E.LINA', 'Frank Haag'],
    image: { src: 'site/assets/flyers/lofi-ade-2026.jpg', label: 'VBX — Lofi, Amsterdam' } },
  { date: '2026-10-22', dateLabel: '22.10.26', day: 'THU', venue: 'SKATECAFE', city: 'Amsterdam', title: 'Shanti Celeste Curates VBX', soldOut: true,
    blurb: 'ADE opening night. Shanti Celeste curates VBX at Skatecafe.',
    lineup: ['Shanti Celeste', 'Mor Elian', 'Pancratio', 'Doudou MD', 'Jennifer Loveless', 'A For Alpha', 'Hylke'],
    image: { src: 'site/assets/flyers/shanti-celeste-ade-2026.jpg', label: 'Shanti Celeste Curates VBX — Skatecafe, Amsterdam' } },
  { date: '2026-10-17', dateLabel: '17.10.26', day: 'SAT', venue: 'ARCA', city: 'Milan', title: 'Take It Easy x VBX x PLGRN',
    blurb: 'VBX in Milan with Take It Easy and PLGRN at Arca.',
    lineup: ['Cassy', 'Fabio Alampi', 'KARBONI', 'Alexia Glensy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNDAwOWI3YjE2Y2Q2OTRlNTQ4OGIyNDczODgxZjYwNDVlOGY5Yjc1ZC5qcGc=', label: 'Take It Easy x VBX x PLGRN — Arca' } },

  // SEPTEMBER 2026
  { date: '2026-09-20', dateLabel: '20.09.26', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: 'VBX Summer Closing — After',
    blurb: 'The morning after. Summer Closing spilled into BRET, 08:30 to 20:00.',
    lineup: ['Victor (DE)', 'Noach', 'Lo Ds', 'Frank Haag'],
    image: { src: 'site/assets/flyers/summer-closing-after-2026.jpg', label: 'VBX Summer Closing After — BRET, Amsterdam' } },
  { date: '2026-09-19', dateLabel: '19.09.26', day: 'SAT', venue: 'TILLATEC', city: 'Amsterdam', title: 'VBX Summer Closing',
    blurb: 'The last night of summer at Tillatec, 23:00 to 08:00.',
    lineup: ['Velasco', 'Tommy Chikara', 'THC', 'Ploy', 'PHIA', 'Nosedrip', 'dj sweet6teen', 'DJ Split'],
    image: { src: 'site/assets/flyers/summer-closing-2026.jpg', label: 'VBX Summer Closing — Tillatec, Amsterdam' } },

  // AUGUST 2026
  { date: '2026-08-01', dateLabel: '01.08.26', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX Pride',
    blurb: 'VBX celebrates Pride at BRET. Z\u2013a all night, 20:00 to 08:00.',
    lineup: ['Poggio', 'Hannecart', 'Gabriel Belabbas', 'Franziska Berns', 'DIEDE', 'Charlotte'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZDM1ZDUyNjIzMjE4OTVhM2Y0OTdiNjBjMWIwNDk0Yjk1NDY4OGFkZS5wbmc=', label: 'VBX Pride — BRET, Amsterdam' } },

  // JULY 2026
  { date: '2026-07-05', dateLabel: '05.07.26', day: 'SUN', venue: 'DE FIK GARDEN', city: 'Amsterdam', title: 'VBX Summer Weekend — After at De Fik',
    blurb: 'The Sunday after. A garden session at De Fik to close the summer weekend.',
    lineup: [],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMGI5ZjkzMTM2NmM1NzA5MmZlMTgyOGE3ZmQzZmI1NjQ5YWUwMGY1MS5wbmc=', label: 'VBX Summer Weekend — De Fik Garden, Amsterdam' } },
  { date: '2026-07-04', dateLabel: '04.07.26', day: 'SAT', venue: 'TILLATEC', city: 'Amsterdam', title: 'VBX Summer Weekend — Tillatec',
    blurb: 'Summer weekend residency at Tillatec, 23:00 to 08:00.',
    lineup: ['ZTO', 'Rey Colino', 'Paquita Gordon', 'Muallem', 'Michelle (live)', 'Ion Ludwig', 'Ekkel', 'Alexia Glensy'],
    image: { src: 'site/assets/flyers/tillatec-summer-2026.jpg', label: 'VBX Summer Weekend — Tillatec, Amsterdam' } },
  { date: '2026-07-04', dateLabel: '04.07.26', day: 'SAT', venue: 'GALDERSE MEREN', city: 'Breda', title: 'VBX × Ploegendienst',
    blurb: 'Outdoor afternoon-to-evening at Galderse Meren. VBX teams with Ploegendienst.',
    lineup: ['Quest', 'Ogaz\u00f3n', 'Francesco Del Garda', 'Bjolf b2b Boy Miguel', 'Alexia Glensy'],
    image: { src: 'site/assets/flyers/ploegendienst.png', label: 'VBX × Ploegendienst — Galderse Meren, Breda' } },

  // JUNE 2026
  { date: '2026-06-20', dateLabel: '20.06.26', day: 'SAT', venue: 'THE UPLOAD CLUB', city: 'Barcelona', title: 'VBX x Solid AM',
    blurb: 'Poble Espanyol, closing Off Week. VBX x Solid AM — long-form all night.',
    lineup: ['Frank Haag', 'Eli Verveine b2b', 'Alexander Skancke', 'dj sweet6teen', 'Boy Miguel'],
    image: { src: 'site/assets/flyers/solid-am.png', label: 'VBX x Solid AM — The Upload Club, Barcelona' } },
  { date: '2026-06-18', dateLabel: '18.06.26', day: 'THU', venue: 'ZT HOTEL · WOLF CLUB', city: 'Barcelona', title: 'Polifonic x VBX x Outcast — Off Week', pick: true,
    blurb: 'Day at ZT Hotel, night at Wolf Club. Powered by Loud-Contact for Off Week Barcelona.',
    lineup: ['Jane Fitz', 'John Talabot', 'Nicolas Lutz', 'Unai Trotti', 'Brasi', 'Alexia Glensy b2b Alex Dima', 'Michelle (live)', 'Lumiere'],
    image: { src: 'site/assets/flyers/polifonic.jpeg', label: 'Polifonic x VBX x Outcast — Barcelona' } },
  { date: '2026-06-06', dateLabel: '06.06.26', day: 'SAT', venue: 'TBA', city: 'Amsterdam', title: 'VBX Summer After Hours',
    blurb: 'The after hours, at a location shared on the day.',
    lineup: [],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZGQwOTRiODE5NjUwZjMyODM5MTYzNTY0YzljYzJmYjM1MGJkNjljYy5qcGc=', label: 'VBX Summer After Hours — Tba' } },
  { date: '2026-06-06', dateLabel: '06.06.26', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX Summer Day',
    blurb: 'A summer day at Lofi with Apollonia.',
    lineup: ['Apollonia', 'Hannecart'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNDRlYTU5MzNlMTNmYjczY2FmMmIzNTQ2NTVjMzIyZWEyY2RmNTk5YS5qcGc=', label: 'VBX Summer Day — Lofi' } },
  { date: '2026-06-04', dateLabel: '04.06.26', day: 'THU', venue: 'UNUM', city: 'Shengjin', title: "Unum Festival '26", soldOut: true,
    blurb: 'VBX returns to the Albanian coast. 16 hours, z-a billing, sunrise guaranteed.',
    lineup: ['Voigtmann b2b Alci', 'Reiss', 'Dyed Soundorom', 'Doudou MD', 'Altin Boshnjaku', 'Alexia Glensy'],
    image: { src: 'site/assets/flyers/unum.jpeg', label: "Unum Festival '26 — Shengjin" } },

  // MAY 2026
  { date: '2026-05-30', dateLabel: '30.05.26', day: 'SAT', venue: 'PARADIGM', city: 'Groningen', title: 'Planet Paradigm 2026', soldOut: true, pick: true,
    blurb: 'Paradigm x VBX in the woods outside Groningen — one day, all stages.',
    lineup: ['Rhadoo', 'Kim Ann Foxman', 'GiGi FM b2b Altinbas', 'Mareena', 'Pancratio b2b Simone de Kunovich', 'A For Alpha', 'Aldonna b2b Matisa', 'Alexia Glensy b2b Alex Dima', 'Christian Thomas b2b aotp', 'Eli Verveine', 'Emmz', 'Gabriel Belabbas', 'Hamish & Toby', 'ISAbella', 'Reflex Blue (live)', 'Reiss', 'Richard Akingbehin b2b Matthew Neequaye', 'Rosati (live)', 'S-Candalo', 'Talismann'],
    image: { src: 'site/assets/flyers/planet-paradigm.jpeg', label: 'Planet Paradigm 2026 — Groningen' } },
  { date: '2026-05-17', dateLabel: '17.05.26', day: 'SUN', venue: 'SUNNY SIDE', city: 'Malta', title: 'Sunny Side Festival',
    blurb: 'VBX sunset-to-sunrise on the island. z-a billing, one room, long sets.',
    lineup: ['Raresh b2b Cap', 'MATO', 'Alexia Glensy'],
    image: { src: 'site/assets/flyers/sunny-side.jpg', label: 'Sunny Side Festival — Malta' } },

  // APRIL 2026
  { date: '2026-04-27', dateLabel: '27.04.26', day: 'MON', venue: 'BRET', city: 'Amsterdam', title: "King's Day at BRET", pick: true,
    blurb: "On this day, the city moves different. King's Day at BRET — day-to-night on the terrace.",
    lineup: ['Tommy Chikara', 'Reiss', 'Morgan', 'Luna Ludmila', 'Grant Dell', 'Giammarco Orsini', 'David Triana'],
    image: { src: 'site/assets/flyers/kingsday.png', label: "King's Day at BRET — Amsterdam" } },

  // FEBRUARY 2026
  { date: '2026-02-28', dateLabel: '28.02.26', day: 'SAT', venue: 'TILLATEC', city: 'Amsterdam', title: 'VBX14 Anniversary', soldOut: true, pick: true,
    blurb: 'From Amsterdam to the world, VBX celebrate 14 years with a day-to-night anniversary at TILLATEC, led by Vera and Dresden.',
    lineup: ['Vera', 'Reiss', 'Olsvangèr', 'Noach', 'Lo Ds', 'Garrett David', 'Gabrielle Kwarteng', 'Dresden', 'Cap', 'Byron Yeates', 'Bennet (DE)', 'Alexia Glensy'],
    image: { src: 'site/assets/flyers/vbx14.png', label: 'VBX14 Anniversary — Tillatec, Amsterdam' } },
  { date: '2026-02-07', dateLabel: '07.02.26', day: 'SAT', venue: 'LE 211', city: 'Paris', title: 'Automatic X VBX Afterparty', soldOut: true,
    lineup: ['DJ Senc', 'Automatic Writing'],
    image: { src: 'site/assets/flyers/automatic-le211.png', label: 'Automatic × VBX Afterparty — Le 211, Paris' } },
  { date: '2026-02-06', dateLabel: '06.02.26', day: 'FRI', venue: 'CABARET SAUVAGE', city: 'Paris', title: 'Automatic x VBX', soldOut: true,
    lineup: ['Francesco Del Garda', 'Doudou MD', 'LAMALICE'],
    image: { src: 'site/assets/flyers/automatic-cabaret-sauvage.png', label: 'Automatic × VBX — Cabaret Sauvage, Paris' } },

  // JANUARY 2026
  { date: '2026-01-26', dateLabel: '26.01.26', day: 'MON', venue: 'WHY NOT CLUB', city: 'Zanzibar, TZ', title: 'VBX x Sunny Side Festival x Why?Not',
    lineup: ['UJ/DV', 'Reiss', 'Morgan', 'Hamish & Toby', 'JNJS', 'Bella Sarris'],
    image: { src: 'site/assets/flyers/zanzibar.png', label: 'VBX x Sunny Side x Why?Not — Zanzibar' } },
  { date: '2026-01-10', dateLabel: '10.01.26', day: 'SAT', venue: 'LOST BEACH CLUB', city: 'Ecuador', title: 'VBX — Trotamundo',
    lineup: ['Melchior Productions Ltd', 'Hannecart', 'Daniel Bell', 'Dana Ruh', 'Dandy Jack', 'Caruan', 'Cabanne'],
    image: { src: 'site/assets/flyers/trotamundo.png', label: 'VBX — Trotamundo, Ecuador' } },

  // DECEMBER 2025
  { date: '2025-12-06', dateLabel: '06.12.25', day: 'SAT', venue: 'TILLATEC', city: 'Amsterdam', title: 'VBX 24hrs | TILLATEC 06.12', soldOut: true, pick: true,
    blurb: "So nice, it's time to do it twice—after a raucous ADE Monday, VBX returns to Tillatec with another stacked bill featuring veteran Detroit DJ, Blake Baxter.",
    lineup: ['Blake Baxter', 'Bobby.', 'Children of Valis', 'Craig Richards', 'Christian AB', 'Interstellar Funk', 'ISAbella', 'Matthew Neequaye', 'dj sweet6teen', 'Morgan', 'Nesta', 'Saoirse', 'Victor (DE)', 'Iggy P'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZmI0NGRiMDUzMGRiYTM4M2JhZjVlMmMzM2Y3MDZiNjA5NDNhNTE2Yy5wbmc=', label: 'VBX 24hrs | TILLATEC 06.12 — Tillatec' } },

  // NOVEMBER 2025
  { date: '2025-11-14', dateLabel: '14.11.25', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'V.S presents Dimensions',
    lineup: ['Onur Özer', 'XDB', 'Hamish & Toby', 'Alexia Glensy', 'Morgan', 'Heels & Souls'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMDc1OTc0Mzk2NzJlYzVhOGViN2ZmMmE5NjNlN2RkYjE0MTMzNDI3NS5wbmc=', label: 'V.S presents Dimensions — Shelter' } },

  // OCTOBER 2025 — ADE week
  { date: '2025-10-27', dateLabel: '27.10.25', day: 'MON', venue: 'TILLATEC', city: 'Amsterdam', title: 'VBX, fabric & Loud-Contact present: PLAYGROUND', soldOut: true,
    lineup: ['Sedef Adasï', 'Nicolas Lutz', 'Quest (IT)', 'Naone', 'Zeynep', 'Harry McCanna', 'Reiss', 'Francesco Del Garda', 'Jane Fitz', 'Craig Richards', 'Binh', 'BASHKKA', 'PARAMIDA', 'tINI', 'Alex Dima', 'Bakked', 'Cristian Sarde', 'Lorenzo Aribone'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYzMwOWIzOTc1NWUwMmQ0Njc4YjI4NTE5YmFkMjNhODg4ZTU1NjllMy5qcGc=', label: 'VBX, fabric & Loud-Contact present: PLAYGROUND — Tillatec' } },
  { date: '2025-10-26', dateLabel: '26.10.25', day: 'SUN', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX | ADE', soldOut: true,
    lineup: ['Sonja Moonear', 'Rhadoo', 'E.LINA', 'Cap', 'Tommy Chikara', 'Poggio', 'Aline Umber'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOWQwZjM3MzU5NTM0OThkZjRkN2VmOTJmYjExMmE4ZmViM2QwNzAxMS5wbmc=', label: 'VBX | ADE — Shelter' } },
  { date: '2025-10-26', dateLabel: '26.10.25', day: 'SUN', venue: 'TBA', city: 'Amsterdam', title: 'Jane Fitz curates VBX', pick: true,
    blurb: 'Beloved DJ Jane Fitz curates this VBX party, inviting some talented friends to share the decks.',
    lineup: ['Taylor Shockley', 'Spekki Webu', 'Jane Fitz', 'Hicham (FR)', 'Alexia Glensy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNWFjN2YxZWVkODk4MDcwN2MyM2VjMGJlMzMyY2Y4MzFmMzlhZmU5Ny5wbmc=', label: 'Jane Fitz curates VBX — Tba' } },
  { date: '2025-10-25', dateLabel: '25.10.25', day: 'SAT', venue: 'TBA', city: 'Amsterdam', title: 'VBX x SlapFunk x ReSolute pres: Can You Jigit?', soldOut: true,
    lineup: ['Tomas Station', 'Salar Ansari', 'O.BEE', 'Morgan', 'Mayell', 'Kyle Toole', 'Gizem', 'Dandy Jack', 'Adi (CO)'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODAyMGNkYTk5NTZkN2U3YTcxZDRkYTE0NTc3NDVjYmI0NzNjOGIwZi5wbmc=', label: 'VBX x SlapFunk x ReSolute pres: Can You Jigit? — Tba' } },
  { date: '2025-10-25', dateLabel: '25.10.25', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX x Loud-Contact | ADE', soldOut: true,
    lineup: ['Ricardo Villalobos', 'Quest (IT)', 'Jef K', 'Gabrielle Kwarteng', 'Gabbs', 'Francesco Del Garda', 'Alexia Glensy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMTUxZmQxYzIxYTAzMzJiYTE3NmM4OWM0MWRmMDJmMTQxYjQ4N2YwMi5wbmc=', label: 'VBX x Loud-Contact | ADE — Bret' } },
  { date: '2025-10-24', dateLabel: '24.10.25', day: 'FRI', venue: 'LOFI', city: 'Amsterdam', title: 'Ben UFO curates VBX [sold out]', soldOut: true,
    lineup: ['Amaliah', 'Ben UFO', 'Christian AB', 'Impérieux', 'Jorg Kuning', 'mad miran', 'Moopie', 'Naone', 'Pangaea', 'Ploy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vN2M4NzFhMDI3OGRiYzE4YjIxYTc3YzE0YjBlZGNhNTZiM2VjMTI4MC5wbmc=', label: 'Ben UFO curates VBX [sold out] — Lofi' } },
  { date: '2025-10-24', dateLabel: '24.10.25', day: 'FRI', venue: 'LOFI', city: 'Amsterdam', title: 'Ben UFO curates VBX | ADE', soldOut: true,
    lineup: ['Ploy', 'Pangaea', 'Amaliah', 'Naone', 'mad miran', 'Moopie', 'Jorg Kuning', 'Impérieux', 'Christian AB', 'Ben UFO'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZjllYmM4N2NjN2NiN2ZkZjIyZTVmYWQxZjNhMDNlYzA1NzAwYjgyYi5wbmc=', label: 'Ben UFO curates VBX | ADE — Lofi' } },
  { date: '2025-10-23', dateLabel: '23.10.25', day: 'THU', venue: "SISSI'S", city: 'Amsterdam', title: 'SlapFunk x VBX — ADE', soldOut: true,
    lineup: ['Automatic Writing', 'Bruno Schmidt', 'DJ Senc', 'Cap', 'dj sweet6teen', 'Hannecart', 'Mayell', 'Noach', 'Samuel Deep', 'The Ghost', 'Morgan'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMzFmYmU0NzU1OWRkZTc4MzIzM2ZkMmViYWU3Y2RmZWYwOTFlM2ZhNi5qcGc=', label: 'SlapFunk x VBX — ADE — Sissi\'S' } },

  // SEPTEMBER 2025
  { date: '2025-09-20', dateLabel: '20.09.25', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX Summer Closing — BRET', pick: true,
    blurb: 'Squeeze the last few drops out of summer with this killer closing party featuring DJ Pipe, Matthew Neequaye, Manfredas and more.',
    lineup: ['Reiss', 'Noach', 'Voss', 'Naone', 'Matthew Neequaye', 'Manfredas', 'Frank Haag', 'DumitrEscu', 'DJ Pipe'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNWM1N2IwM2I1MzQwZTQ5MGVjZjRmM2M1ZmJhNzBhOWY4ZjgzZTIwZC5wbmc=', label: 'VBX Summer Closing — BRET — Bret' } },
  { date: '2025-09-13', dateLabel: '13.09.25', day: 'SAT', venue: 'ELSE', city: 'Berlin', title: 'Else x VBX',
    lineup: ['dj sweet6teen', 'Dyed Soundorom', 'Etapp Kyle', 'Gabbs', 'Josefina Tapia (2)', 'Mayell', 'Thabo', 'Velasco'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vN2FlZDkzZTI3YzEzYzEyOTc5YzQzM2M2NTliZGQ0NmY3YWRmMmFhMy5wbmc=', label: 'Else x VBX — Else' } },
  { date: '2025-09-06', dateLabel: '06.09.25', day: 'SAT', venue: 'SALTY CLUB', city: 'Lisbon', title: 'Sexto x VBX', pick: true,
    blurb: "Sexto and Amsterdam's VBX throw the final beach party of the season at Salty Club Caparica, with Bruno Schmidt, Gabbs and Lournco LVGS spinning on the VOID rig.",
    lineup: ['Bruno Schmidt', 'Gabbs', 'Lournco LVGS'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODNmNWVlMzBhMzExODcwMjEwNjcyMTMxODUwZGUwZmI2YmIxZTY4My5qcGc=', label: 'Sexto x VBX — Salty Club' } },

  // AUGUST 2025
  { date: '2025-08-02', dateLabel: '02.08.25', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX 24hrs',
    lineup: ['Tommy Chikara', 'Reiss', 'Nathan Homan', 'Poggio', 'Mayell', 'Children of Valis'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNTMxOTFlMjI4MDM0ZTU5MDdjNzNmYTVlOGQ0ZTEzYzhjOTgxNGZmNS5wbmc=', label: 'VBX 24hrs — Bret' } },
  { date: '2025-08-01', dateLabel: '01.08.25', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX x PARTISAN PRIDE',
    lineup: ['Alexia Glensy', 'Astral Travel', 'Anthea', 'Oshana', 'Fafi Abdel Nour', 'Bella Sarris', 'Octo Octa', 'Hannecart', 'Robin RB'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYWJjYTk5NjEyMmY5OTU2YWQ5NDYxOTA3Y2E3OGRjNTAxZDliOTU1Yy5wbmc=', label: 'VBX x PARTISAN PRIDE — Shelter' } },

  // JUNE 2025
  { date: '2025-06-21', dateLabel: '21.06.25', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX 24HR+ Lofi 21 & 22.06', pick: true,
    blurb: "From sunset to sunrise and back again, VBX's latest marathon at Lofi has something for everyone, from the ecstatic house of Eris Drew and Octo Octa or DJ Rino's deep, weird and wonky record bag.",
    lineup: ['Shanti Celeste', 'Reiss', 'Octo Octa', 'Eris Drew', 'Ogazón', 'Noach', 'Matthew Neequaye', 'Iggy P', 'Lo Ds', 'Gabbs', 'Ferro', 'Enrica Falqui', 'DJ Rino', 'D. Tiffany', 'Velasco', 'DJ Tjizza', 'Christian AB', 'Children of Valis'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMGE5NjEyZmZjY2RmOWU0OGM4ODdhYjMzM2YzZDVjMWZmM2JkNzNhZC5wbmc=', label: 'VBX 24HR+ Lofi 21 & 22.06 — Lofi' } },
  { date: '2025-06-12', dateLabel: '12.06.25', day: 'THU', venue: 'LES ENFANTS BRILLANTS', city: 'Barcelona', title: 'VBX OFF BCN 2025 at Les Enfants',
    lineup: ['Velasco', 'Gabbs', 'Cap', 'Alexia Glensy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZjMzMGYyYjRkMjg2MDlkNDlkMzE3YzQxMzU3Mzk3NmM4NzZlYTc5YS5wbmc=', label: 'VBX OFF BCN 2025 at Les Enfants — Les Enfants Brillants' } },

  // MAY 2025
  { date: '2025-05-31', dateLabel: '31.05.25', day: 'SAT', venue: 'PARADIGM', city: 'Netherlands', title: 'Planet Paradigm 2025: A One Day Festival Trip', soldOut: true,
    lineup: ['Admo', 'Border One', 'Call Super', 'Francesco Del Garda', 'Ciel', 'Delano Legito', 'DJ Red', 'DJ Tjizza', 'Dr Banana', 'Manfredas', 'Ivan Smagghe', 'Dyed Soundorom', 'Hannecart', 'Noach', 'Helly', 'Inox Traxx', 'Jane Fitz', 'Jelte', 'Junki Inoue', 'Naone', 'Olsvangèr', 'Peach', 'SHAQUE', 'Stella Zekri', 'Temudo'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZGZhZDMxMmQzOWJmMjU3ZDk1YWQxYWRmMGIwZWVjNDAyMjg4ZmEzNi5wbmc=', label: 'Planet Paradigm 2025: A One Day Festival Trip — Paradigm' } },

  // APRIL 2025
  { date: '2025-04-27', dateLabel: '27.04.25', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: "VBX King's Day — The Day After", pick: true,
    blurb: "The morning after King's Day is always a fantastic time in Amsterdam. Expect the finest house and techno from Ryan Elliott and co. at BRET.",
    lineup: ['Tommy Chikara', 'Rowan', 'Ryan Elliott', 'Reiss', 'Naone', 'Melody RA+RE', 'Lo Ds', 'Hannecart'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNDJlODZlOTZiYzI2YzRmMTNmODQyODExMzk0ZjJiZGU2YzY4YThjMy5wbmc=', label: 'VBX King\'s Day — The Day After — Bret' } },
  { date: '2025-04-26', dateLabel: '26.04.25', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: "VBX King's Day — 26.04",
    lineup: ['Ryan Elliott', 'Melody RA+RE', 'Essets', 'DJ Dustin', 'Children of Valis', 'Voss', 'Noach', 'Combined Type'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODhlZjlhM2RjYWQ0MmYyNTMwMDU3NTdmNzY2ZjM5NDBlZWIyNGJhNS5wbmc=', label: 'VBX King\'s Day — 26.04 — Shelter' } },

  // MARCH 2025
  { date: '2025-03-02', dateLabel: '02.03.25', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: 'VBX12 Weekender Part 2',
    lineup: ['Rey Colino', 'Reiss', 'Noach', 'Kyle Toole', 'Gabbs', 'DJ Senc', 'Children of Valis', 'Bruno Schmidt'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZDYzMWY3MDc1MzQ0MTQwNTA2ZGY2ZTliYzk0ZDkwNDZkOTM2MDBhZC5wbmc=', label: 'VBX12 Weekender Part 2 — Bret' } },
  { date: '2025-03-01', dateLabel: '01.03.25', day: 'SAT', venue: 'MULTIPLA', city: 'Amsterdam', title: 'VBX12 Weekender Part 1 — Multipla', pick: true,
    blurb: 'Celebrating its 12-year anniversary in fitting fashion, VBX returns to Multipla for a true family affair.',
    lineup: ['koen.fm (2)', 'Ron Obvious', 'Romance Brothers', 'Ivan Smagghe', 'Gabbs', 'Alexia Glensy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNmU4MmM4Nzg1ZjdhYmRiM2Q1NDBjZDQ5ZTFmMWY4MmVjMzlmYWNhMy5wbmc=', label: 'VBX12 Weekender Part 1 — Multipla — Multipla' } },

  // JANUARY 2025
  { date: '2025-01-01', dateLabel: '01.01.25', day: 'WED', venue: 'BRET', city: 'Amsterdam', title: 'VBX NYD BRET',
    lineup: ['Velasco', 'Noach', 'Jane Fitz', 'Hannecart', 'Gabbs'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYzc0MDA5YWE5NmE5ZjczODVkZGIyOWRkZDY2NTRmMDljZDUyMmM2MS5wbmc=', label: 'VBX NYD BRET — Bret' } },

  // NOVEMBER 2024
  { date: '2024-11-30', dateLabel: '30.11.24', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX x SlapFunk present: fabric 25 Continuum',
    lineup: ['CARISTA', 'Carlos Valdes', 'Children of Valis', 'Christian AB', 'Craig Richards', 'Doudou MD', 'Gabrielle Kwarteng', 'Hannecart', 'Harry McCanna', 'Moxie', 'Naone', 'Peach', 'Reiss', 'Samuel Deep', 'The Ghost'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNWNlMzJlYjllMTI2NDYxNzFhOTg1NDkyMzJkNDNjOTg2NTljODRlNC5wbmc=', label: 'VBX x SlapFunk present: fabric 25 Continuum — Lofi' } },
  { date: '2024-11-02', dateLabel: '02.11.24', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'V.S Halloween',
    lineup: ['Berkan V8', 'DJ KILLING', 'Essets', 'FREAKENSTEIN', 'Moody Mehran', 'Fais Le Beau', 'Morgan', 'Moxes'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMjMyN2VjZWVhYTFiYzQ5NzdhMGEzNTc1ZjljNzg3ZWM5YmQ3ZmJlMy5qcGc=', label: 'V.S Halloween — Lofi' } },

  // OCTOBER 2024 — ADE
  { date: '2024-10-20', dateLabel: '20.10.24', day: 'SUN', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX ADE — SHELTER', soldOut: true,
    lineup: ['Quest (IT)', 'Paquita Gordon', 'Noach', 'Morgan', 'Gwenan', 'Francesco Del Garda', 'Desyn', 'Christian AB', 'Children of Valis', 'Alexia Glensy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vY2U3MjFkMDljNTRkNjlmN2MxNzc2YzI0MDk4NDFiNTgxMWFmMzE4Yi5wbmc=', label: 'VBX ADE — SHELTER — Shelter' } },
  { date: '2024-10-20', dateLabel: '20.10.24', day: 'SUN', venue: 'RASA86', city: 'Amsterdam', title: 'VBX x SlapFunk ADE — Rasa86', soldOut: true,
    lineup: ['Tho', 'Samuel Deep', 'Reiss', 'Hannecart', 'Gabbs', 'DJ Senc', 'Doudou MD', 'Velasco', 'DJ Tjizza', 'Cap'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOTQ1OTM5M2M1ZDNmYjQ5MWMyYTMyMGE2ODNjNGMxYWFmZDNkYjg5NC5wbmc=', label: 'VBX x SlapFunk ADE — Rasa86 — Rasa86' } },
  { date: '2024-10-19', dateLabel: '19.10.24', day: 'SAT', venue: 'ISO', city: 'Amsterdam', title: 'VBX ADE — ISOamsterdam', soldOut: true,
    lineup: ['Noach', 'Marco Shuttle', 'Mattias El Mansouri', 'Makcim', 'Jade Seatle'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNDNhODRjYWU0Mjk1Yzc5MDU5YzRkOTQ2MmRmNzI4ZjgyNTVmOTYyYS5wbmc=', label: 'VBX ADE — ISOamsterdam — Iso' } },
  { date: '2024-10-19', dateLabel: '19.10.24', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX ADE — BRET', soldOut: true,
    lineup: ['Mayell', 'livwutang', 'Junki Inoue', 'Frank Haag', 'E.LINA', 'Cap'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODQ1Njg0NTllMjE3OTRiZmQ2NWE0YzJjMDM4NmFkMzQzODkyNGU0Zi5wbmc=', label: 'VBX ADE — BRET — Bret' } },
  { date: '2024-10-18', dateLabel: '18.10.24', day: 'FRI', venue: 'LOFI', city: 'Amsterdam', title: 'VBX ADE — Lofi', soldOut: true,
    lineup: ['Shanti Celeste', 'Ryan Elliott', 'Reiss', 'PLO Man', 'Peach', 'Ogazón', 'Mia Cecille', 'Junki Inoue', 'Gabbs', 'Ivan Smagghe', 'Manfredas'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMzM2Njg2ZGVmZWY1ZWNhYjUxNGRlNmZiNWQ0ZTc5MWI5ZGIzNTBjYi5wbmc=', label: 'VBX ADE — Lofi — Lofi' } },
  { date: '2024-10-05', dateLabel: '05.10.24', day: 'SAT', venue: 'MESMERIC', city: 'Sofia', title: 'VBX Sofia at Mesmeric',
    lineup: ['Morgan', 'Mizzmo', 'Mayell', 'Cap'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNDc4YTEzZTI0N2IwYjYwM2JkMGEzNjU0ZGE5ZjEzMjE5YjM0ODY4Ny5qcGc=', label: 'VBX Sofia at Mesmeric — Mesmeric' } },

  // SEPTEMBER 2024
  { date: '2024-09-07', dateLabel: '07.09.24', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX & Paradigm present: PLANET Lofi', soldOut: true,
    lineup: ['S.A.M.', 'Parris', 'Julian Anthony', 'Fafi Abdel Nour', 'E.LINA', 'Annyrock', 'Elias Mazian', 'DJ Fart in the Club', 'Bella Tazza', 'Bakio', 'Lo (NL)', 'Mia Cecille', 'Alex Kassian'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYWQ5NTEwZGU1Yjc5YmMyY2NjYmVkNDgwNWQ3MDg4MTJkOTM1ODVkOS5wbmc=', label: 'VBX & Paradigm present: PLANET Lofi — Lofi' } },

  // JULY 2024
  { date: '2024-07-20', dateLabel: '20.07.24', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX 24hrs | SUMMER #2',
    lineup: ['Stella Zekri', 'Sonja Moonear', 'Reiss', 'Rhadoo', 'pH Project', 'Moopie', 'Mia Cecille', 'Hannecart', 'Gene On Earth', 'Frank Haag', 'Cap', 'Automatic Writing', 'Alex Dima', 'Alexia Glensy', 'Across Boundaries'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMDg3ZWRiZWRmNDBhOTc1MzFhMzQ5ZGY5YmIwMWJmZDA4ZGFhMzQzOS5wbmc=', label: 'VBX 24hrs | SUMMER #2 — Lofi' } },

  // JUNE 2024
  { date: '2024-06-16', dateLabel: '16.06.24', day: 'SUN', venue: 'LES ENFANTS BRILLANTS', city: 'Barcelona', title: 'SlapFunk x VBX Night time',
    lineup: ['Fumiya Tanaka', 'Samuel Deep', 'Junki Inoue'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYTBmNWIwYmZhY2JhODkzYzkyZDJjMzUwZWUxN2Q4ZGM5NTZhMTY1Yy5qcGc=', label: 'SlapFunk x VBX Night time — Les Enfants Brillants' } },
  { date: '2024-06-16', dateLabel: '16.06.24', day: 'SUN', venue: 'BOSC TANCAT', city: 'Barcelona', title: 'SlapFunk x VBX — Closing OFF BCN 2024 Day Time',
    lineup: ['Ryan Elliott', 'The Ghost', 'Cap', 'Reiss', 'Laurine', 'Cecilio', 'Doudou MD', 'Alex (ES)', 'Sampol'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOGFiNDY3ZWY4YmI5Y2VmMThmZWI2OGQ2ZDgyNmFmMjI5ODU2MjAyYi5qcGc=', label: 'SlapFunk x VBX — Closing OFF BCN 2024 Day Time — Bosc Tancat' } },
  { date: '2024-06-09', dateLabel: '09.06.24', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: 'VBX | SUMMER 1 — BRET — ALL DAY', lineup: [],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYjc2N2ViN2QzOGI0MWQ2MzVlNzdjYTY4M2E4NjkzNDQwZGYxZjM1ZC5wbmc=', label: 'VBX | SUMMER 1 — BRET — ALL DAY — Bret' } },
  { date: '2024-06-08', dateLabel: '08.06.24', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX | SUMMER 1 — Lofi — Day & Night',
    lineup: ['Reiss', 'Laidlaw', 'Paul Lution', 'Nicolas Lutz', 'Craig Richards', 'Noach', 'Midland', 'Mia Cecille', 'Laurine', 'Hannecart', 'Andrey Pushkarev', 'Eli Verveine'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMmMyNzE1M2VlOTQyMmJmZmYzMDM1ZTkyOTk5NGYwMjVkMWY2ZmY1Zi5wbmc=', label: 'VBX | SUMMER 1 — Lofi — Day & Night — Lofi' } },

  // MAY 2024
  { date: '2024-05-25', dateLabel: '25.05.24', day: 'SAT', venue: 'PARADIGM', city: 'Netherlands', title: 'Planet Paradigm 2024', soldOut: true,
    lineup: ['Velasco', 'tINI', 'The Lady Machine', 'Tammo Hesselink', 'Talismann', 'Snu', 'Setaoc Mass', 'Sandrien', 'Reiss', 'RDVSK', 'Morgan', 'Melina Serser', 'Marie Montexier', 'Laidlaw', 'Gene On Earth', 'Frank Haag', 'DJ Senc', 'DJ Koolt', 'DINA', 'Cobahn', 'Christian AB', 'Berkan V8', 'BASHKKA', 'Gabrielle Kwarteng'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOTBiOTRjM2U3YzFlZDZjM2MyNzZlZWJhY2E0ODdkNDQyZmUxNjk4MS5wbmc=', label: 'Planet Paradigm 2024 — Paradigm' } },

  // APRIL 2024
  { date: '2024-04-27', dateLabel: '27.04.24', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: "VBX King's Day",
    lineup: ['Reiss', 'Youandewan', 'Noach', 'Morgan', 'Liquid Earth', 'Junki Inoue', 'Hannecart', 'Boris Werner'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYWU5M2M4ZDc4NjE4YzhkNGQ0OWE1YzdjYTA1MTUzZDRhMDY5OTQ4NC5wbmc=', label: 'VBX King\'s Day — Shelter' } },

  // MARCH 2024
  { date: '2024-03-23', dateLabel: '23.03.24', day: 'SAT', venue: 'BROOKLYN', city: 'New York City', title: 'SlapFunk x VBX x Golden Record NYC',
    lineup: ['Fumiya Tanaka', 'Cassy', 'Andrey Pushkarev', 'Dana Ruh', 'Doudou MD', 'Morgan', 'Samuel Deep', 'Velasco', "Richard O'Bryan", 'Kiyoshi'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZmVlOTkyZWI3YzQ0ZTM4NWQ4MzI4OTM3NmZhMDBmNjRlYjc2ZTgzZS5qcGc=', label: 'SlapFunk x VBX x Golden Record NYC — Brooklyn' } },

  // FEBRUARY 2024
  { date: '2024-02-25', dateLabel: '25.02.24', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: 'VBX 11', lineup: [],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNWE1MDVlNmZhYmZhOTY2ZjcyZjk5OTdkN2I1YmQ0ZDE0MWI0ZjUyOS5wbmc=', label: 'VBX 11 — Bret' } },
  { date: '2024-02-24', dateLabel: '24.02.24', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX 11',
    lineup: ['Alexia Glensy', 'Ben UFO', 'Christian AB', 'Francesco Del Garda', 'Gwenan', 'Hannecart', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZGZkZmJiN2ZjN2Y0MWJmZTk2Y2E1NGJjYzZlOGFmYWVmNzg4OWI1Ny5wbmc=', label: 'VBX 11 — Lofi' } },

  // DECEMBER 2023
  { date: '2023-12-31', dateLabel: '31.12.23', day: 'SUN', venue: 'LEVENSLANG', city: 'Amsterdam', title: 'VBX NYE at Levenslang',
    lineup: ['Voigtmann', 'Joiah', 'Gabbs', 'Children of Valis', 'Bruno Schmidt'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vN2MyNGI5NTNlNzg2ZDViYWVmMzlhM2Y4NzJkMTRhOTUwYzI0ZmZlNy5wbmc=', label: 'VBX NYE at Levenslang — Levenslang' } },
  { date: '2023-12-09', dateLabel: '09.12.23', day: 'SAT', venue: 'NUMBER 90', city: 'London', title: 'VBX 10 YEARS TOUR — LONDON', pick: true,
    blurb: 'VBX celebrates its tenth anniversary alongside London stalwarts Half Baked, with tech house and minimal wizards Sam Bangura and Giammarco Orsini on soundtracking duties.',
    lineup: ['Sam Bangura', 'Giammarco Orsini', 'Ferro', 'Cap'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZDBiMzIzNjUwZjNhNjhiNzYwNTRkYTE5OWRhM2E5NTMzNzc4YzI1MS5wbmc=', label: 'VBX 10 YEARS TOUR — LONDON — Number 90' } },

  // NOVEMBER 2023
  { date: '2023-11-25', dateLabel: '25.11.23', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX at SHELTER',
    lineup: ['PRS', 'Praslea', 'Raresh', 'Frank Haag'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMDgxOTk5Mjk0NDlhYzEyOTZkMmE1Y2VmOWVmZGE4YWY4MGMyOGJmNy5wbmc=', label: 'VBX at SHELTER — Shelter' } },
  { date: '2023-11-11', dateLabel: '11.11.23', day: 'SAT', venue: 'RAZZETT L-AHMAR', city: 'Malta', title: 'VBX 10 YEARS TOUR — MALTA',
    lineup: ['MATO', 'Frank Haag', 'Christian AB'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZWRjMjI3NWY3ZjAxM2NmNTM5ZjMwNjRhZTlkNjM2ZjdiMzk3ZTUwNi5wbmc=', label: 'VBX 10 YEARS TOUR — MALTA — Razzett L-Ahmar' } },

  // OCTOBER 2023 — ADE
  { date: '2023-10-22', dateLabel: '22.10.23', day: 'SUN', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX ADE CLOSING — SHELTER', soldOut: true,
    lineup: ['PARAMIDA', 'Alex Kassian', 'O.BEE', 'Tomas Station', 'Mayell', 'Francesco Del Garda', 'Ferro', 'Christian AB'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMGIxZTUxN2Y5OTc2MzhmYTY2NTVmMGMwYzUwOTFlYjc3MmQxNGNmOS5wbmc=', label: 'VBX ADE CLOSING — SHELTER — Shelter' } },
  { date: '2023-10-22', dateLabel: '22.10.23', day: 'SUN', venue: 'IJLAND', city: 'Amsterdam', title: 'VBX x SlapFunk ADE — Ijland', soldOut: true,
    lineup: ['DJ Senc', 'E.LINA', 'Annyrock', 'Hamish & Toby', 'Laidlaw', 'Morgan', 'Samuel Deep', 'tINI', 'Voigtmann'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMjljYzJlYTg5ZmJmYTA5Nzk3MzRiZTNmMzdkMTI1MzFmNTY3ZDcwYi5qcGc=', label: 'VBX x SlapFunk ADE — Ijland — Ijland' } },
  { date: '2023-10-21', dateLabel: '21.10.23', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX ADE — BRET', soldOut: true,
    lineup: ['Quest (IT)', 'Julian Anthony', 'Gene On Earth', 'Gabbs', 'Frank Haag', 'E.LINA', 'Annyrock'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODYwZTU2ZmNlMGJlYzQwOTg2ZTAzMDJmMDA3ZWFhMjFiNDg2NmE0Ni5wbmc=', label: 'VBX ADE — BRET — Bret' } },
  { date: '2023-10-20', dateLabel: '20.10.23', day: 'FRI', venue: 'LEVENSLANG', city: 'Amsterdam', title: 'VBX x SUNRISE ADE — LEVENSLANG', soldOut: true,
    lineup: ['Rhadoo', 'Ion Ludwig', 'Doudou MD', 'Cap'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYzJmNWE2ZDcxNTdlZDBiMWViZjE1YWFjYjM4Y2U2N2FiZjgwMmVlYS5wbmc=', label: 'VBX x SUNRISE ADE — LEVENSLANG — Levenslang' } },
  { date: '2023-10-20', dateLabel: '20.10.23', day: 'FRI', venue: 'THE LOFT', city: 'Amsterdam', title: 'VBX ADE — LOFT', soldOut: true,
    lineup: ['Mandar', 'Laurine', 'Junki Inoue', 'Alexia Glensy', 'Alex Dima'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMTgyZWEyMGQ5NDBjMzljNWJmZDQ4NGM1ZmEwNDliMTY0NzQ4YTY4Zi5wbmc=', label: 'VBX ADE — LOFT — The Loft' } },
  { date: '2023-10-07', dateLabel: '07.10.23', day: 'SAT', venue: 'MINISTERIUM CLUB', city: 'Lisbon', title: 'VBX x Mīrarī x Ministerium Club',
    lineup: ['Quest (IT)', 'Laurine', 'Ferro', 'Junki Inoue', 'Tolga Fidan', 'Tíago', 'Helio', 'Manuel Cotta', 'Makcim'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYTA1OGFmZTc4MzY1YTcyNDI1NmU0ZTMzMjRiNmI5MDU0YjIyOGU2MC5qcGc=', label: 'VBX x Mīrarī x Ministerium Club — Ministerium Club' } },

  // SEPTEMBER 2023
  { date: '2023-09-30', dateLabel: '30.09.23', day: 'SAT', venue: 'GOYA SOCIAL CLUB', city: 'Madrid', title: 'Roots pres. VBX 10 Years Tour',
    lineup: ['Ferro', 'Frank Haag', 'Moulin'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vN2MwM2UyYWMzMmIzMzE0ZDYyYWU4NzRiYzRmYjIwYzBlNGUwZGI2OC5qcGc=', label: 'Roots pres. VBX 10 Years Tour — Goya Social Club' } },

  // JULY 2023
  { date: '2023-07-30', dateLabel: '30.07.23', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: 'VBX Summer Weekender — BRET',
    lineup: ['CHKLTE'] },
  { date: '2023-07-29', dateLabel: '29.07.23', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX Summer Weekender — Lofi',
    lineup: ['Young Adults', 'Sugar Free', 'Sonja Moonear', 'Raresh', 'Pieter Jansen', 'Eversines', 'Mia Cecille', 'Gabbs', 'Ferro'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZDhjYmYxYzA5OGFiNmVmMjE3NzgyMDNkZjQ1NWYyZjgzMDYzNDQwNS5wbmc=', label: 'VBX Summer Weekender — Lofi — Lofi' } },
  { date: '2023-07-21', dateLabel: '21.07.23', day: 'FRI', venue: 'RSO', city: 'Berlin', title: '10 Years VBX x Planet Pleasure',
    lineup: ['DJ Masda', 'E.LINA', 'Annyrock', 'Evan Baggs', 'Ferro', 'Laurine', 'Reiss', 'Thabo', 'Thalo Santana'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYTQxZWUzZjhiYTYyZGZjNWE4OGQxOWFjMWFmNmE5ZTdjMDQxMmZmZC5wbmc=', label: '10 Years VBX x Planet Pleasure — Rso' } },

  // JUNE 2023
  { date: '2023-06-18', dateLabel: '18.06.23', day: 'SUN', venue: 'HOLA CLUB SITGES', city: 'Barcelona', title: 'VBX x SlapFunk On The Beach | OFFBCN 23', pick: true,
    blurb: 'SlapFunk and VBX come together for an extra special beach party, featuring music from esteemed selectors Sonja Moonear, Margaret Dygas and Reiss.',
    lineup: ['Sonja Moonear', 'Margaret Dygas', 'Reiss', 'Samuel Deep', 'Alexia Glensy', 'Sampol', 'Alex (ES)'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOTI1N2UwYzMzZDczYjhiOTUxOWQ0Yjk3YjA0OWE2YjU4ZmIzNzA0ZS5qcGc=', label: 'VBX x SlapFunk On The Beach | OFFBCN 23 — Hola Club Sitges' } },
  { date: '2023-06-11', dateLabel: '11.06.23', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: 'VBX x Sunrise Afterhours',
    lineup: ['Combined Type', 'Dan Andrei', 'Gescu'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vY2ZhMmEzNTg3ZjMxZjNlOTVjYTgxMWQ0MzUxZDg4MzAxYmE1YzE2ZC5wbmc=', label: 'VBX x Sunrise Afterhours — Bret' } },
  { date: '2023-06-10', dateLabel: '10.06.23', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX x Sunrise',
    lineup: ['Cap', 'Julian Anthony', 'Margaret Dygas', 'pH Project', 'Priku', 'Reiss', 'Rhadoo'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNmNjNzNiN2VjMTgyMTRiZTE3NzRmYjMwMjI3ZjhlZGY1MTUxNGE4Ny5wbmc=', label: 'VBX x Sunrise — Lofi' } },

  // MAY 2023
  { date: '2023-05-27', dateLabel: '27.05.23', day: 'SAT', venue: 'PARADIGM', city: 'Netherlands', title: 'Planet Paradigm 2023', soldOut: true,
    lineup: ['Alexia Glensy', 'Black Cadmium', 'Bruno Schmidt', 'Naone', 'Cap', 'Christian Thomas', 'Craig Richards', 'Desyn', 'Francesco Del Garda', 'FREAKENSTEIN', 'GiGi FM', 'Jeans (NL)', 'Julian Anthony', 'Laurine', 'Mathijs Smit', 'Nèna', 'Nene H', 'Ø [Phase]', 'Orchid', 'PARAMIDA', 'Quest', 'Reiss', 'Sansibar', 'Stephanie Sykes'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMWEwZTQ5MjFjN2YzNjQxMDNjMmE5ZjE5MGRhNThhOTQwNjdhOWY3Ny5qcGc=', label: 'Planet Paradigm 2023 — Paradigm' } },
  { date: '2023-05-19', dateLabel: '19.05.23', day: 'FRI', venue: 'DOM', city: 'Sofia', title: 'VBX x Club DOM',
    lineup: ['Sugar Free', 'Praslea', 'Ferro', 'Deyan Dimitrov'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNTE3YTUzYjM3MGQ0MGQ0MDMyYTFiMjAyNTZiN2MwMDQ5NWY1ZTUwYS5wbmc=', label: 'VBX x Club DOM — Dom' } },

  // APRIL 2023
  { date: '2023-04-27', dateLabel: '27.04.23', day: 'THU', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX Kingsday 2023',
    lineup: ['tINI', 'Kim April', 'Giammarco Orsini', 'Ferro'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZThkMmU4ZGM5Mzk2ZTRjZDBjOTVkNzJjMGY2ODY5NDU5YjEyZDhjYi5wbmc=', label: 'VBX Kingsday 2023 — Shelter' } },

  // MARCH 2023
  { date: '2023-03-19', dateLabel: '19.03.23', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: 'VBX 10 YRS',
    lineup: ['Makcim', 'Junki Inoue', 'Frank Haag', 'Doudou MD', 'Alexia Glensy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODU5NDk3YmE4NGMwNjZhMWIxZjgxMDc0NTI3ODA2NGQxMzkzNTc0My5wbmc=', label: 'VBX 10 YRS — Bret' } },
  { date: '2023-03-18', dateLabel: '18.03.23', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX 10 YRS', pick: true,
    blurb: "VBX celebrates ten years with a multi-venue party. Don't miss a set from the enigmatic Zip.",
    lineup: ['Zip', 'Ion Ludwig', 'Francesco Del Garda', 'Christian AB'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNDdhMjA5Nzk5NzJhZmE0ODU4Yzc3NGIwMDdjZjhiNmE2MGQxNDlkOC5wbmc=', label: 'VBX 10 YRS — Lofi' } },
  { date: '2023-03-18', dateLabel: '18.03.23', day: 'SAT', venue: 'THE LOFT', city: 'Amsterdam', title: 'VBX 10 YRS',
    lineup: ['Voigtmann', 'Praslea', 'Reiss', 'Malika'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNTU4NjIyMzA2ZTJmNGYzMjliYzFhOWQwZDAyNTJjMDM4Y2NlM2Q4ZS5wbmc=', label: 'VBX 10 YRS — The Loft' } },

  // JANUARY 2023
  { date: '2023-01-01', dateLabel: '01.01.23', day: 'SUN', venue: 'THE LOFT', city: 'Amsterdam', title: 'VBX X THE LOFT',
    lineup: ['Tensen', 'Reiss', 'Laurine', 'Cecilio', 'Hamish & Toby'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYjc4ZWZlOGIyMzcwMDZlZTNiZDRhZWJhMTgwNThiNjQ1YzJlMzJhYy5wbmc=', label: 'VBX X THE LOFT — The Loft' } },

  // NOVEMBER 2022
  { date: '2022-11-26', dateLabel: '26.11.22', day: 'SAT', venue: 'DE SCHIETCLUB', city: 'Amsterdam', title: 'VBX x SCHIETCLUB', lineup: [],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODQ1OTdhMWVmNTM0ODBmNzE2M2Q1MjRlZThiM2FiYzdjMjNhOTNhNC5wbmc=', label: 'VBX x SCHIETCLUB — De Schietclub' } },
  { date: '2022-11-25', dateLabel: '25.11.22', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX X SHELTER',
    lineup: ['Reiss', 'Raresh', 'Praslea', 'Luna Ludmila'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZDZkZDNlYTg0Mjg1YTkzZDJlMDhmYWYyNmI3YTdkMGJmMmExYTRhMS5wbmc=', label: 'VBX X SHELTER — Shelter' } },

  // OCTOBER 2022 — ADE
  { date: '2022-10-23', dateLabel: '23.10.22', day: 'SUN', venue: 'SHELTER', city: 'Amsterdam', title: 'ADE — VBX x Shelter', soldOut: true,
    lineup: ['Francesco Del Garda', 'Ferro', 'Christian AB', 'Bruno Schmidt', 'Alexia Glensy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYzc5ZGYzOWRlZDEyNDU2NjJjODhiMGJmMmZjZTBlZGQzN2Y3NzNjMC5qcGc=', label: 'ADE — VBX x Shelter — Shelter' } },
  { date: '2022-10-23', dateLabel: '23.10.22', day: 'SUN', venue: 'TBA', city: 'Amsterdam', title: 'ADE — VBX x SlapFunk', soldOut: true, lineup: [],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMGI1MGE3YjhhOTA4ZGVjNTM1MjZjMWI2OGFiNGMxMTM5ZmY0Y2E0Yy5wbmc=', label: 'ADE — VBX x SlapFunk — Tba' } },
  { date: '2022-10-22', dateLabel: '22.10.22', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'ADE — VBX x Sunrise', soldOut: true,
    lineup: ['Rhadoo', 'Reiss', 'Doudou MD', 'Raresh', 'Ion Ludwig'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNjU0NTcyMmQ5YWYyY2E2NGVkOWE2MGNkOWNhNWU5ODU5ZjY2ZWFkNC5wbmc=', label: 'ADE — VBX x Sunrise — Lofi' } },
  { date: '2022-10-22', dateLabel: '22.10.22', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'ADE — VBX at BRET', soldOut: true,
    lineup: ['Reiss', 'Matthias (1)', 'Mandana', 'Laurine', 'Lamache', 'Junki Inoue'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNmI5MTI3NjYzMzczZWNiMDk3MDQwNjY3MjNhYTg4YmU5NjQ5YzUxZi5qcGc=', label: 'ADE — VBX at BRET — Bret' } },

  // SEPTEMBER 2022
  { date: '2022-09-17', dateLabel: '17.09.22', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX at Lofi — Day & Night',
    lineup: ['Alexia Glensy', 'Desyn', 'Ferro', 'Matthias (1)', 'Raphael Carrau', 'Reiss', 'Rhadoo', 'Unai Trotti'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vY2Q2NzlkZGJlZDc2MTE5YzdiMTg5NTQzNWZmYmFkN2Y0ODNkYjk0NS5wbmc=', label: 'VBX at Lofi — Day & Night — Lofi' } },

  // AUGUST 2022
  { date: '2022-08-30', dateLabel: '30.08.22', day: 'TUE', venue: 'IBIZA UNDERGROUND', city: 'Ibiza', title: 'Zero x VBX',
    lineup: ['Alexia Glensy', 'A.M. Project', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNmYyNGQ2ZDVlOTU4ZGNiYTYzOWYzMjcyODcwM2UyZDE5ZDViMGI0MC5wbmc=', label: 'Zero x VBX — Ibiza Underground' } },
  { date: '2022-08-06', dateLabel: '06.08.22', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX — 24H marathon',
    lineup: ['Automatic Writing', 'DJ Senc', 'Enrica Falqui', 'Ferro', 'Frank Haag', 'Makcim', 'Noizar', 'Reiss', 'Tensen'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vN2RiN2FhMWE3MjBkODE1ZDAyMDBjNjBkOGE2ZDVlNzFlZGJhYjAxZC5wbmc=', label: 'VBX — 24H marathon — Bret' } },

  // JULY 2022
  { date: '2022-07-23', dateLabel: '23.07.22', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX: Day & Night',
    lineup: ['Sedef Adasï', 'Ryan Elliott', 'Malika', 'Francesco Del Garda', 'Ferro', 'Evan Baggs', 'Cesco Corrado', 'Alexia Glensy'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZjVlMTE0ODY0YmEzNGVmMzAyZjMxNzYzMDA2OGU4ZmUzNDEzNDM1MS5wbmc=', label: 'VBX: Day & Night — Lofi' } },

  // JUNE 2022
  { date: '2022-06-25', dateLabel: '25.06.22', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX',
    lineup: ['Alexia Glensy', 'Bruno Schmidt', 'MATO', 'Reiss', 'pH Project'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMzk1NmY0NjU3MTYwNGYxYzExZWYwY2MxZGMyNDY1ZjBlYzk0MjdkMC5wbmc=', label: 'VBX — Bret' } },
  { date: '2022-06-02', dateLabel: '02.06.22', day: 'THU', venue: 'PROGRESS', city: 'Manchester', title: 'You&Me x VBX — Jubilee Bank Holiday',
    lineup: ['Dyed Soundorom', 'Christian AB', 'Desyn', 'Spokenn', 'Josh Baker'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMmZiNjIxMDU4N2MzOTljMTNlMDNkNTE3ZTdjNDg3NThjZjk3NDc1Yi5qcGc=', label: 'You&Me x VBX — Jubilee Bank Holiday — Progress' } },

  // MAY 2022
  { date: '2022-05-28', dateLabel: '28.05.22', day: 'SAT', venue: 'PARADIGM', city: 'Netherlands', title: 'Planet Paradigm 2022', soldOut: true, pick: true,
    blurb: 'One day, four stages, bags of world-class house, techno and electro.',
    lineup: ['Zip', 'Voigtmann', 'UlsT', 'TAFKAMP', 'Sweely', 'Reiss', 'Onur Özer', 'Manamana', 'Junki Inoue', 'Joren Edwards', 'Herra', 'Andy Luff', 'Freddy K', 'ERIS', 'DJ Masda', 'Deniro', 'Roy Lodder', 'Benny Rodrigues', 'Ferro', 'Abstract Division'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYTY5NmIzOGE4MWVmZmY4ZWVhZDEwZDMwOWUyNjcxZWFlMWFmZDYyYS5qcGc=', label: 'Planet Paradigm 2022 — Paradigm' } },

  // APRIL 2022
  { date: '2022-04-10', dateLabel: '10.04.22', day: 'SUN', venue: "A'DAM TOREN", city: 'Amsterdam', title: 'VBX at Loft',
    lineup: ['Lamache', 'Reiss', 'Doudou MD'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMDU1MTYzY2IzZjJjMGEzZWRlYTk3NGIzNWQyMDJmMjY4MTA5ZDVmNS5wbmc=', label: 'VBX at Loft — A\'Dam Toren' } },
  { date: '2022-04-09', dateLabel: '09.04.22', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX at Shelter', pick: true,
    blurb: "One for the groovy and minimalistic house music aficionados. The notorious VBX has been shaping the sound of Amsterdam's afterparties in the last years, but this time they're taking over Shelter for the whole night.",
    lineup: ['Zip', 'Vera', 'Ferro'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYzVhNGU2MzYwZGU2ZGVhMjFmMDNhMjk5YTUwMTkwNDAxZDZkOTZjYy5wbmc=', label: 'VBX at Shelter — Shelter' } },

  // FEBRUARY 2022
  { date: '2022-02-27', dateLabel: '27.02.22', day: 'SUN', venue: 'LOFI', city: 'Amsterdam', title: 'VBX & SlapFunk',
    lineup: ['Doudou MD', 'Ferro', 'Laurine', 'Samuel Deep', 'Reiss', 'Sweely', 'The Ghost'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMTFlMjQ5YTdkMDRiYTU5MWY4ZGY5MjFmZmM2MjZhMGU1YWIxYmZjYi5qcGc=', label: 'VBX & SlapFunk — Lofi' } },

  // OCTOBER 2021
  { date: '2021-10-16', dateLabel: '16.10.21', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'ADE — VBX at Bret', soldOut: true,
    lineup: ['Christian AB', 'Mandana', 'Reiss', 'Raphael Carrau', 'Voigtmann'] },
  { date: '2021-10-15', dateLabel: '15.10.21', day: 'FRI', venue: 'LOFI', city: 'Amsterdam', title: 'ADE — VBX at Lofi', soldOut: true,
    lineup: ['Ferro', 'Francesco Del Garda', 'Harry McCanna', 'Sam Bangura', 'Raresh'] },

  // JULY 2021
  { date: '2021-07-11', dateLabel: '11.07.21', day: 'SUN', venue: 'LOFI', city: 'Amsterdam', title: 'People in Love',
    lineup: ['Sweely', 'Christian AB', 'Ferro', 'Samuel Deep', 'Reiss', 'Doudou MD'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMjE1ZDdjNTVkZmQyZTZlZDZhYTIzMGY2NDI0MmM1MzNkNzVlMWQ0NS5qcGc=', label: 'People in Love — Lofi' } },

  // APRIL 2021
  { date: '2021-04-26', dateLabel: '26.04.21', day: 'MON', venue: 'LOFI', city: 'Amsterdam', title: 'VBX & SlapFunk present: People in Love', pick: true,
    blurb: "Swerve the King's Day parades and rave to 16 hours of excellent house, techno and plenty more besides.",
    lineup: ['CARISTA', 'Chris Stussy', 'Enrico Mantini', 'Children of Valis', 'Ferro', 'Elias Mazian', 'Ingi Visions', 'Leo Pol', 'Pascal Benjamin', 'Sanja', 'Reiss', 'Traumer', 'Voigtmann', 'John Dimas'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMTJkYjc5MWQ0OWJmMDE4YTkxN2YxOTAxZmM0OTdkOWU4YjdhNDVkNC5qcGc=', label: 'VBX & SlapFunk present: People in Love — Lofi' } },

  // FEBRUARY 2020
  { date: '2020-02-15', dateLabel: '15.02.20', day: 'SAT', venue: "A'DAM TOREN", city: 'Amsterdam', title: 'VBX Afterhours — The Loft', pick: true,
    blurb: "VBX is back in town with another afterhours session in the Loft. Ferro's organic and percussive sound will provide the perfect early morning soundtrack, joined by Christian AB and Joren Edwards.",
    lineup: ['Ferro', 'Christian AB', 'Joren Edwards'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYTQ3ZTU2MTNhYjZkNGIxMDY4NTA4YzIzODQ3ZWM3N2ExNmM5MDRiZS5qcGc=', label: 'VBX Afterhours — The Loft — A\'Dam Toren' } },
  { date: '2020-02-14', dateLabel: '14.02.20', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX — Shelter', pick: true,
    blurb: 'A Romanian master is in the building.',
    lineup: ['Raresh', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNjhhM2ZjZTZmYjU2N2JjNTVlNThkZmZlNDAzNTgzZGM0YjNjNGNkOC5qcGc=', label: 'VBX — Shelter — Shelter' } },

  // JANUARY 2020
  { date: '2020-01-01', dateLabel: '01.01.20', day: 'WED', venue: 'LOFI', city: 'Amsterdam', title: 'SlapFunk & VBX present: New Years Day',
    lineup: ['Sanja', 'Frank Haag', 'Ferro', 'Sweely', 'Ingi Visions', 'Voigtmann', 'Reiss', 'William Caycedo', 'Sòlas'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNjlkNTdjY2FhNTIxNTJkODg0NmE0NmMzYzhiZjBjNWE1NmM3ZTUyMi5qcGc=', label: 'SlapFunk & VBX present: New Years Day — Lofi' } },

  // DECEMBER 2019
  { date: '2019-12-01', dateLabel: '01.12.19', day: 'SUN', venue: 'VERONICASCHIP', city: 'Amsterdam', title: 'VBX Afterhours — Veronicaschip',
    lineup: ['Bill Patrick', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYjM5ZTY3YWJjZmQ3ZDE4MWRjMzY0ODk5NjAwNWZkZjM1YWU2MTNjZi5qcGc=', label: 'VBX Afterhours — Veronicaschip — Veronicaschip' } },

  // NOVEMBER 2019
  { date: '2019-11-30', dateLabel: '30.11.19', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX — Shelter', pick: true,
    blurb: 'VBX keeps it hot for their upcoming event at Shelter — bringing tINI, Ferro and KRN to the basement.',
    lineup: ['tINI', 'Ferro', 'KRN'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOTMwNjYyOGIxZDE4OTg3NTNkZDQ3YzQwOTQzYmM3ZDc2MzY5OWY0My5qcGc=', label: 'VBX — Shelter — Shelter' } },

  // OCTOBER 2019 — ADE
  { date: '2019-10-20', dateLabel: '20.10.19', day: 'SUN', venue: 'VERONICASCHIP', city: 'Amsterdam', title: 'VBX — ADE Afterhours Veronicaschip', soldOut: true,
    lineup: ['Hamish & Toby', 'Makcim', 'Raphael Carrau', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYWI0Mzk3ZjA0Njg2ZDJlNjk4NWU4NDNiOGFkZmEzOWMxODQ2ZTFjMC5qcGc=', label: 'VBX — ADE Afterhours Veronicaschip — Veronicaschip' } },
  { date: '2019-10-19', dateLabel: '19.10.19', day: 'SAT', venue: 'LOFI', city: 'Amsterdam', title: 'VBX x Sunrise — ADE', soldOut: true,
    lineup: ['Arapu', 'Cap', 'Gescu', 'Herodot', 'Joren Edwards', 'Rhadoo', 'Spokenn', 'Ferro', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZTNkNTZkY2I3ZDdiYzlkYzdmNzI1ZDYwM2RjZDUzMzNjOGNkN2NmNC5qcGc=', label: 'VBX x Sunrise — ADE — Lofi' } },
  { date: '2019-10-19', dateLabel: '19.10.19', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX — ADE Afterhours Bret', soldOut: true, lineup: [],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMjdjZTk0ZjJkODk1NTMxYTZkMzY4NzI4MGFlZDhhYzYyMWMxMTNjNS5qcGc=', label: 'VBX — ADE Afterhours Bret — Bret' } },
  { date: '2019-10-18', dateLabel: '18.10.19', day: 'FRI', venue: 'WAREHOUSE ELEMENTENSTRAAT', city: 'Amsterdam', title: 'Ricardo Villalobos X FRRC X VBX', soldOut: true,
    lineup: ['Edward', 'Craig Richards', 'Sonja Moonear', 'Ricardo Villalobos', 'Raresh', 'Steve Rachmad', 'Voigtmann', 'Reiss', 'Ferro', 'Francesco Del Garda'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMWUxZTc4MWMyOWU4ZjQ2NzNlOWRmNjg0NTMxN2Y0N2Q4YWVmOGNlYS5qcGc=', label: 'Ricardo Villalobos X FRRC X VBX — Warehouse Elementenstraat' } },
  { date: '2019-10-17', dateLabel: '17.10.19', day: 'THU', venue: 'BRET', city: 'Amsterdam', title: 'VBX — ADE Bret', soldOut: true, pick: true,
    blurb: 'VBX kicks off ADE with Nicolas Lutz, Frank Haag, Robin Ordell and DJ Masda — all known for their wide-ranging and flawless track selections.',
    lineup: ['Nicolas Lutz', 'DJ Masda', 'Robin Ordell', 'Frank Haag'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZWVjMGI5ZjU5N2ExMDIzYjkxMjBiNWM3MTA3MTVhYjE1YTlhZjM2My5qcGc=', label: 'VBX — ADE Bret — Bret' } },

  // SEPTEMBER 2019
  { date: '2019-09-25', dateLabel: '25.09.19', day: 'WED', venue: 'IBIZA UNDERGROUND', city: 'Ibiza', title: 'Game Over presents VBX',
    lineup: ['Ferro', 'Reiss', 'Voigtmann', 'Adam Chappell', 'Jamie Mannion'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZjRiNDVkODI2MDI0OGU4ODE2MjQ1NmNmNmU1NzFhOTJhZmM0NDZjYS5qcGc=', label: 'Game Over presents VBX — Ibiza Underground' } },

  // AUGUST 2019
  { date: '2019-08-04', dateLabel: '04.08.19', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: 'VBX — A day at the Terrace', pick: true,
    blurb: "Don't miss Youandewan, one of the UK's most underrated house and techno selectors.",
    lineup: ['Cap', 'Spokenn', 'Ferro', 'Reiss', 'Youandewan'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODZjZjZhZTg1MTdlYmJiODc1OWMwMzJiOTFlYjQ4MDMxMjE0OGI0NS5qcGc=', label: 'VBX — A day at the Terrace — Bret' } },
  { date: '2019-08-03', dateLabel: '03.08.19', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX — Bret — A Long Summer Night & Day',
    lineup: ['Zendid', 'Makcim', 'just Pete', 'Herra', 'Cap', 'Youandewan', 'Spokenn', 'Ferro', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOTczMWE3MWVkOGRiODVkNWJjMTFmYzY3MGMyMDQ3ZWJiMjJjYjY0YS5qcGc=', label: 'VBX — Bret — A Long Summer Night & Day — Bret' } },

  // JULY 2019
  { date: '2019-07-21', dateLabel: '21.07.19', day: 'SUN', venue: 'ZT HOTEL', city: 'Barcelona', title: 'VBX — Barcelona', pick: true,
    blurb: 'Few DJs compliment the sunshine better than Dyed Soundorom.',
    lineup: ['Dyed Soundorom', 'Ion Ludwig', 'Ferro', 'Voigtmann', 'Reiss', 'Rick Maia'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMjNkNjg2MjNhYjU4YTM2ZTk5YWVkYjMzMTE4NmU2MDIwYjNmZjFlZS5qcGc=', label: 'VBX — Barcelona — Zt Hotel' } },

  // JUNE 2019
  { date: '2019-06-16', dateLabel: '16.06.19', day: 'SUN', venue: 'SINT-PAULUSINSTITUUT', city: 'Brussels', title: 'LifeSnacks Open Air 02',
    lineup: ['Héctor Oaks', 'Zaltan', 'mad miran', 'Bjeor', 'Bafana', 'Ferro', 'Voigtmann', 'Reiss', 'Makcim', 'Karla Böhm'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYzAwN2U4ZmEyZDYzYWJkZWJmNGFjMGMzZWJlMjdmOTM3NjY4YmE5ZS5qcGc=', label: 'LifeSnacks Open Air 02 — Sint-Paulusinstituut' } },
  { date: '2019-06-07', dateLabel: '07.06.19', day: 'FRI', venue: 'BOSTON MANOR PARK', city: 'London', title: 'Junction 2 Festival 2019', pick: true,
    blurb: "Whatever corner of electronic music you're into, there's something for you at this year's Junction 2 Festival.",
    lineup: ['Bicep', 'Daphni', 'Ricardo Villalobos', 'Craig Richards', 'DJ Koze', 'Hunee', 'CARISTA', 'Peach', 'Ben UFO', 'Call Super', 'Shanti Celeste', 'Maceo Plex', 'Tale Of Us', 'Amelie Lens', 'Sonja Moonear', 'Nicolas Lutz', 'Voigtmann', 'Ferro'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNjI1OWVlNTkzMmFmZGQ4ZjE4NzE5OTEwZTg4YjRmMzRiMTZjZDU1Yy5qcGc=', label: 'Junction 2 Festival 2019 — Boston Manor Park' } },

  // MAY 2019
  { date: '2019-05-25', dateLabel: '25.05.19', day: 'SAT', venue: 'PARADIGM', city: 'Netherlands', title: 'Planet Paradigm 2019', soldOut: true,
    lineup: ['Zip', 'Z@p', 'SHLTR', 'Sandrien', 'Rhadoo', 'Reiss', 'Pangaea', 'Neel', 'Mirella Kroes', 'Mino Abadier', 'Lucy', 'Leo Pol', 'Ion Ludwig', 'Ferro', 'Enrico Mantini', 'Carlos Valdes'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOTBkODU5ZGNjMWEyMzgxMTY2ZmYyNDRjNTVmYmY0MDZkZjc1MzFhZi5qcGc=', label: 'Planet Paradigm 2019 — Paradigm' } },

  // APRIL 2019
  { date: '2019-04-28', dateLabel: '28.04.19', day: 'SUN', venue: 'VERONICASCHIP', city: 'Amsterdam', title: 'VBX Kingsday Afterhours', lineup: [],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZDA0MjJmOGE4ZmNkYWUxNTk5Nzg1NjQ2NWJkM2ZiOWMyYWZjZTE3OS5qcGc=', label: 'VBX Kingsday Afterhours — Veronicaschip' } },
  { date: '2019-04-27', dateLabel: '27.04.19', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX Kingsday', pick: true,
    blurb: 'Celebrate your favourite Dutch holiday dancing to one of the quirkiest DJs out there: Margaret Dygas.',
    lineup: ['Margaret Dygas', 'Edward', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMDRlZTlmZDExOGZlZjNjNDNmZDRiZTQ5N2MwYjNhMzZlZWE4MmY5OC5qcGc=', label: 'VBX Kingsday — Shelter' } },

  // FEBRUARY 2019
  { date: '2019-02-15', dateLabel: '15.02.19', day: 'FRI', venue: 'WAREHOUSE ELEMENTENSTRAAT', city: 'Amsterdam', title: 'VBX with RPR Soundsystem', pick: true,
    blurb: 'The VBX minimal house and techno train never seems to stop. The crew drops another bold lineup with Romanian headliners RPR Soundsystem and brothers in arms Spokenn.',
    lineup: ['RPR Soundsystem', 'Raresh', 'Petre Inspirescu', 'Rhadoo', 'Spokenn', 'Ferro', 'Reiss', 'Benny Rodrigues', 'Ingi Visions', 'Julian Alexander', 'Gene On Earth'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYTYzZTc4YzIyZTkzNDUyYzI1NGFlMGU3OGY0YWM1YmE0ZmZlZjVkNi5qcGc=', label: 'VBX with RPR Soundsystem — Warehouse Elementenstraat' } },

  // JANUARY 2019
  { date: '2019-01-26', dateLabel: '26.01.19', day: 'SAT', venue: "A'DAM TOREN", city: 'Amsterdam', title: 'VBX Afterhours',
    lineup: ['Voigtmann', 'Makcim', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOGMwMzQ4YmMyNjllOTQxYjM4MmQ2YjhhMjlhMWExZjIzOWZjYTAyOC5qcGc=', label: 'VBX Afterhours — A\'Dam Toren' } },
  { date: '2019-01-25', dateLabel: '25.01.19', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX with Ricardo Villalobos',
    lineup: ['Ricardo Villalobos', 'Ferro'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODczMzQ5YWY0MzZkZTM2ZDFkN2E1MmExNGU2OWE5Y2JhYzFlZWY1NC5qcGc=', label: 'VBX with Ricardo Villalobos — Shelter' } },

  // DECEMBER 2018
  { date: '2018-12-08', dateLabel: '08.12.18', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: "VBX 6YR Afterhours — \"What..?\"",
    lineup: ['John Dimas', 'Giuliano Lomonte', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZGUyY2FkYjNmY2M0NTQ0ODc1ZGE3ZjVjNzk5ZTZhN2EyNTc5ZDNhNS5qcGc=', label: 'VBX 6YR Afterhours — "What..?" — Bret' } },
  { date: '2018-12-07', dateLabel: '07.12.18', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX 6YR', pick: true,
    blurb: 'The VBX collective — which has had an immensely successful year — celebrates its sixth anniversary with Sonja Moonear, DJ Masda and resident Ferro.',
    lineup: ['Sonja Moonear', 'DJ Masda', 'Ferro'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMTFlYmVmMjExY2QxZTAyMjhmMzkwMjllYzVjODA3YTlmNWIxMWY0ZS5qcGc=', label: 'VBX 6YR — Shelter' } },

  // OCTOBER 2018 — ADE
  { date: '2018-10-20', dateLabel: '20.10.18', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'Shelter; VBX ADE', soldOut: true,
    lineup: ['Praslesh', 'Raresh', 'Praslea', 'Fumiya Tanaka', 'Francesco Del Garda', 'Ferro'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMDY0YWQyYWM2M2JlNWJlM2ZlOGZjYjc2NmVhZjM3MjQ1Yzc3MjcyMi5qcGc=', label: 'Shelter; VBX ADE — Shelter' } },
  { date: '2018-10-20', dateLabel: '20.10.18', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX ADE Afterhours', soldOut: true,
    lineup: ['Dyed Soundorom', 'Voigtmann', 'Max Vaahs', 'Makcim', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZWRkNDIxMTU3MmQzZTJkNzg2ZjAyMDMyOTNjZTdlNzdmOWUyNzFhYy5qcGc=', label: 'VBX ADE Afterhours — Bret' } },
  { date: '2018-10-19', dateLabel: '19.10.18', day: 'FRI', venue: 'WAREHOUSE ELEMENTENSTRAAT', city: 'Amsterdam', title: 'VBX x FRRC ADE', soldOut: true, pick: true,
    blurb: "VBX and Ricardo's FRRC lock arms for a very special edition during ADE at the industrial Warehouse Elementenstraat.",
    lineup: ['Ricardo Villalobos', 'Seth Troxler', 'Zip', 'Sonja Moonear', 'Steve Rachmad', 'Nicolas Lutz', 'Spokenn', 'Ferro', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vM2VlYWY1Mjg3NWUwZTcyZGNmMmE0MmZjNDIyZTY4MzUwOTI0MzI3Ny5qcGc=', label: 'VBX x FRRC ADE — Warehouse Elementenstraat' } },
  { date: '2018-10-18', dateLabel: '18.10.18', day: 'THU', venue: 'BRET', city: 'Amsterdam', title: 'VBX x tINI and the gang ADE', soldOut: true,
    lineup: ['tINI', 'Molly', 'Makcim', 'Pelle (NL)'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNDZmNzJjYjFjOGQ1NjhmNjk0MjIzODI2OWE2M2RiMWM1MjVhNWMyYi5qcGc=', label: 'VBX x tINI and the gang ADE — Bret' } },

  // SEPTEMBER 2018
  { date: '2018-09-30', dateLabel: '30.09.18', day: 'SUN', venue: 'IBIZA UNDERGROUND', city: 'Ibiza', title: 'Game Over presents VBX',
    lineup: ['Shonky', 'Spokenn', 'Ferro', 'Reiss', 'Smythy', 'Jamie Mannion'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOTk4ZTAxYmNjMDA1MTQ5YmNkMDQ4ZTNiMDViODcwNzI3YzM2MDdjZC5qcGc=', label: 'Game Over presents VBX — Ibiza Underground' } },
  { date: '2018-09-15', dateLabel: '15.09.18', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'Shelter; Rhadoo, Ferro',
    lineup: ['Rhadoo', 'Ferro'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNGMxMWU5NWViNDQxYThjMTAzYzBhMjI2M2JlOGQxYTJkZDFjNTVmNi5qcGc=', label: 'Shelter; Rhadoo, Ferro — Shelter' } },

  // AUGUST 2018
  { date: '2018-08-04', dateLabel: '04.08.18', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX Summerseries with Barac',
    lineup: ['Barac', 'Reiss', 'Frank Haag', 'Planet JM'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZDliMTdhNGQwMjZlZmU2OWRjNzNjZjY4YWNmNGIwYzRmMDExYmMyYi5qcGc=', label: 'VBX Summerseries with Barac — Bret' } },

  // JUNE 2018
  { date: '2018-06-23', dateLabel: '23.06.18', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX Summerseries with Sammy Dee',
    lineup: ['Sammy Dee', 'Ferro', 'Makcim', 'just Pete'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMGEwMmY3NTNkNzA2MmI1ZTk0YTIyM2ZjMzQ0MjA3ZTUwMTQ2ZmJjYy5qcGc=', label: 'VBX Summerseries with Sammy Dee — Bret' } },
  { date: '2018-06-02', dateLabel: '02.06.18', day: 'SAT', venue: 'SUGAR UNION', city: 'Netherlands', title: 'Planet Paradigm', soldOut: true, pick: true,
    blurb: 'VBX and Paradigm join forces to offer a high-quality, unconventional music program with Maayan Nidam, Efdemin, Rrose, Kas:st and many more.',
    lineup: ['Maayan Nidam', 'Francesco Del Garda', 'DJ Masda', 'Makcim', 'Frank Haag', 'Christoffer & Nicholas', 'Efdemin', 'Tama Sumo', 'Joe', 'Philou Louzolo', 'Samuel Deep', 'Jim Lok', 'stranger (NL)', 'Rrose', 'KAS:ST', 'Bleak', 'Serena Butler', 'Ferro', 'Amotik', 'UlsT'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMDc2NjlkZTY4M2E5MzE4ZDVlYmE5YzEzODNlZTRjNzNiNDI3NTc4ZS5qcGc=', label: 'Planet Paradigm — Sugar Union' } },

  // APRIL 2018
  { date: '2018-04-27', dateLabel: '27.04.18', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX Kingsday Afterparty',
    lineup: ['Zip', 'Reiss', 'Frank Haag', 'Kristina (UA)'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMjIyMGI5MjVmZDk5ODlmOTY1MWIyMmNlMGQ5YWNhOWVhYWI1N2IwMS5qcGc=', label: 'VBX Kingsday Afterparty — Shelter' } },
  { date: '2018-04-27', dateLabel: '27.04.18', day: 'FRI', venue: 'BRET', city: 'Amsterdam', title: 'VBX Kingsday Outdoor', pick: true,
    blurb: 'The VBX crew brings a killer lineup with tINI, Makcim and Dyed Soundorom, who will go back-to-back with Ferro.',
    lineup: ['tINI', 'Dyed Soundorom', 'Ferro', 'Makcim'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZGYyNGQxYjdlNjIyMzFjNmNjZmYyNGY2MGI2MDVkZjk3NGI3ZDY2Yi5qcGc=', label: 'VBX Kingsday Outdoor — Bret' } },

  // MARCH 2018
  { date: '2018-03-24', dateLabel: '24.03.18', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX 5YR',
    lineup: ['Margaret Dygas', 'Spokenn', 'Ferro', 'Reiss', 'Frank Haag'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMzRjOTk3YmQzNDEyNGNlODE3NWJlY2MxMDhiMmJhMTVmYTMxNzJlNy5qcGc=', label: 'VBX 5YR — Shelter' } },

  // JANUARY 2018
  { date: '2018-01-27', dateLabel: '27.01.18', day: 'SAT', venue: "A'DAM TOREN", city: 'Amsterdam', title: 'VBX 5YR Afterhours',
    lineup: ['Spokenn', 'Ferro', 'Reiss', 'Makcim', 'Giammarco Orsini', 'Julian Alexander'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZTkzOGQ2OTY4M2JhNzA1MzNkMmJlYjE3YjQ3YTAzZjAxOTllNTI0My5qcGc=', label: 'VBX 5YR Afterhours — A\'Dam Toren' } },
  { date: '2018-01-26', dateLabel: '26.01.18', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX 5YR', pick: true,
    blurb: 'For the first time in nearly five years, Ricardo Villalobos performs in an intimate Amsterdam club setting.',
    lineup: ['Ricardo Villalobos', 'Ferro', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNjhhYmIzZTEwY2Q5MjYwMjE0OWUzYTFlNWUzZjBhMDgzYzVlYjdmMS5qcGc=', label: 'VBX 5YR — Shelter' } },

  // DECEMBER 2017
  { date: '2017-12-09', dateLabel: '09.12.17', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX 5 Year Anniversary', soldOut: true, pick: true,
    blurb: 'The VBX crew celebrates its five-year anniversary at Shelter.',
    lineup: ['Ferro', 'Makcim', 'Frank Haag', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYjRiYmY3YWE0NzVjOTg4MTllYTQ4YjEzZjRmYzg4YzE0NDQzYWZiYi5qcGc=', label: 'VBX 5 Year Anniversary — Shelter' } },

  // OCTOBER 2017 — ADE
  { date: '2017-10-21', dateLabel: '21.10.17', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'Shelter; VBX ADE', soldOut: true,
    lineup: ['Zip', 'Praslesh', 'Raresh', 'Praslea', 'Ferro'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZWE5ZWZhMWY1YjYyNzg1YzdlNWMwZjk5YmU2MGFmNWE4YmIyZTZmYy5qcGc=', label: 'Shelter; VBX ADE — Shelter' } },
  { date: '2017-10-21', dateLabel: '21.10.17', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX ADE Afterhours', soldOut: true,
    lineup: ['Vlad Caia', 'Jan Krueger', 'Spokenn', 'Ferro', 'Reiss', 'Makcim', 'Frank Haag'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNTdhMTZiNzdiNzMwNTQ0MjQ0ZWU3MmJkZWJlYTQyNjU5OTdlZWRjOS5qcGc=', label: 'VBX ADE Afterhours — Bret' } },
  { date: '2017-10-19', dateLabel: '19.10.17', day: 'THU', venue: 'BRET', city: 'Amsterdam', title: 'VBX ADE', soldOut: true,
    lineup: ['Francesco Del Garda', 'Andrew James Gustav', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYTFiNGZhNWU1YzZkYTJhMTE0ZDQ2NjhhNjNlOGExOGJhYTE3OTJmMS5qcGc=', label: 'VBX ADE — Bret' } },

  // SEPTEMBER 2017
  { date: '2017-09-10', dateLabel: '10.09.17', day: 'SUN', venue: 'VILLAGE UNDERGROUND', city: 'London', title: 'Fuse x VBX', pick: true,
    blurb: 'Influential Amsterdam collective VBX partner with Fuse for a party at Village Underground.',
    lineup: ['Enzo Siragusa', 'Rossko', 'Ferro', 'Makcim'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYmZhMDBjZDQ3ZWU3ZGRhYTY4NWVkNmQ4MTdiYzdlYjMwYjc0NmMzMi5qcGc=', label: 'Fuse x VBX — Village Underground' } },

  // AUGUST 2017
  { date: '2017-08-05', dateLabel: '05.08.17', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX Summerseries',
    lineup: ['Zendid', 'Spokenn', 'Ferro', 'Reiss', 'Makcim'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZjJhYWExMDg4YWVlYzhiNzU1YjU1YzM1YjNjMGQ5ZjhmMWM1MTA2Ny5qcGc=', label: 'VBX Summerseries — Bret' } },

  // JULY 2017
  { date: '2017-07-22', dateLabel: '22.07.17', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX Summerseries',
    lineup: ['Digby', 'Ferro', 'Ingi Visions', 'Samuel Deep', 'Julian Alexander', 'Frank Haag'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vM2I5ZTA3NTA2MDY4NGZhM2ZmMTI4OTFmODNiYzY5NWIzOTI0NWM1Ni5qcGc=', label: 'VBX Summerseries — Bret' } },

  // JUNE 2017
  { date: '2017-06-24', dateLabel: '24.06.17', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX Summerseries', pick: true,
    blurb: "The first edition of VBX's summer trilogy at BRET will be a marathon, kicking on until midday (at the earliest).",
    lineup: ['Lamache', 'Makcim', 'Reiss', 'Herra'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vY2FjOTlkNzE5YTA5MTg4Y2JmMDdmYmJlMTQwNmIzNmI1NjJkNjM4Yi5qcGc=', label: 'VBX Summerseries — Bret' } },

  // MAY 2017
  { date: '2017-05-19', dateLabel: '19.05.17', day: 'FRI', venue: 'RENATE', city: 'Berlin', title: '510k Feat. VBX',
    lineup: ['Olga Korol', 'Randall M', 'XIII', 'Mihigh', 'Kid Chriss', 'Ferro', 'Makcim', 'Avos', 'Ian Blevins', 'Sebastian Voigt', 'Michal Zietara'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOWUwYTljYWQ3MjEzZjM4N2QzNTZiMGJmMDZjZmJlM2RkNmMxNTMxNC5qcGc=', label: '510k Feat. VBX — Renate' } },

  // APRIL 2017
  { date: '2017-04-27', dateLabel: '27.04.17', day: 'THU', venue: 'BRET', city: 'Amsterdam', title: 'VBX Kingsday',
    lineup: ['DeWalta', 'Spokenn', 'Ferro', 'Frank Haag'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYjZlODcxNzc2MWMxNjI1OGRjZWFlZmZmYjk1YTI2Njc1YzY4ZWVjOS5qcGc=', label: 'VBX Kingsday — Bret' } },

  // MARCH 2017
  { date: '2017-03-17', dateLabel: '17.03.17', day: 'FRI', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX with tINI + Ferro + Makcim',
    lineup: ['tINI', 'Ferro', 'Makcim'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZTAwN2JiY2Y2MWU5ZGJlOWJmNjRiZGVkMzlhYmMyODRmNDc4N2M0Yi5qcGc=', label: 'VBX with tINI + Ferro + Makcim — Shelter' } },

  // JANUARY 2017
  { date: '2017-01-29', dateLabel: '29.01.17', day: 'SUN', venue: 'BRET', city: 'Amsterdam', title: 'Slapfunk Afterhours',
    lineup: ['Ferro', 'Levi Verspeek', 'Makcim', 'Samuel Deep', 'William Caycedo'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vODVmN2M5MzU5MGUwZjQzYzgxYTA4YTFlNjdhMTY5Nzk1NDUyMDE2Yi5qcGc=', label: 'Slapfunk Afterhours — Bret' } },

  // DECEMBER 2016
  { date: '2016-12-10', dateLabel: '10.12.16', day: 'SAT', venue: 'SHELTER', city: 'Amsterdam', title: 'VBX with Raresh Spokenn',
    lineup: ['Raresh', 'Spokenn', 'Ferro', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZTVmYzMyODViZTYzNGM1ZjAxOGZmM2IzNDg5MDdjZWI3Mjc1YTRjYi5qcGc=', label: 'VBX with Raresh Spokenn — Shelter' } },

  // OCTOBER 2016 — ADE
  { date: '2016-10-22', dateLabel: '22.10.16', day: 'SAT', venue: 'BRET', city: 'Amsterdam', title: 'VBX x Fuse — Afterhours',
    lineup: ['Archie Hamilton', 'Enzo Siragusa', 'Ferro', 'Makcim', 'Rossko'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZDFhZDhlMWYyNTM4MTM1MWM1ZjRjMWMzMWUxZjhkNTBjZjhmMTE3NC5qcGc=', label: 'VBX x Fuse — Afterhours — Bret' } },
  { date: '2016-10-20', dateLabel: '20.10.16', day: 'THU', venue: 'BRET', city: 'Amsterdam', title: 'VBX x Loud-Contact',
    lineup: ['Treatment', 'Francesco Del Garda', 'Vera', 'Spokenn', 'Ferro', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYmZmNTY0ZGI0ZGVlNTc1N2JhYTFlZWZiNjY5NGNiM2FhZjIwNmNkNS5qcGc=', label: 'VBX x Loud-Contact — Bret' } },

  // AUGUST 2016
  { date: '2016-08-12', dateLabel: '12.08.16', day: 'FRI', venue: 'PARADIGM', city: 'Netherlands', title: 'Paradigm Festival', soldOut: true,
    lineup: ['Sonja Moonear', 'Spokenn', 'Makcim', 'Frank Haag'] },

  // MAY 2016
  { date: '2016-05-28', dateLabel: '28.05.16', day: 'SAT', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: 'VBX at Cruquiusgilde',
    lineup: ['Spokenn', 'Ferro', 'Ingi Visions', 'Samuel Deep', 'Julian Alexander', 'Herra'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vM2QwMDg5MTMxNThhZGY0NTRjMGI4NDM4N2M1NDliODRjYWZkOWUxNC5qcGc=', label: 'VBX at Cruquiusgilde — Cruquiusgilde' } },

  // FEBRUARY 2016
  { date: '2016-02-28', dateLabel: '28.02.16', day: 'SUN', venue: 'WAREHOUSE ELEMENTENSTRAAT', city: 'Amsterdam', title: 'Hyte x Fuse Carry-On (12hr)',
    lineup: ['Ricardo Villalobos', 'Apollonia', 'Enzo Siragusa', 'Ion Ludwig', 'Seb Zito', 'Ferro', 'Umho'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNjE2ZWEzYTY2MDZmYTU5YmU1MTYzMDkzMzRlZTZiYmI1NTdjZTY4Yi5qcGc=', label: 'Hyte x Fuse Carry-On (12hr) — Warehouse Elementenstraat' } },

  // JANUARY 2016
  { date: '2016-01-01', dateLabel: '01.01.16', day: 'FRI', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: 'VBX — NYD',
    lineup: ['Molly', 'Makcim', 'Ferro', 'Herra'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZWFiNjIyMDVlZDM1ZWZhOTVjOGY3OGFhZTM3OTJkYWIwZTk5M2FmNS5qcGc=', label: 'VBX — NYD — Cruquiusgilde' } },

  // DECEMBER 2015
  { date: '2015-12-31', dateLabel: '31.12.15', day: 'THU', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: 'VBX x Slapfunk — NYE',
    lineup: ['Times are Ruff', 'Samuel Deep', 'Julian Alexander', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNjBkNDVhNmIwYjMxNTVhODJmZGNjZWQxN2Q2Mzg0Yjc3YTI4YjY2YS5qcGc=', label: 'VBX x Slapfunk — NYE — Cruquiusgilde' } },

  // NOVEMBER 2015
  { date: '2015-11-27', dateLabel: '27.11.15', day: 'FRI', venue: 'CLOSURE', city: 'Amsterdam', title: 'VBX with Tini + Makcim',
    lineup: ['tINI', 'Makcim'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYzdhNTdjYmNiNjhkNGFiMzIyMmQxZDMzOTVlNjU2NDRkZGFkMGE4Mi5qcGc=', label: 'VBX with Tini + Makcim — Closure' } },

  // OCTOBER 2015 — ADE
  { date: '2015-10-17', dateLabel: '17.10.15', day: 'SAT', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: 'VBX ADE x What', soldOut: true,
    lineup: ['Janina', 'Eli Verveine', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vY2ViZmRkMzE5YzBkYWUzZWRhMmFmNjJiNDkzYmQ0ZWI1NTA5OWZhOS5qcGc=', label: 'VBX ADE x What — Cruquiusgilde' } },
  { date: '2015-10-16', dateLabel: '16.10.15', day: 'FRI', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: 'VBX ADE Afterhour', soldOut: true,
    lineup: ['Carlos Valdes', 'Terje Bakke', 'Avos'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMTYzOGQzMGUxOTkxNDQ4MTZjNWIzZjIwYTdjZTMxNmQ5MDBjZTMxZS5qcGc=', label: 'VBX ADE Afterhour — Cruquiusgilde' } },
  { date: '2015-10-15', dateLabel: '15.10.15', day: 'THU', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: 'VBX ADE x Fuse', soldOut: true,
    lineup: ['DeWalta', 'Enzo Siragusa', 'Seb Zito', 'Ferro', 'Rossko', 'Archie Hamilton', 'Frank Haag'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vN2RhMWNkYTU1ODdiMzNkMDM0MWRkMWY3NjUxYzVjYjIxNzk4NmQ4Mi5qcGc=', label: 'VBX ADE x Fuse — Cruquiusgilde' } },

  // AUGUST 2015
  { date: '2015-08-30', dateLabel: '30.08.15', day: 'SUN', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: 'VBX 3yrs Anniversary Part 2', soldOut: true,
    lineup: ['Alex Picone', 'Makcim', 'Ferro', 'Frank Haag'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNDE2ZTQ5NTc1YjcwMjljZmQwNTI1ZjlhNzE1YzcwOGU3Y2IzMjJhMy5qcGc=', label: 'VBX 3yrs Anniversary Part 2 — Cruquiusgilde' } },
  { date: '2015-08-29', dateLabel: '29.08.15', day: 'SAT', venue: 'CLOSURE', city: 'Amsterdam', title: 'VBX 3yrs Anniversary Part 1', soldOut: true,
    lineup: ['Fred P', 'The Mole', 'Tettero'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMjA0NmQ2ODNhOTMxZDM5NDYyNWFiYmNmYThiYTc5YzI0NjUwMGMyNi5qcGc=', label: 'VBX 3yrs Anniversary Part 1 — Closure' } },

  // JULY 2015
  { date: '2015-07-26', dateLabel: '26.07.15', day: 'SUN', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: 'VBX x Summer Series Matinee Part 2',
    lineup: ['Francesco Del Garda', 'Avos'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNzBmMGI4NzYwZTM3MGI2NDE0ODkwZTczNjQwNDk0ZTc1OWQ3MzBkMC5qcGc=', label: 'VBX x Summer Series Matinee Part 2 — Cruquiusgilde' } },

  // JUNE 2015
  { date: '2015-06-28', dateLabel: '28.06.15', day: 'SUN', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: 'VBX x Summer Series Matinee 15hrs',
    lineup: ['Evan Baggs', 'Terje Bakke', 'Reiss', 'Herra', 'Jamie Lie A Kwie'] },

  // OCTOBER 2014 — ADE
  { date: '2014-10-19', dateLabel: '19.10.14', day: 'SUN', venue: 'TOLHUISTUIN', city: 'Amsterdam', title: "ADE '14: VBX x Slapfunk x Natives", soldOut: true,
    lineup: ['The Mole', 'Mr. Ties', 'Dungeon Meat', 'Djebali', 'Lazare Hoche', 'Beesmunt Soundsystem', 'Samuel Deep', 'Ferro', 'Malin Genie', 'Anil Aras', 'Tettero', 'Larry De Kat', 'Guy Gravier'] },
  { date: '2014-10-18', dateLabel: '18.10.14', day: 'SAT', venue: 'CRUQUIUSGILDE', city: 'Amsterdam', title: '?What?..? at ADE', soldOut: true,
    lineup: ['Onur Özer', 'DeWalta', 'Reiss'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNmQ0YzIzZDg3NGE2YTY4MWQwMmQ2OTA0YzEwMTYyYzY1MmM4N2NjOC5qcGc=', label: '?What?..? at ADE — Cruquiusgilde' } },
  { date: '2014-10-16', dateLabel: '16.10.14', day: 'THU', venue: 'SUGAR FACTORY', city: 'Amsterdam', title: "ADE '14: VBX x Surefire Agency", soldOut: true,
    lineup: ['Addison Groove', 'Peverelist', 'Livity Sound', 'Appleblim', 'Second Storey'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOTdmYTYwYmIzYWIzOWQwZDI4MzhlNmVhMjQ2OTNjYmEyMTViZjc0Mi5qcGc=', label: 'ADE \'14: VBX x Surefire Agency — Sugar Factory' } },

  // AUGUST 2014
  { date: '2014-08-23', dateLabel: '23.08.14', day: 'SAT', venue: 'CANVAS', city: 'Amsterdam', title: 'VBX — Spectrum',
    lineup: ['Murat Tepeli', 'Tettero'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vMTIzZGZjMTM3YTZmMGU5Yjk5N2I0MjU3ODMwYWMwMzE1Yjk3YjA1Yi5qcGc=', label: 'VBX — Spectrum — Canvas' } },

  // APRIL 2014
  { date: '2014-04-19', dateLabel: '19.04.14', day: 'SAT', venue: 'TOREN', city: 'Amsterdam', title: 'VBX — Spectrum',
    lineup: ['Boris Werner', 'Homework', 'Awanto 3', 'Maxi Mill', 'Tettero'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vOTI2ZjkwZWNkYjMwNTVjZTAxOWU2MzQ4ZmI5OWU3MjU5NzExNjc0My5qcGc=', label: 'VBX — Spectrum — Toren' } },

  // MARCH 2014
  { date: '2014-03-22', dateLabel: '22.03.14', day: 'SAT', venue: 'CHICAGO SOCIAL CLUB', city: 'Amsterdam', title: 'VBX — Spectrum with Linkwood',
    lineup: ['Linkwood', 'Alex Salvador', 'Tettero', 'Samuel Deep', 'Larry De Kat'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vNzFjZjc3YzFjNGJjNjc3ZGRjYjg2Y2YwYzEyYThmZjhhZTA0MDgwYy5qcGc=', label: 'VBX — Spectrum with Linkwood — Chicago Social Club' } },
  { date: '2014-03-08', dateLabel: '08.03.14', day: 'SAT', venue: 'DOKA', city: 'Amsterdam', title: 'VBX — Current with Terje Bakke',
    lineup: ['Terje Bakke', 'Ferro', 'Avos'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vM2MxMDM1N2VkMjVhNDNjMWIzNjQ1YjQ4ZTBjODJmNTg5ZmE0OWE4OS5qcGc=', label: 'VBX — Current with Terje Bakke — Doka' } },

  // FEBRUARY 2014
  { date: '2014-02-22', dateLabel: '22.02.14', day: 'SAT', venue: 'CHICAGO SOCIAL CLUB', city: 'Amsterdam', title: 'VBX — Spectrum with FCL',
    lineup: ['FCL', 'Tettero'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYTA0OWJkZGZiM2VhZjk1YTEyODQwZDI2OTQ5NDdmMGYxOTYyNzdkNi5qcGc=', label: 'VBX — Spectrum with FCL — Chicago Social Club' } },
  { date: '2014-02-14', dateLabel: '14.02.14', day: 'FRI', venue: 'STUDIO 80', city: 'Amsterdam', title: 'VBX — Workit with Dance Mania',
    lineup: ['DJ Funk', 'Parris Mitchell', 'Reiss', 'Tettero'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZDU4YmMxODM4NzVlYWE2MTdlOWJkNGU1N2NjMjE0MzkxMjQ3ODAwNC5qcGc=', label: 'VBX — Workit with Dance Mania — Studio 80' } },

  // JANUARY 2014
  { date: '2014-01-25', dateLabel: '25.01.14', day: 'SAT', venue: 'CHICAGO SOCIAL CLUB', city: 'Amsterdam', title: 'Spectrum feat. Alden Tyrell',
    lineup: ['Alden Tyrell', 'Cinnaman', 'Tettero'] },

  // DECEMBER 2013
  { date: '2013-12-28', dateLabel: '28.12.13', day: 'SAT', venue: 'CHICAGO SOCIAL CLUB', city: 'Amsterdam', title: 'Spectrum Feat. Funkineven',
    lineup: ['FunkinEven', 'Tettero', 'Jeebs'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vZTFhNTgyNTJlMWJkMDMwYjY0MmRjOTdkNWIyNzYxNTc3OWFhMTFmNi5qcGc=', label: 'Spectrum Feat. Funkineven — Chicago Social Club' } },

  // NOVEMBER 2013
  { date: '2013-11-28', dateLabel: '28.11.13', day: 'THU', venue: 'PROOST!', city: 'Netherlands', title: 'Zuurstof',
    lineup: ['Tettero', 'Tapesh', 'Cees'] },

  // OCTOBER 2013
  { date: '2013-10-19', dateLabel: '19.10.13', day: 'SAT', venue: 'STUDIO/K', city: 'Amsterdam', title: 'Cartel & VBX ADE Night Festival', soldOut: true,
    lineup: ['Tyree Cooper', 'Mark E', 'Point G', 'Hold Youth', 'Molly', 'De Sluwe Vos', 'Samuel Deep', 'Makcim', 'Ferro', 'Steven Pieters'],
    image: { src: 'https://imgproxy.ra.co/_/quality:66/aHR0cHM6Ly9pbWFnZXMucmEuY28vYjJiM2E1YTdlMjE2NWRjODIzYzM0Mzg5ZGY1ODViN2RkOWRkY2UzNy5qcGc=', label: 'Cartel & VBX ADE Night Festival — Studio/K' } },
];

const VENUES = ['BRET', 'SHELTER', 'LOFI', 'TILLATEC', 'ISO', 'SKATECAFE', 'FABRIC', 'UPLOAD', 'PARADIGM', 'SUNNY SIDE', 'UNUM', 'ZT HOTEL · WOLF CLUB', 'THE UPLOAD CLUB', 'GALDERSE MEREN'];

const SOCIAL = {
  instagram: { handle: '@vbx.nu',  url: 'https://instagram.com/vbx.nu' },
  soundcloud:{ handle: 'vbx-nu',   url: 'https://soundcloud.com/vbx-nu' },
  telegram:  { handle: 'Friends & Crew Telegram', url: '#' },
  linktree:  { handle: 'linktr.ee/vbx.nu', url: 'https://linktr.ee/vbx.nu' },
  email:     { label: 'hello@vbx.nu', url: 'mailto:hello@vbx.nu' },
};

Object.assign(window, { UPCOMING, ARCHIVE, VENUES, SOCIAL });
