import { useEffect, useRef, useState } from 'react'
import Footer from './components/Footer.jsx'

/* Faithful React conversion of the original Mohamed Sharaf Designs artifact
   (~/workspace/ts-spaces/mohamed-sharaf-designs/index.html) — same structure,
   class names, copy, colours, Jost typography and imagery. The original
   vanilla JS (theme, menu, projects, lightbox, parallax, reveal, cursor)
   is ported to React state/effects below. */

/* projects — ratio is each image's real width/height, so every card
   is sized to its picture and resizes when the picture changes */
const PROJECTS = [
  { name: 'living area', meta: '2026 · contemporary minimal luxury', imgs: ['assets/living-4.jpg', 'assets/living-3.jpg'], ratios: ['1280/1600', '1280/1600'], alt: 'Living Area interior by Mohamed Sharaf' },
  { name: 'modern bedroom', meta: '2026 · calm & elegant', imgs: ['assets/bedroom-3.jpg', 'assets/bedroom-1.jpg'], ratios: ['1280/1600', '1195/1600'], alt: 'Contemporary modern bedroom by Mohamed Sharaf' },
  { name: 'girl bedroom', meta: '2026 · poland', imgs: ['assets/girl-1.jpg', 'assets/girl-2.jpg'], ratios: ['1440/1600', '1440/1600'], alt: 'Girl Bedroom in pastel tones by Mohamed Sharaf' },
  { name: "artist's music lounge", meta: '2026 · 3ds max · corona', imgs: ['assets/lounge-1.jpg', 'assets/lounge-2.jpg'], ratios: ['1360/1600', '1360/1600'], alt: "Artist's Music Lounge by Mohamed Sharaf" },
  { name: 'black living & kitchen', meta: '2025 · dark & sculptural', imgs: ['assets/black-2.jpg', 'assets/black-1.jpg'], ratios: ['1600/1600', '1600/1600'], alt: 'Black Living and Kitchen by Mohamed Sharaf' },
  { name: 'organic modern bedroom', meta: '2025 · biophilic retreat', imgs: ['assets/retreat-1.jpg', 'assets/retreat-2.jpg'], ratios: ['1400/1556', '1600/1600'], alt: 'Organic modern bedroom retreat by Mohamed Sharaf' },
]

const INSTAGRAM = 'https://www.instagram.com/mohamedsharaf_designs'
const BEHANCE = 'https://www.behance.net/mohamedsharf9'

/* split headings into words (original .split-words behaviour).
   `lines` is an array of lines; a <br/> is rendered between them. */
function SplitWords({ as: Tag = 'h2', lines }) {
  let idx = 0
  return (
    <Tag className="split-words">
      {lines.map((line, li) => (
        <span key={li}>
          {li > 0 && <br />}
          {line.split(/(\s+)/).filter(Boolean).map((part, i) =>
            /^\s+$/.test(part)
              ? ' '
              : <span key={i} className="w" style={{ transitionDelay: `${idx++ * 55}ms` }}>{part}</span>)}
        </span>
      ))}
    </Tag>
  )
}

function Colon({ white = false, reveal = false }) {
  return <div className={`colon${white ? ' white' : ''}${reveal ? ' rv' : ''}`}><i></i><i></i></div>
}

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [onDark, setOnDark] = useState(true)
  const [shown, setShown] = useState(() => PROJECTS.map(() => 0))
  const [lb, setLb] = useState(null) // { p, i } | null
  const cursorRef = useRef(null)

  /* theme toggle — starts from the system setting, switches in place */
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])

  /* lightbox keyboard + body scroll lock */
  useEffect(() => {
    if (!lb) return
    document.body.style.overflow = 'hidden'
    const step = n => setLb(cur => {
      const p = PROJECTS[cur.p]
      return { p: cur.p, i: (cur.i + n + p.imgs.length) % p.imgs.length }
    })
    const onKey = e => {
      if (e.key === 'Escape') setLb(null)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey) }
  }, [lb])

  /* menu: Escape closes (small accessibility polish) */
  useEffect(() => {
    if (!menuOpen) return
    const onKey = e => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  /* reveal on scroll, header colour over dark sections, parallax,
     inner-image parallax, custom cursor + magnetic pills —
     ported from the original animation layer */
  useEffect(() => {
    document.documentElement.classList.add('js')
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: .12 })
    document.querySelectorAll('.rv, .split-words').forEach(el => io.observe(el))

    const paras = document.querySelectorAll('[data-para]')
    const pxImgs = document.querySelectorAll('.trio .imgbox img, .split .imgbox img, .proj .frame img')
    let pxTick = false
    function pxUpdate() {
      pxTick = false
      pxImgs.forEach(im => {
        const r = im.parentElement.getBoundingClientRect()
        if (r.bottom < 0 || r.top > innerHeight) return
        const ratio = ((r.top + r.height / 2) - innerHeight / 2) / innerHeight
        im.style.setProperty('--py', (ratio * -26).toFixed(1) + 'px')
      })
    }
    function onScroll() {
      let d = false
      document.querySelectorAll('[data-dark]').forEach(s => {
        const r = s.getBoundingClientRect()
        if (r.top <= 70 && r.bottom >= 70) d = true
      })
      setOnDark(d)
      paras.forEach(el => {
        const r = el.parentElement.getBoundingClientRect()
        if (r.bottom > 0 && r.top < innerHeight)
          el.style.transform = 'scale(1.08) translateY(' + (r.top * -0.04) + 'px)'
      })
      if (!pxTick) { pxTick = true; requestAnimationFrame(pxUpdate) }
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll(); pxUpdate()

    /* custom cursor + magnetic pills (fine pointers only) */
    let raf, cleanupCursor = () => {}
    if (matchMedia('(pointer:fine)').matches && cursorRef.current) {
      const cur = cursorRef.current
      let mx = -100, my = -100, cx = -100, cy = -100, shownCursor = false
      const onMove = e => {
        mx = e.clientX; my = e.clientY
        if (!shownCursor) { shownCursor = true; cx = mx; cy = my; cur.style.opacity = '1' }
      }
      const loop = () => {
        cx += (mx - cx) * .16; cy += (my - cy) * .16
        cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)'
        raf = requestAnimationFrame(loop)
      }
      const onOver = e => {
        cur.classList.toggle('view', !!e.target.closest('.proj'))
        cur.classList.toggle('link', !e.target.closest('.proj') && !!e.target.closest('a,button'))
      }
      addEventListener('mousemove', onMove)
      document.addEventListener('mouseover', onOver)
      loop()
      const pillCleanups = []
      document.querySelectorAll('.pill').forEach(pill => {
        const enter = () => { pill.style.transitionDelay = '0s' }
        const move = e => {
          const r = pill.getBoundingClientRect()
          pill.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .28) + 'px,' + ((e.clientY - r.top - r.height / 2) * .38) + 'px)'
        }
        const leave = () => { pill.style.transform = '' }
        pill.addEventListener('mouseenter', enter)
        pill.addEventListener('mousemove', move)
        pill.addEventListener('mouseleave', leave)
        pillCleanups.push(() => {
          pill.removeEventListener('mouseenter', enter)
          pill.removeEventListener('mousemove', move)
          pill.removeEventListener('mouseleave', leave)
        })
      })
      cleanupCursor = () => {
        removeEventListener('mousemove', onMove)
        document.removeEventListener('mouseover', onOver)
        cancelAnimationFrame(raf)
        pillCleanups.forEach(fn => fn())
      }
    }
    return () => { io.disconnect(); removeEventListener('scroll', onScroll); cleanupCursor() }
  }, [])

  const show = (pi, i) => setShown(s => s.map((v, j) => (j === pi ? i : v)))
  const stepLb = n => setLb(cur => {
    const p = PROJECTS[cur.p]
    return { p: cur.p, i: (cur.i + n + p.imgs.length) % p.imgs.length }
  })

  return (
    <>
      <header id="hdr" className={onDark ? 'on-dark' : ''}>
        <a className="logo" href="#top">sharaf:</a>
        <a className="pill" href={INSTAGRAM} target="_blank" rel="noopener">contact us <span className="arr">→</span></a>
        <div className="hdr-right">
          <button className="theme-btn" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={dark} onClick={() => setDark(d => !d)}>
            <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z" /></svg>
            <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          </button>
          <button className="menu-btn" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>menu</button>
        </div>
      </header>

      <div className={`overlay${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <button className="close" onClick={() => setMenuOpen(false)}>close</button>
        <nav>
          <a href="#projects" onClick={() => setMenuOpen(false)}>: projects</a>
          <a href="#studio" onClick={() => setMenuOpen(false)}>: studio</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>: services</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>: contact</a>
        </nav>
        <div className="ov-foot">
          <a href={INSTAGRAM} target="_blank" rel="noopener">instagram — @mohamedsharaf_designs</a>
          <a href={BEHANCE} target="_blank" rel="noopener">behance — mohamed sharaf</a>
        </div>
      </div>

      <main id="top">
        <section className="hero" data-dark>
          <div className="ph" data-para style={{ backgroundImage: 'url(assets/hero.jpg)' }}>
            <img src="assets/hero.jpg" alt="Living Area by Mohamed Sharaf — warm contemporary living room with terracotta ceiling" />
          </div>
          <h1>
            <span className="line"><span>interiors reimagined</span></span>
            <span className="line"><span>for the way you live</span></span>
          </h1>
          <div className="scroll">scroll</div>
        </section>

        <section className="statement rv">
          <Colon />
          <SplitWords lines={['warm minimalism, cinematic light,', 'and spaces that feel like home']} />
          <p>Mohamed Sharaf is an interior designer and 3D visualizer from Egypt, designing calm, luxurious interiors — from living areas and bedrooms to children’s rooms that grow with the child.</p>
        </section>

        <section className="wrap" aria-label="Selected interiors">
          <div className="sec-head rv"><h2>: selected</h2><span className="count">03 interiors</span></div>
          <div className="trio">
            <figure className="a card rv"><div className="imgbox"><img src="assets/black-1.jpg" alt="Black Living and Kitchen — dark sculptural chair detail" loading="lazy" decoding="async" /></div><figcaption>black living &amp; kitchen <span>2025</span></figcaption></figure>
            <figure className="b card rv"><div className="imgbox"><img src="assets/retreat-1.jpg" alt="Organic modern bedroom with warm earthy tones" loading="lazy" decoding="async" /></div><figcaption>organic modern bedroom <span>2025</span></figcaption></figure>
            <figure className="c card rv"><div className="imgbox"><img src="assets/girl-2.jpg" alt="Girl Bedroom — pastel drawer unit with cloud lamp" loading="lazy" decoding="async" /></div><figcaption>girl bedroom <span>2026</span></figcaption></figure>
          </div>
        </section>

        <section className="projects wrap" id="projects">
          <div className="sec-head rv"><h2>: projects</h2><span className="count">06 projects · 2025 — 2026</span></div>
          <div className="masonry" id="grid">
            {PROJECTS.map((p, pi) => (
              <article key={p.name} className="proj card rv" onClick={() => setLb({ p: pi, i: shown[pi] })}>
                <div className="frame" style={{ aspectRatio: p.ratios[shown[pi]] }}>
                  {p.imgs.map((s, i) => (
                    <img key={s} className={i === shown[pi] ? 'on' : ''} src={s} alt={p.alt} loading="lazy" decoding="async" />
                  ))}
                  <div className="dots">
                    {p.imgs.map((_, i) => (
                      <button key={i} className={i === shown[pi] ? 'on' : ''} aria-label={`Show image ${i + 1} of ${p.name}`}
                        onClick={e => { e.stopPropagation(); show(pi, i) }}><i></i></button>
                    ))}
                  </div>
                </div>
                <div className="card-foot">
                  <div><h3>: {p.name}</h3><p className="meta">{p.meta}</p></div>
                  <span className="idx">0{pi + 1} / 06</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="call wrap rv">
          <div className="card">
            <SplitWords lines={['find a space that', 'fits your lifestyle']} />
            <a className="pill" href={INSTAGRAM} target="_blank" rel="noopener">explore projects <span className="arr">→</span></a>
          </div>
        </section>

        <section className="full" data-dark>
          <div className="ph" data-para style={{ backgroundImage: 'url(assets/full.jpg)' }}>
            <img src="assets/full.jpg" alt="Organic modern bedroom in warm and navy tones" loading="lazy" decoding="async" />
          </div>
          <div className="txt rv">
            <Colon white />
            <SplitWords lines={['we are sharaf: — designing and visualizing interiors from egypt, for homes everywhere']} />
          </div>
        </section>

        <section className="split wrap" id="studio">
          <div className="txt card rv">
            <p>We design residential interiors — <b>living areas, bedrooms, kitchens and kids’ rooms</b> — each one built on warm earthy tones, clean architectural lines and soft ambient lighting.</p>
            <p style={{ marginTop: '1.2em' }}>Every project is designed and visualized by Mohamed Sharaf, so you see your space in photorealistic detail before a single wall is touched.</p>
          </div>
          <figure className="card rv"><div className="imgbox"><img src="assets/lounge-2.jpg" alt="Artist's Music Lounge — colourful lounge interior" loading="lazy" decoding="async" /></div></figure>
        </section>

        <section className="services wrap" id="services">
          <div className="sec-head rv"><h2>: what we do</h2><span className="count">04 services</span></div>
          <div className="svc-grid">
            <div className="svc card rv"><span className="num">01</span><h3>interior design</h3><p>living · bedroom · kitchen · kids</p></div>
            <div className="svc card rv"><span className="num">02</span><h3>3d visualization</h3><p>photorealistic renders</p></div>
            <div className="svc card rv"><span className="num">03</span><h3>concept &amp; mood</h3><p>materials · colour · lighting</p></div>
            <div className="svc card rv"><span className="num">04</span><h3>tools</h3><p>3ds max · corona · v-ray · sketchup · photoshop</p></div>
          </div>
        </section>

        <section className="marquee" aria-hidden="true">
          <div className="mq-track">
            <span>sharaf: <em>interior design</em> — 3d visualization — <em>warm minimalism</em> — </span>
            <span>sharaf: <em>interior design</em> — 3d visualization — <em>warm minimalism</em> — </span>
          </div>
        </section>

        <Footer />
      </main>

      <div id="cursor" ref={cursorRef} aria-hidden="true"><span>view</span></div>

      <div className={`lb${lb ? ' open' : ''}`} role="dialog" aria-label="Project viewer"
        onClick={e => { if (e.target === e.currentTarget) setLb(null) }}>
        <button className="x" onClick={() => setLb(null)}>close</button>
        <button className="nav prev" aria-label="Previous image" onClick={() => stepLb(-1)}>←</button>
        {lb && (
          <img key={`${lb.p}-${lb.i}`} className="pop" src={PROJECTS[lb.p].imgs[lb.i]} alt={PROJECTS[lb.p].alt} />
        )}
        <button className="nav next" aria-label="Next image" onClick={() => stepLb(1)}>→</button>
        <div className="cap">
          <span>{lb ? `: ${PROJECTS[lb.p].name}` : ''}</span>
          <small>{lb ? `${PROJECTS[lb.p].meta} · ${lb.i + 1} / ${PROJECTS[lb.p].imgs.length}` : ''}</small>
        </div>
      </div>
    </>
  )
}
