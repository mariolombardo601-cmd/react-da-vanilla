function Header({ titolo, sottotitolo }) {
  return (
    <header className="intestazione">
      <h1>{titolo}</h1>
      <h2>{sottotitolo}</h2>
    </header>
  )
}

export default Header
