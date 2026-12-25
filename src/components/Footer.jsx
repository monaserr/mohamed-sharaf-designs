/* Original footer from the Mohamed Sharaf Designs artifact — colon motif,
   big "let's design your space →" and pill links — completed in the same
   identity: section nav, social/GitHub/LinkedIn pills, copyright and the
   Powered by MNX credit in the fine-print row. */
export default function Footer() {
  return (
    <footer id="contact">
      <div className="colon rv"><i></i><i></i></div>
      <p className="big rv">let’s design<br />
        <a href="https://www.instagram.com/mohamedsharaf_designs" target="_blank" rel="noopener">your space →</a>
      </p>
      <nav className="foot-nav rv" aria-label="Footer">
        <a href="#projects">: projects</a>
        <a href="#studio">: studio</a>
        <a href="#services">: services</a>
        <a href="#top">: back to top ↑</a>
      </nav>
      <div className="links">
        <a className="pill" href="https://www.instagram.com/mohamedsharaf_designs" target="_blank" rel="noopener">instagram <span className="arr">→</span></a>
        <a className="pill" href="https://www.behance.net/mohamedsharf9" target="_blank" rel="noopener">behance <span className="arr">→</span></a>
        <a className="pill" href="https://github.com/monaserr" target="_blank" rel="noopener">github <span className="arr">→</span></a>
        <a className="pill" href="https://www.linkedin.com/in/mohamed-nasser-9588a533b" target="_blank" rel="noopener">linkedin <span className="arr">→</span></a>
      </div>
      <div className="fine">
        <span>© {new Date().getFullYear()} sharaf: — mohamed sharaf designs</span>
        <span>interior design &amp; visualization · egypt</span>
        <a href="https://www.linkedin.com/in/mohamed-nasser-9588a533b" target="_blank" rel="noreferrer">Powered by MNX</a>
      </div>
    </footer>
  )
}
