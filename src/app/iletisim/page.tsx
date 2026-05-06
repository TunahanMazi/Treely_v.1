'use client'

import { motion, AnimatePresence } from 'framer-motion'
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

// ── CONTACT INFO CARD ──
function ContactCard({ icon, title, value, link, delay }: { icon: string; title: string; value: string; link?: string; delay: number }) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="group bg-white rounded-[20px] border border-line/60 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-400 flex items-start gap-5 cursor-pointer"
    >
      <div className="w-14 h-14 rounded-2xl bg-pale flex items-center justify-center text-2xl shrink-0 transition-all duration-300 group-hover:bg-citrus group-hover:scale-105">
        {icon}
      </div>
      <div>
        <div className="text-xs font-bold tracking-widest uppercase text-hint mb-1.5">{title}</div>
        <div className="text-base font-semibold text-navy group-hover:text-citrus transition-colors">{value}</div>
      </div>
    </motion.div>
  )

  if (link) {
    return <a href={link} className="no-underline block">{content}</a>
  }
  return content
}

// ── MAIN PAGE ──
export default function IletisimPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setLoading(true)
    // Simulate submission
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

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
            İletişim
          </motion.div>

          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}
            className="font-serif text-4xl md:text-6xl font-black leading-tight text-white mb-5"
          >
            Bize <em className="italic text-citrus">Ulaşın</em>
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}
            className="text-base md:text-lg font-light leading-relaxed text-white/70 max-w-[560px] mx-auto"
          >
            Sorularınız, önerileriniz veya işbirliği talepleriniz için bizimle iletişime geçebilirsiniz.
          </motion.p>
        </div>
      </section>

      {/* ── İLETİŞİM BİLGİLERİ ── */}
      <section className="py-20 md:py-28 px-6 md:px-15">
        <div className="max-w-[1000px] mx-auto">

          {/* Üst Kısım - İletişim Kartları */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="text-xs font-bold tracking-widest uppercase text-forest mb-4 pl-5 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-3 before:h-0.5 before:bg-forest before:rounded-sm">
                İletişim Bilgileri
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy leading-tight mb-3">
                Her Zaman <em className="italic text-citrus">Yanınızdayız</em>
              </h2>
              <p className="text-base font-light text-sub max-w-[500px]">
                Aşağıdaki kanallardan bize ulaşabilirsiniz. En kısa sürede size dönüş yapacağız.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-5">
              <ContactCard
                icon="✉️"
                title="E-posta"
                value="tunahanmazi@gmail.com"
                link="mailto:tunahanmazi@gmail.com"
                delay={0}
              />
              <ContactCard
                icon="📱"
                title="Telefon"
                value="+90 (505) 061 78 89"
                link="tel:+905050617889"
                delay={0.1}
              />
              <ContactCard
                icon="📍"
                title="Adres"
                value="SERDİVAN, Sakarya / Türkiye"
                delay={0.2}
              />
              <ContactCard
                icon="🕐"
                title="Çalışma Saatleri"
                value="Pzt - Cuma: 09:00 - 18:00"
                delay={0.3}
              />
            </div>
          </div>

          {/* Sosyal Medya */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="font-serif text-xl font-bold text-navy mb-5">Sosyal Medya</h3>
            <div className="flex flex-wrap gap-3">
              {[
                { name: 'Instagram', icon: '📸', color: 'from-pink-500 to-purple-600' },
                { name: 'Twitter / X', icon: '𝕏', color: 'from-gray-700 to-gray-900' },
                { name: 'LinkedIn', icon: '💼', color: 'from-blue-600 to-blue-800' },
                { name: 'YouTube', icon: '▶️', color: 'from-red-500 to-red-700' },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`inline-flex items-center gap-2.5 bg-gradient-to-r ${social.color} text-white px-5 py-3 rounded-xl text-sm font-semibold no-underline shadow-md hover:shadow-lg transition-shadow`}
                >
                  <span className="text-lg">{social.icon}</span>
                  {social.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Alt Kısım - İletişim Formu + Harita */}
          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[24px] border border-line/60 p-8 shadow-lg"
            >
              <h3 className="font-serif text-2xl font-bold text-navy mb-2">Bize Yazın</h3>
              <p className="text-sm font-light text-sub mb-7">Formu doldurun, size en kısa sürede geri dönelim.</p>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <div>
                      <label htmlFor="contact-name" className="text-xs font-bold tracking-widest uppercase text-hint mb-2 block">Adınız Soyadınız</label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Örn: Ayşe Yılmaz"
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-line/80 bg-[#FAF9F6] text-navy text-sm font-medium outline-none transition-all focus:border-citrus/60 focus:shadow-[0_0_0_3px_rgba(232,120,32,0.08)] placeholder:text-hint/60"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="text-xs font-bold tracking-widest uppercase text-hint mb-2 block">E-posta Adresiniz</label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ornek@email.com"
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-line/80 bg-[#FAF9F6] text-navy text-sm font-medium outline-none transition-all focus:border-citrus/60 focus:shadow-[0_0_0_3px_rgba(232,120,32,0.08)] placeholder:text-hint/60"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="text-xs font-bold tracking-widest uppercase text-hint mb-2 block">Mesajınız</label>
                      <textarea
                        id="contact-message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Mesajınızı buraya yazabilirsiniz..."
                        rows={5}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-line/80 bg-[#FAF9F6] text-navy text-sm font-medium outline-none transition-all focus:border-citrus/60 focus:shadow-[0_0_0_3px_rgba(232,120,32,0.08)] placeholder:text-hint/60 resize-none"
                        required
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: loading ? 1 : 1.02 }}
                      whileTap={{ scale: loading ? 1 : 0.97 }}
                      className={`mt-2 w-full py-4 rounded-xl text-sm font-bold tracking-wider uppercase border-none cursor-pointer transition-all duration-300 ${
                        loading
                          ? 'bg-hint/30 text-hint cursor-not-allowed'
                          : 'bg-gradient-to-r from-citrus to-citrus2 text-white shadow-lg shadow-citrus/30 hover:shadow-xl hover:shadow-citrus/40'
                      }`}
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="inline-block">⏳</motion.span>
                          Gönderiliyor...
                        </span>
                      ) : (
                        'Mesaj Gönder 📩'
                      )}
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 12 }}
                      className="w-20 h-20 rounded-full bg-gradient-to-tr from-green-500 to-green-400 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-green-500/30"
                    >
                      <span className="text-3xl">✅</span>
                    </motion.div>
                    <h4 className="font-serif text-xl font-bold text-navy mb-2">Mesajınız Alındı!</h4>
                    <p className="text-sm font-light text-sub mb-5">En kısa sürede size geri dönüş yapacağız.</p>
                    <button
                      onClick={() => { setSubmitted(false); setName(''); setEmail(''); setMessage('') }}
                      className="text-sm font-semibold text-citrus hover:text-citrus2 bg-transparent border-none cursor-pointer underline underline-offset-4 decoration-citrus/30"
                    >
                      Yeni mesaj gönder
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Harita / Konum Bilgisi */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              {/* Harita Alanı */}
              <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden shadow-xl border border-line/50">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51048.4!2d36.2!3d36.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152f7e1cd4aa4b6f%3A0x89d78d9e0c36d65!2zRMO2cnR5b2wsIEhhdGF5!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                  title="Treely Konum - Dörtyol, Hatay"
                />
              </div>

              {/* Konum Detayları */}
              <div className="bg-white rounded-[20px] border border-line/60 p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-pale flex items-center justify-center text-xl shrink-0">
                    🌳
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-navy mb-1">Treely Merkez</h4>
                    <p className="text-sm font-light text-sub leading-relaxed">
                      Dörtyol, Hatay — Türkiye&apos;nin narenciye başkenti. Ağaçlarımız burada yetişiyor, tazelik buradan başlıyor.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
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
