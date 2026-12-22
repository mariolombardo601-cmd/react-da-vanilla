import CardCorso from './CardCorso.jsx'

function GrigliaCorsi({ elencoCorsi = [] }) {
  return (
    <main className="griglia-corsi">
      {elencoCorsi.map((corso) => (
        <CardCorso
          key={corso.id}
          titolo={corso.titolo}
          autore={corso.autore}
          tag={corso.tag}
          prezzo={corso.prezzo}
          novita={corso.novita}
        />
      ))}
    </main>
  )
}

export default GrigliaCorsi
