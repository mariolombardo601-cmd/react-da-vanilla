import FilmCard from './FilmCard.jsx'

function FilmGrid({ elencoFilm = [] }) {
  return (
    <main className="elenco-film">
      {elencoFilm.map((film) => (
        <FilmCard
          key={film.id}
          titolo={film.titolo}
          regista={film.regista}
          sala={film.sala}
          durata={film.durata}
          orari={film.orari}
          postiDisponibili={film.postiDisponibili}
          vm14={film.vm14}
        />
      ))}
    </main>
  )
}

export default FilmGrid
