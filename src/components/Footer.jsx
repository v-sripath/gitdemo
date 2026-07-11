export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Notewell Technology Solutions · notewellsystems.com</span>
        <nav className="footer-nav">
          <a href="#about">About</a>
          <a href="#services">What We Do</a>
          <a href="#case-study">Case Study</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  )
}
