import './HomePage.css'

export default function HomePage() {
  return (
    <section id="home" className="hero">
      <div className="hero__background" aria-hidden="true" />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__title">IOAN BUCATARU</h1>
        <p className="hero__subtitle">FULL-STACK SOFTWARE ENGINEER</p>
      </div>

      <a className="hero__scroll" href="#expertise" aria-label="Scroll down">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  )
}
