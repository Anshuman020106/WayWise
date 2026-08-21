import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="text-label-md footer__brand">WayWise</span>
        <span className="text-body-sm footer__copy">© 2024 WayWise. Effortless Exploration.</span>
        <div className="footer__links">
          <a href="#" className="text-body-sm footer__link">Privacy</a>
          <a href="#" className="text-body-sm footer__link">Terms</a>
          <a href="#" className="text-body-sm footer__link">Support</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
