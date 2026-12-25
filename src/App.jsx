import { useState } from 'react'
import Footer from './components/Footer.jsx'
import WorkCard from './components/WorkCard.jsx'

const WORKS = [
  { title:'Identity Systems', tag:'Branding', img:'images/branding.jpg', desc:'Logos, palettes and type systems built to stay consistent everywhere.', tall:true },
  { title:'Social Campaigns', tag:'Graphic Design', img:'images/graphic.jpg', desc:'Scroll-stopping post systems with a repeatable visual rhythm.' },
  { title:'Product Interfaces', tag:'UI / UX', img:'images/ux.jpg', desc:'Clean flows and components, designed mobile-first.' },
  { title:'Editorial & Print', tag:'Print', img:'images/tools.jpg', desc:'Posters, brochures and layouts with strong hierarchy.', tall:true },
  { title:'Art Direction', tag:'Concept', img:'images/art.jpg', desc:'Mood, colour and composition direction for full campaigns.' },
  { title:'Sketch to Screen', tag:'Process', img:'images/sketch.jpg', desc:'Every project starts on paper before it becomes pixels.' },
]
const SERVICES = [
  ['Brand Identity','Logo design, visual identity, brand guidelines and stationery.'],
  ['Social Media Design','Post templates, campaign key visuals and content systems.'],
  ['UI / UX Design','Web and mobile interfaces, wireframes and design systems.'],
  ['Print & Packaging','Packaging, posters, brochures and editorial layouts.'],
]

export default function App() {
  const [sent, setSent] = useState(false)
  const [menu, setMenu] = useState(false)
  return (
    <div className="min-h-screen">
      <header className="fixed top-0 inset-x-0 z-40 bg-black/70 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <a href="#" className="font-bold text-lg leading-none">MOHAMED SHARAF<span className="block text-amber-400 text-xs tracking-[.35em] mt-1">DESIGNS</span></a>
          <nav className="hidden md:flex gap-8 font-semibold text-white/70">
            <a href="#work" className="hover:text-amber-400">Work</a>
            <a href="#services" className="hover:text-amber-400">Services</a>
            <a href="#process" className="hover:text-amber-400">Process</a>
            <a href="#contact" className="hover:text-amber-400">Contact</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden sm:inline-block bg-amber-400 text-black font-bold px-5 py-2.5 rounded-full hover:bg-white transition">Start a project</a>
            <button onClick={() => setMenu(!menu)} className="md:hidden text-2xl px-2" aria-label="Menu">☰</button>
          </div>
        </div>
        {menu && <nav className="md:hidden px-6 pb-5 flex flex-col gap-3 font-semibold text-white/80">
          {['work','services','process','contact'].map(s =>
            <a key={s} href={`#${s}`} onClick={() => setMenu(false)} className="capitalize">{s}</a>)}
        </nav>}
      </header>

      <section className="relative pt-32 sm:pt-40 pb-16 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] bg-amber-500/20 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="text-amber-400 font-bold tracking-[.3em] text-sm">DESIGN STUDIO — CAIRO, EGYPT</p>
            <h1 className="text-5xl sm:text-7xl font-bold leading-[1.02] mt-5">Design that<br/><span className="text-stroke">gets</span> <span className="text-amber-400">noticed.</span></h1>
            <p className="text-white/60 text-lg mt-6 max-w-lg leading-relaxed">Mohamed Sharaf Designs crafts bold identities, social campaigns and interfaces for brands that refuse to blend in.</p>
            <div className="flex flex-wrap gap-3 mt-9">
              <a href="#work" className="bg-amber-400 text-black font-bold px-7 py-3.5 rounded-full hover:bg-white transition">See the work</a>
              <a href="#services" className="border border-white/30 font-bold px-7 py-3.5 rounded-full hover:border-amber-400 hover:text-amber-400 transition">What we do</a>
            </div>
          </div>
          <div className="relative reveal">
            <img src="images/hero.jpg" alt="Designer workspace with colour swatches" className="rounded-[2rem] w-full aspect-[4/3] object-cover" />
            <div className="absolute -bottom-5 left-5 bg-amber-400 text-black rounded-2xl px-5 py-3 font-bold shadow-xl">Branding · Social · UI/UX</div>
          </div>
        </div>
      </section>

      <div className="border-y border-white/10 py-4 overflow-hidden" aria-hidden="true">
        <div className="marquee flex whitespace-nowrap gap-10 font-bold text-xl text-white/40 w-max">
          {Array(2).fill(['BRAND IDENTITY','SOCIAL MEDIA','UI / UX','PACKAGING','PRINT','ART DIRECTION']).flat()
            .map((t,i) => <span key={i}>{t} <span className="text-amber-400">✦</span></span>)}
        </div>
      </div>

      <section id="work" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <p className="text-amber-400 font-bold tracking-[.3em] text-sm">SELECTED WORK</p>
        <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-10">What the studio makes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
          {WORKS.map(w => <WorkCard key={w.title} w={w} tall={w.tall} />)}
        </div>
        <p className="text-white/40 text-sm mt-6">Concept showcase — pieces above illustrate the studio's design directions.</p>
      </section>

      <section id="services" className="bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <p className="text-amber-600 font-bold tracking-[.3em] text-sm">SERVICES</p>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-10">Everything your brand needs</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {SERVICES.map(([t,d],i) => (
              <div key={t} className="group border-2 border-black/10 rounded-3xl p-7 hover:border-black hover:bg-amber-50 transition reveal">
                <p className="font-bold text-amber-600">0{i+1}</p>
                <h3 className="text-2xl font-bold mt-2">{t}</h3>
                <p className="text-black/60 mt-2 leading-relaxed">{d}</p>
              </div>))}
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-center mt-16">
            <img src="images/desk.jpg" alt="Design desk with sketches and laptop" className="rounded-[2rem] w-full aspect-[4/3] object-cover" loading="lazy" />
            <div>
              <h3 className="text-3xl sm:text-4xl font-bold leading-tight">From first sketch to final files — one pair of hands, full attention.</h3>
              <p className="text-black/60 mt-4 leading-relaxed">You work directly with the designer. No account managers, no hand-offs, no lost feedback between departments.</p>
              <div className="flex gap-10 mt-8">
                {[['48h','First concepts'],['3','Revision rounds'],['100%','Source files']].map(([n,l]) =>
                  <div key={l}><p className="text-3xl font-bold">{n}</p><p className="text-black/50 font-semibold text-sm">{l}</p></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <p className="text-amber-400 font-bold tracking-[.3em] text-sm">PROCESS</p>
        <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-10">How a project runs</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[['Discover','We dig into your brand, audience and competitors.'],
            ['Concept','Two or three distinct directions, presented with rationale.'],
            ['Refine','We sharpen the chosen direction through feedback rounds.'],
            ['Deliver','Final files, guidelines and everything ready to launch.']].map(([t,d],i) => (
            <div key={t} className="bg-white/5 border border-white/10 rounded-3xl p-7 reveal hover:border-amber-400/60 transition">
              <p className="text-5xl font-bold text-amber-400/90">0{i+1}</p>
              <h3 className="text-xl font-bold mt-4">{t}</h3>
              <p className="text-white/60 mt-2 leading-relaxed">{d}</p>
            </div>))}
        </div>
        <img src="images/studio.jpg" alt="Studio team collaborating" className="rounded-[2rem] w-full aspect-[21/9] object-cover mt-10" loading="lazy" />
      </section>

      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-amber-400 text-black rounded-[2rem] p-7 sm:p-12 grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight">Have a brand to build?</h2>
            <p className="mt-4 text-black/70 font-semibold leading-relaxed">Tell us about the project — what it is, who it's for, and when you need it. We reply within one working day.</p>
          </div>
          {sent
            ? <div className="grid place-items-center text-center py-10">
                <div><p className="text-5xl">✓</p><p className="font-bold text-2xl mt-3">Message received.</p>
                <p className="text-black/60 font-semibold mt-1">We'll get back to you soon.</p></div>
              </div>
            : <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="space-y-3">
                <input required placeholder="Your name" className="w-full rounded-2xl px-5 py-3.5 font-semibold outline-none focus:ring-2 ring-black" />
                <input required type="email" placeholder="Email address" className="w-full rounded-2xl px-5 py-3.5 font-semibold outline-none focus:ring-2 ring-black" />
                <select className="w-full rounded-2xl px-5 py-3.5 font-semibold outline-none focus:ring-2 ring-black bg-white">
                  {SERVICES.map(([t]) => <option key={t}>{t}</option>)}
                </select>
                <textarea required rows="4" placeholder="About your project…" className="w-full rounded-2xl px-5 py-3.5 font-semibold outline-none focus:ring-2 ring-black resize-none" />
                <button className="w-full bg-black text-white font-bold py-4 rounded-full hover:bg-neutral-800 active:scale-[.99] transition">Send enquiry</button>
              </form>}
        </div>
      </section>
      <Footer />
    </div>
  )
}
