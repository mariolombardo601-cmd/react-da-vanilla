import { sections } from '../data/sections.js'
import LinkSection from './LinkSection.jsx'

function NextSteps() {
  return (
    <section id="next-steps">
      {sections.map((section) => (
        <LinkSection
          key={section.title}
          icon={section.icon}
          title={section.title}
          text={section.text}
          links={section.links}
        />
      ))}
    </section>
  )
}

export default NextSteps
