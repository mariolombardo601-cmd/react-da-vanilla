import LinkButton from './LinkButton.jsx'

function LinkSection({ icon, title, text, links = [] }) {
  return (
    <div className="link-section">
      <svg className="icon" role="presentation" aria-hidden="true">
        <use href={icon}></use>
      </svg>
      <h2>{title}</h2>
      <p>{text}</p>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <LinkButton
              label={link.label}
              url={link.url}
              icon={link.icon}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default LinkSection
