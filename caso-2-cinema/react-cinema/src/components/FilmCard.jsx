function FilmCard({
  titolo,
  regista,
  sala,
  durata,
  orari = [],
  postiDisponibili = 0,
  vm14 = false,
}) {
  return (
    <article className="card-film">
      <div className="titolo-film">
        <h2>{titolo}</h2>
        {vm14 === true && <span className="badge-vietato">VM14</span>}
      </div>

      <p className="regista">di {regista}</p>
      <div className="info-sala">
        <span className="info-dettaglio">Sala {sala}</span>
        <span className="info-dettaglio">{durata} minuti</span>
      </div>

      <ul className="orari">
        {orari.map((orario) => (
          <li className="orario" key={orario}>
            {orario}
          </li>
        ))}
      </ul>

      {/* Condizioni booleane esplicite per evitare che React stampi 0 nella pagina */}
      {postiDisponibili === 0 && (
        <p className="avviso-posti esaurito">Sold out</p>
      )}
      {postiDisponibili > 0 && postiDisponibili <= 10 && (
        <p className="avviso-posti">Ultimi {postiDisponibili} posti!</p>
      )}
    </article>
  )
}

export default FilmCard
