function LinkButton({ label, url, icon }) {
  const isSpriteIcon = icon.startsWith('/icons.svg#')

  return (
    <a className="link-button" href={url} target="_blank" rel="noreferrer">
      {isSpriteIcon ? (
        <svg
          className="button-icon sprite-icon"
          role="presentation"
          aria-hidden="true"
        >
          <use href={icon}></use>
        </svg>
      ) : (
        <img className="button-icon" src={icon} alt="" />
      )}
      {label}
    </a>
  )
}

export default LinkButton
