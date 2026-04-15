import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" aria-label="Footer">
      <div className="footer__container">
        <span className="footer__brand" aria-label="IoanB">
          <span className="footer__brandText">IoanB.</span>
          <span className="footer__brandCaret" aria-hidden="true">
            _
          </span>
        </span>
        <span className="footer__copy">
          © {new Date().getFullYear()} Ioan Bucataru. Toate drepturile rezervate.
        </span>
      </div>
    </footer>
  )
}
