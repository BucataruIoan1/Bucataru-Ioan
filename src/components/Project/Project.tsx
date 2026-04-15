import './Project.css'

type ProjectProps = {
  title: string
  description: string
  href: string
  imageSrc?: string
  imageAlt?: string
  imageMode?: 'cover' | 'contain'
  status?: string
  tags?: string[]
}

export default function Project({
  title,
  description,
  href,
  imageSrc,
  imageAlt,
  imageMode = 'cover',
  status,
  tags = [],
}: ProjectProps) {
  const isExternal = href.startsWith('http://') || href.startsWith('https://')

  return (
    <article className="project glass-card">
      <div
        className={`project__media${imageMode === 'contain' ? ' project__media--contain' : ''}`}
        aria-hidden={imageSrc ? undefined : 'true'}
      >
        {imageSrc ? (
          <img
            className={`project__image${imageMode === 'contain' ? ' project__image--contain' : ''}`}
            src={imageSrc}
            alt={imageAlt ?? title}
            loading="lazy"
          />
        ) : (
          <div className="project__imagePlaceholder">
            <span className="project__imagePlaceholderText">
              {title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      <div className="project__top">
        <div className="project__thumb" aria-hidden="true">
          <span className="project__thumbText">{title.slice(0, 2).toUpperCase()}</span>
        </div>

        <div className="project__header">
          <h3 className="project__title">{title}</h3>
          {status && <span className="project__status">{status}</span>}
        </div>
      </div>

      <p className="project__desc">{description}</p>

      {tags.length > 0 && (
        <ul className="project__tags" aria-label="Project tech tags">
          {tags.map((tag) => (
            <li key={tag} className="project__tag">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="project__footer">
        <a
          className="project__link"
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noreferrer' : undefined}
        >
          View Project
          <span className="project__arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </article>
  )
}
