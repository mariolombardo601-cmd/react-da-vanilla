export const films = [
  {
    id: 1,
    titolo: 'La città incantata',
    regista: 'Hayao Miyazaki',
    sala: 1,
    durata: 125,
    orari: ['16:30', '19:00', '21:30'],
    postiDisponibili: 50,
    vm14: false,
  },
  {
    id: 2,
    titolo: 'Il sesto senso',
    regista: 'M. Night Shyamalan',
    sala: 2,
    durata: 107,
    orari: ['20:00', '22:15'],
    postiDisponibili: 6,
    vm14: true,
  },
  {
    id: 3,
    titolo: 'Ritorno al futuro',
    regista: 'Robert Zemeckis',
    sala: 1,
    durata: 116,
    orari: ['18:00'],
    postiDisponibili: 0,
    vm14: false,
  },
  {
    id: 4,
    titolo: 'Alien',
    regista: 'Ridley Scott',
    sala: 3,
    durata: 117,
    orari: ['21:00', '23:00'],
    postiDisponibili: 40,
    vm14: true,
  },
]

// Raggruppa i film per coppia sala-orario e restituisce solo le sovrapposizioni
export function trovaConflittiOrari(elencoFilm) {
  const mappaProiezioni = {}

  elencoFilm.forEach((film) => {
    film.orari.forEach((orario) => {
      const chiave = `${film.sala}-${orario}`

      if (!mappaProiezioni[chiave]) {
        mappaProiezioni[chiave] = {
          sala: film.sala,
          orario,
          titoli: [],
        }
      }

      if (!mappaProiezioni[chiave].titoli.includes(film.titolo)) {
        mappaProiezioni[chiave].titoli.push(film.titolo)
      }
    })
  })

  return Object.values(mappaProiezioni).filter(
    (proiezione) => proiezione.titoli.length > 1,
  )
}
