import './Collaborations.css'

const EMAIL = 'bucataruioan1@gmail.com'
const PHONE = '+40 749 497 657'

export default function Collaborations() {
  return (
    <section id="contact" className="collaborations" aria-label="Collaborations">
      <div className="collaborations__container">
        <h2 className="collaborations__heading">
          <span className="collaborations__headingMuted">Available for</span>{' '}
          <span className="collaborations__headingPrimary">Collaboration</span>
        </h2>

        <p className="collaborations__subtitle">
          Have an interesting project? Send me a message and let&apos;s talk!
        </p>

        <div className="collaborations__cards">
          <a className="collaborations__card glass-card" href={`mailto:${EMAIL}`}>
            <span className="collaborations__cardIcon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16v12H4z" />
                <path d="M4 7l8 6 8-6" />
              </svg>
            </span>
            <span className="collaborations__cardText">{EMAIL}</span>
          </a>

          <a className="collaborations__card glass-card" href={`tel:${PHONE.replace(/\s+/g, '')}`}>
            <span className="collaborations__cardIcon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92V20a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 4.18 2 2 0 0 1 4 2h3.09a2 2 0 0 1 2 1.72c.12.86.32 1.7.6 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.15a2 2 0 0 1 2.11-.45c.8.28 1.64.48 2.5.6a2 2 0 0 1 1.72 2.01Z" />
              </svg>
            </span>
            <span className="collaborations__cardText">{PHONE}</span>
          </a>
        </div>

        <div className="collaborations__location">
          <span className="collaborations__locationIcon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21s7-4.35 7-11a7 7 0 0 0-14 0c0 6.65 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>
          <span>Iași, Romania</span>
        </div>

        <div className="collaborations__links">
          <a
            className="collaborations__link"
            href="https://www.linkedin.com/in/ioan-bucataru-012644233/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="collaborations__link"
            href="https://github.com/BucataruIoan1?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
