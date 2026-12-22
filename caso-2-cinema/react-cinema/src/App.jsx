import Header from './components/Header.jsx'
import FilmGrid from './components/FilmGrid.jsx'
import Footer from './components/Footer.jsx'
import { films, trovaConflittiOrari } from './dati/films.js'

function App() {
  const conflitti = trovaConflittiOrari(films)

  return (
    <>
      <Header
        titolo="Il cinema di quartiere"
        sottotitolo="La programmazione di stasera"
      />

      {conflitti.length > 0 && (
        <section className="avviso-conflitti" role="alert">
          <h2>Conflitti di programmazione</h2>
          <ul>
            {conflitti.map((conflitto) => (
              <li key={`${conflitto.sala}-${conflitto.orario}`}>
                Sala {conflitto.sala} alle {conflitto.orario}:{' '}
                {conflitto.titoli.join(', ')}
              </li>
            ))}
          </ul>
        </section>
      )}

      <FilmGrid elencoFilm={films} />

      <Footer testo="Biglietto intero 8 €, ridotto 6 €. Il martedì tutti i film a 5 €." />
    </>
  )
}

export default App
