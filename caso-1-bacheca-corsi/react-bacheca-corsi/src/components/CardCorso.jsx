import ListaTag from './ListaTag.jsx'

function CardCorso({ titolo, autore, tag = [], prezzo, novita = false }) {
  // È gratis se il prezzo manca oppure è minore o uguale a 0
  const eGratis = prezzo == null || prezzo <= 0

  return (
    <article className="card-corso">
      {Boolean(novita) && <span className="badge-nuovo">Nuovo</span>}
      <h2>{titolo}</h2>
      <p className="docente">con {autore}</p>
      <ListaTag tag={tag} />
      {eGratis ? (
        <p className="prezzo prezzo-gratis">Gratis</p>
      ) : (
        <p className="prezzo">{prezzo} €</p>
      )}
    </article>
  )
}

export default CardCorso
