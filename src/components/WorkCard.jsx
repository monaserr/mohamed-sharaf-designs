export default function WorkCard({ w, tall }) {
  return (
    <article className={`group relative rounded-3xl overflow-hidden reveal ${tall ? 'sm:row-span-2 aspect-[3/4] sm:aspect-auto' : 'aspect-[4/3]'}`}>
      <img src={w.img} alt={w.title} className="card-img absolute inset-0 w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
      <div className="absolute bottom-0 p-6">
        <p className="text-amber-400 font-bold text-sm tracking-widest uppercase">{w.tag}</p>
        <h3 className="text-2xl font-bold mt-1">{w.title}</h3>
        <p className="text-white/70 mt-1 max-w-md">{w.desc}</p>
      </div>
    </article>
  )
}
