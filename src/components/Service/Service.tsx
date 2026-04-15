import './Service.css'

type Variant = 'grid' | 'chevrons' | 'square'

type ServiceProps = {
  title: string
  description: string
  price: string
  tag?: string
  variant?: Variant
}

export default function Service({
  title,
  description,
  price,
  tag,
  variant = 'square',
}: ServiceProps) {
  return (
    <article className="service glass-card">
      <div className="service__body">
        <div className="service__icon" aria-hidden="true">
          {variant === 'grid' && (
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="4" width="8" height="7" rx="1" />
              <rect x="13" y="4" width="8" height="7" rx="1" />
              <rect x="3" y="13" width="8" height="7" rx="1" />
              <rect x="13" y="13" width="8" height="7" rx="1" />
            </svg>
          )}
          {variant === 'chevrons' && (
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 8l5 4-5 4" />
              <path d="M12 8l5 4-5 4" />
            </svg>
          )}
          {variant === 'square' && (
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="6" y="6" width="12" height="12" rx="2" />
              <circle cx="12" cy="12" r="1" />
            </svg>
          )}
        </div>

        <h3 className="service__title">{title}</h3>
        <p className="service__desc">{description}</p>
      </div>

      <div className="service__footer">
        <span className="service__price">{price}</span>
        {tag && <span className="service__tag">{tag}</span>}
      </div>
    </article>
  )
}
