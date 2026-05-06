'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'

// ── ANIMATIONS ──
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

// ── NAVBAR ──
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-400 ${
        scrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-xl py-3.5 px-6 md:px-15 shadow-lg border-b border-line'
          : 'bg-white/80 backdrop-blur-xl py-4 px-6 md:px-15 border-b border-line/50'
      }`}
    >
      <Link href="/" className="flex items-center no-underline">
        <Image src="/images/Logo/Treely.png" alt="Treely Logo" width={132} height={40} className="h-10 w-auto" />
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {[
          { href: '/home#how', label: 'Nasıl Çalışır' },
          { href: '/home#packages', label: 'Paketler' },
          { href: '/hakkimizda', label: 'Hakkımızda' },
          { href: '/iletisim', label: 'İletişim' },
        ].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm font-normal tracking-wide no-underline transition-colors text-sub hover:!text-citrus"
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <Link href="/auth/login" className="hidden md:inline text-sm font-medium no-underline transition-colors text-sub hover:text-navy">
          Giriş Yap
        </Link>
        <Link href="/onkayit" className="bg-citrus text-white px-5 py-2.5 rounded-full text-sm font-bold tracking-wide no-underline transition-all hover:bg-citrus2 hover:-translate-y-0.5 shadow-lg shadow-citrus/40">
          Hemen Başla
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-2xl bg-transparent border-none text-navy"
          aria-label="Menü"
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-[#FAF9F6]/98 backdrop-blur-xl shadow-2xl p-6 flex flex-col gap-4 md:hidden border-b border-line"
        >
          {[
            { label: 'Nasıl Çalışır', href: '/home#how' },
            { label: 'Paketler', href: '/home#packages' },
            { label: 'Hakkımızda', href: '/hakkimizda' },
            { label: 'İletişim', href: '/iletisim' },
          ].map((link) => (
            <Link key={link.label} href={link.href} className="text-navy font-medium text-base no-underline" onClick={() => setMobileOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/auth/login" className="text-sub font-medium no-underline" onClick={() => setMobileOpen(false)}>
            Giriş Yap
          </Link>
        </motion.div>
      )}
    </nav>
  )
}

// ── VALUE CARD ──
function ValueCard({ icon, title, desc, index }: { icon: string; title: string; desc: string; index: number }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className="group bg-white rounded-[20px] border border-line/60 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-400"
    >
      <div className="w-14 h-14 rounded-2xl bg-pale flex items-center justify-center text-2xl mb-5 transition-all duration-300 group-hover:bg-citrus group-hover:scale-105">
        {icon}
      </div>
      <h3 className="font-serif text-lg font-bold text-navy mb-2">{title}</h3>
      <p className="text-sm font-light leading-relaxed text-sub">{desc}</p>
    </motion.div>
  )
}

// ── MAIN PAGE ──
export default function HakkimizdaPage() {
  return (
    <main className="bg-[#FAF9F6] min-h-screen">
      <Navbar />

      {/* ── HERO BANNER ── */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-6 md:px-15 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/Second Screen/Tangerine_Garden.jpg"
            alt=""
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center', filter: 'blur(2px)', transform: 'scale(1.1)' }}
            draggable={false}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[rgba(13,43,13,0.70)]" />
        </div>

        <div className="relative z-10 max-w-[800px] mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/15 rounded-full px-5 py-2 text-xs font-bold tracking-widest uppercase text-white/90 mb-7"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-citrus animate-pulse" />
            Hakkımızda
          </motion.div>

          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}
            className="font-serif text-4xl md:text-6xl font-black leading-tight text-white mb-5"
          >
            Doğadan Sofrana,<br />
            <em className="italic text-citrus">Güvenle.</em>
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}
            className="text-base md:text-lg font-light leading-relaxed text-white/70 max-w-[560px] mx-auto"
          >
            Treely, çiftçi ile tüketiciyi doğrudan buluşturan, Türkiye&apos;nin ilk oyunlaştırılmış ağaç kiralama platformudur.
          </motion.p>
        </div>
      </section>

      {/* ── HAKKIMIZDA İÇERİK ── */}
      <section className="py-20 md:py-28 px-6 md:px-15">
        <div className="max-w-[1000px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-20"
          >
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-forest mb-4 pl-5 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-3 before:h-0.5 before:bg-forest before:rounded-sm">
                Biz Kimiz?
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy leading-tight mb-5">
                Hatay&apos;ın Bereketini<br /><em className="italic text-citrus">Türkiye&apos;ye Taşıyoruz</em>
              </h2>
              <p className="text-base font-light leading-relaxed text-sub mb-4">
                Treely, Hatay ve çevresindeki narenciye üreticilerini doğrudan tüketicilerle buluşturan dijital bir platformdur. Aracıları ortadan kaldırarak hem çiftçiye adil gelir sağlıyor hem de tüketiciye dalından kopma taze meyve sunuyoruz.
              </p>
              <p className="text-base font-light leading-relaxed text-sub">
                Geleneksel tarımı modern teknolojiyle birleştirerek, her ağacın hikâyesini şeffaf bir şekilde paylaşıyor ve sürdürülebilir tarıma katkıda bulunuyoruz. Oyunlaştırma mekanizmalarımız sayesinde kullanıcılarımız ağaçlarının yetişme sürecini eğlenceli bir deneyime dönüştürüyor.
              </p>
            </div>

            <div className="relative">
              <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden shadow-2xl border border-line/50">
                <Image
                  src="/images/Second Screen/Tangerine_Garden.jpg"
                  alt="Hatay Narenciye Bahçesi"
                  fill
                  style={{ objectFit: 'cover' }}
                  className="transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-citrus rounded-2xl flex items-center justify-center text-white shadow-xl shadow-citrus/30">
                <div className="text-center">
                  <div className="font-serif text-2xl font-bold leading-none">6</div>
                  <div className="text-[9px] font-bold tracking-wider uppercase mt-0.5">Aktif İl</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MİSYON & VİZYON ── */}
      <section className="py-20 md:py-28 px-6 md:px-15" style={{ background: 'linear-gradient(160deg, #0D2B0D, #163D16)' }}>
        <div className="max-w-[1000px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="text-xs font-bold tracking-widest uppercase text-forest-light mb-4 flex items-center justify-center gap-2">
              <span className="w-3 h-0.5 bg-forest-light rounded-sm" />Misyon & Vizyon<span className="w-3 h-0.5 bg-forest-light rounded-sm" />
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight">
              Nereye Gidiyoruz,<br /><em className="italic text-citrus">Neden Varız?</em>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* MİSYON */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-[24px] p-8 md:p-10 overflow-hidden group hover:border-citrus/30 transition-all duration-400"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse,rgba(232,120,32,0.12),transparent_70%)] group-hover:scale-150 transition-transform duration-700" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-citrus/15 flex items-center justify-center text-3xl mb-6">
                  🎯
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">Misyonumuz</h3>
                <p className="text-base font-light leading-relaxed text-white/70 mb-4">
                  Çiftçi ile tüketiciyi aracısız buluşturarak <strong className="text-citrus font-semibold">adil ticaretin</strong> öncüsü olmak. Her ağacın hikâyesini anlatarak doğaya duyulan güveni yeniden inşa etmek.
                </p>
                <ul className="space-y-3">
                  {[
                    'Çiftçilerimize adil ve sürdürülebilir gelir sağlamak',
                    'Tüketicilere dalından kopma, %100 doğal meyve sunmak',
                    'Aracı maliyetlerini ortadan kaldırmak',
                    'Şeffaf tarım süreçleri ile güven oluşturmak',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-light text-white/60">
                      <span className="w-5 h-5 rounded-full bg-citrus/20 flex items-center justify-center text-[10px] text-citrus shrink-0 mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* VİZYON */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-[24px] p-8 md:p-10 overflow-hidden group hover:border-forest-light/30 transition-all duration-400"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse,rgba(74,168,52,0.12),transparent_70%)] group-hover:scale-150 transition-transform duration-700" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-forest-light/15 flex items-center justify-center text-3xl mb-6">
                  🔭
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">Vizyonumuz</h3>
                <p className="text-base font-light leading-relaxed text-white/70 mb-4">
                  Türkiye&apos;nin <strong className="text-forest-light font-semibold">en büyük dijital tarım platformu</strong> olarak, teknoloji ve doğayı buluşturmak. Her eve kendi ağacının meyvesini ulaştırmak.
                </p>
                <ul className="space-y-3">
                  {[
                    'Tüm Türkiye\'de yaygın ağaç kiralama ağı kurmak',
                    'Oyunlaştırma ile tarıma ilgiyi artırmak',
                    'Karbon ayak izini azaltarak çevreye katkı sağlamak',
                    'Dijital tarım ekosisteminin lider platformu olmak',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-light text-white/60">
                      <span className="w-5 h-5 rounded-full bg-forest-light/20 flex items-center justify-center text-[10px] text-forest-light shrink-0 mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── DEĞERLERİMİZ ── */}
      <section className="py-20 md:py-28 px-6 md:px-15 bg-[#FAF9F6]">
        <div className="max-w-[1000px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="text-xs font-bold tracking-widest uppercase text-forest mb-4 flex items-center justify-center gap-2">
              <span className="w-3 h-0.5 bg-forest rounded-sm" />Değerlerimiz<span className="w-3 h-0.5 bg-forest rounded-sm" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">
              Bizi <em className="italic text-citrus">Farklı Kılan</em> Ne?
            </h2>
            <p className="text-base font-light text-sub max-w-[500px] mx-auto">
              Treely&apos;nin temelini oluşturan değerler, her adımımıza yön veriyor.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <ValueCard index={0} icon="🌿" title="Sürdürülebilirlik" desc="Doğaya saygılı üretim yöntemleriyle gelecek nesillere yeşil bir dünya bırakıyoruz." />
            <ValueCard index={1} icon="🤝" title="Adil Fiyatlandırma" desc="Çiftçilerimize hak ettikleri değeri veriyor, aracısız doğrudan ticaret modeli sunuyoruz." />
            <ValueCard index={2} icon="🔍" title="Şeffaflık" desc="Ağacınızın yetişme sürecini anlık fotoğraflar ve güncellemelerle takip edebilirsiniz." />
            <ValueCard index={3} icon="🎮" title="Oyunlaştırma" desc="Tarımı eğlenceli hale getiren XP, streak ve sanal bahçe sistemiyle fark yaratıyoruz." />
            <ValueCard index={4} icon="🚚" title="Hızlı Teslimat" desc="48 saat içinde dalından sofranıza. Market raflarındaki bekleme süresi yok." />
            <ValueCard index={5} icon="💚" title="İMECE" desc="Çiftçiler, tüketiciler ve doğaseverlerden oluşan güçlü bir 'İMECE' oluşturuyoruz." />
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 md:py-28 px-6 md:px-15 bg-[#FAF9F6]">
        <div className="max-w-[860px] mx-auto relative overflow-hidden rounded-[32px] px-8 md:px-20 py-16 md:py-20 text-center"
          style={{ background: 'linear-gradient(135deg, #E87820 0%, #C86010 60%, #9A4010 100%)' }}
        >
          <div className="absolute top-[-40%] right-[-10%] w-[60%] h-[200%] bg-[radial-gradient(ellipse,rgba(255,255,255,.08),transparent_65%)]" />

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative z-10">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
              Hikâyemizin bir parçası ol!
            </h2>
            <p className="text-sm font-light text-white/75 mb-8 max-w-[400px] mx-auto">
              Sen de ağacını kirala, doğayla bağını kur ve taze meyvenin tadını çıkar.
            </p>
            <Link
              href="/onkayit"
              className="inline-flex items-center gap-2 bg-white text-citrus2 px-8 py-4 rounded-full text-base font-bold tracking-wide no-underline transition-all hover:bg-white/90 hover:-translate-y-1 shadow-xl"
            >
              🍊 Hemen Önkayıt Yaptır!
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-navy px-6 md:px-15 pt-16 pb-9 border-t border-white/5">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div className="max-w-[280px]">
              <Link href="/" className="mb-3 inline-flex items-center no-underline">
                <Image src="/images/Logo/Treely.png" alt="Treely Logo" width={112} height={34} className="h-8 w-auto" />
              </Link>
              <p className="text-sm font-light text-white/45 leading-relaxed">
                Türkiye&apos;nin ilk oyunlaştırılmış ağaç kiralama platformu. Dörtyol&apos;dan sofranıza.
              </p>
            </div>

            {[
              { title: 'Platform', links: [{ l: 'Nasıl Çalışır', h: '/home#how' }, { l: 'Paketler', h: '/home#packages' }, { l: 'Dashboard', h: '/dashboard' }] },
              { title: 'Şirket', links: [{ l: 'Hakkımızda', h: '/hakkimizda' }, { l: 'İletişim', h: '/iletisim' }] },
              { title: 'Yasal', links: [{ l: 'Kullanım Koşulları', h: '/terms' }, { l: 'Gizlilik Politikası', h: '/privacy' }, { l: 'KVKK', h: '/privacy' }] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold tracking-widest uppercase text-white/60 mb-3.5">{col.title}</h4>
                <ul className="flex flex-col gap-2 list-none">
                  {col.links.map((link) => (
                    <li key={link.l}>
                      <Link href={link.h} className="text-sm font-light text-white/38 no-underline transition-colors hover:text-citrus">{link.l}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/6 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <span className="text-xs text-white/28 font-light">© 2026 <strong className="text-citrus">Treely</strong>. Tüm hakları saklıdır.</span>
            <span className="text-xs text-white/20">Dörtyol, Hatay 🇹🇷</span>
          </div>
        </div>
      </footer>
    </main>
  )
}
