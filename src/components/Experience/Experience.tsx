import './Experience.css'

type ExperienceProps = {
  role: string
  company: string
  period: string
  location: string
  description: string
  skills: string[]
}

export default function Experience({
  role,
  company,
  period,
  location,
  description,
  skills,
}: ExperienceProps) {
  return (
    <article className="experience glass-card">
      <div className="experience__top">
        <div className="experience__titleBlock">
          <h3 className="experience__role">{role}</h3>
          <p className="experience__company">@ {company}</p>
        </div>
        <div className="experience__meta">
          <p className="experience__period">{period}</p>
          <p className="experience__location">{location}</p>
        </div>
      </div>

      <p className="experience__desc">{description}</p>

      <ul className="experience__skills" aria-label="Skills used">
        {skills.map((skill) => (
          <li key={skill} className="experience__skill">
            {skill}
          </li>
        ))}
      </ul>
    </article>
  )
}
