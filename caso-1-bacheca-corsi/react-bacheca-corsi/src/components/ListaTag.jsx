function ListaTag({ tag = [] }) {
  // Non mostriamo la lista vuota se il corso non ha etichette
  if (tag.length === 0) {
    return null
  }

  return (
    <ul className="dettagli">
      {tag.map((etichetta) => (
        <li key={etichetta}>{etichetta}</li>
      ))}
    </ul>
  )
}

export default ListaTag
