import Link from 'next/link'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex" style={{ background: 'linear-gradient(160deg, #0D2B0D 0%, #163D16 40%, #2A6B1A 100%)' }}>
      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative overflow-hidden p-12">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 60% 60% at 30% 50%, rgba(74,168,52,.12), transparent), radial-gradient(ellipse 40% 40% at 70% 70%, rgba(232,120,32,.06), transparent)',
        }} />
        <div className="relative z-10 text-center max-w-md">
          <Link href="/" className="inline-flex items-center gap-3 mb-8 no-underline">
            <div className="w-12 h-12 bg-citrus rounded-xl flex items-center justify-center text-2xl shadow-xl shadow-citrus/40">🌳</div>
            <span className="font-serif text-3xl font-bold text-white">Treely</span>
          </Link>
          <h2 className="font-serif text-4xl font-bold text-white leading-tight mb-4">
            Kendi Yetiştirdiğin<br /><em className="italic text-citrus">Meyveyi Ye</em>
          </h2>
          <p className="text-base font-light text-white/60 leading-relaxed">
            İstediğin ağacı seç, yetiştir, takip et — hasat zamanı kendi ağacının meyvesi kapında.
          </p>

          <div className="flex justify-center gap-8 mt-10">
            {[{ n: '40₺/kg', l: 'Bütçe dostu' }, { n: 'D2C', l: 'Modeli' }, { n: '7/24', l: 'Destek' }].map((s) => (
              <div key={s.l} className="text-center">
                <span className="font-serif text-2xl font-bold text-white">{s.n}</span>
                <span className="block text-[0.6rem] text-white/40 tracking-widest uppercase mt-1">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}
