'use client'

import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import TurkeyMap from 'turkey-map-react'

// 1. Sahte Çiftçi Verileri (Hatay için)
const HATAY_FARMERS = [
  {
    id: 1,
    name: "Ahmet Yılmaz",
    image: "https://images.unsplash.com/photo-1595039838779-f313927626ed?q=80&w=200&h=200&auto=format&fit=crop",
    fruits: ["Dörtyol Mandalinası", "Limon"],
    location: "Dörtyol, Hatay"
  },
  {
    id: 2,
    name: "Mehmet Demir",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop",
    fruits: ["Portakal", "Greyfurt"],
    location: "Erzin, Hatay"
  },
  {
    id: 3,
    name: "Fatma Çetin",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
    fruits: ["Mandalina (Satsuma)"],
    location: "Payas, Hatay"
  }
];

// ── TYPES & CONSTANTS ──
type TurkeyCity = { id: string; plateNumber: number; name: string; path: string }

const TURKEY_CITY_NAMES = [
  'Adana', 'Adiyaman', 'Afyonkarahisar', 'Agri', 'Amasya', 'Ankara', 'Antalya', 'Artvin', 'Aydin', 'Balikesir',
  'Bilecik', 'Bingol', 'Bitlis', 'Bolu', 'Burdur', 'Bursa', 'Canakkale', 'Cankiri', 'Corum', 'Denizli',
  'Diyarbakir', 'Edirne', 'Elazig', 'Erzincan', 'Erzurum', 'Eskisehir', 'Gaziantep', 'Giresun', 'Gumushane', 'Hakkari',
  'Hatay', 'Isparta', 'Mersin', 'Istanbul', 'Izmir', 'Kars', 'Kastamonu', 'Kayseri', 'Kirklareli', 'Kirsehir',
  'Kocaeli', 'Konya', 'Kutahya', 'Malatya', 'Manisa', 'Kahramanmaraş', 'Mardin', 'Mugla', 'Mus', 'Nevsehir',
  'Nigde', 'Ordu', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop', 'Sivas', 'Tekirdag', 'Tokat',
  'Trabzon', 'Tunceli', 'Sanliurfa', 'Usak', 'Van', 'Yozgat', 'Zonguldak', 'Aksaray', 'Bayburt', 'Karaman',
  'Kirikkale', 'Batman', 'Sirnak', 'Bartin', 'Ardahan', 'Igdir', 'Yalova', 'Karabuk', 'Kilis', 'Osmaniye',
  'Duzce',
]

const TREELY_HIGHLIGHTED_CITIES = ['Adana', 'Kahramanmaraş', 'Kilis', 'Gaziantep', 'Hatay', 'Osmaniye']

// ── ANIMATIONS ──
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
}

// ── HELPER COMPONENTS ──
function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let start = 0
    const dur = 2000
    const step = target / (dur / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [target])
  return <>{count}{suffix}</>
}

// ── NAVBAR ──
function Navbar() {
  const [isVisible, setIsVisible] = useState(true) // Görünürlük kontrolü
  const [scrolled, setScrolled] = useState(false)   // Arka plan stil kontrolü
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => {
      // Sayfa daha fazla (örneğin 120px) kaydırıldıysa arka planı beyaz yap
      setScrolled(window.scrollY > 120)
    }

    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          // Animasyon değerleri: Yukarıdan (y: -100) aşağıya giriş yapar
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-400 ${
            scrolled
              ? 'bg-[#FFFFFF]/95 backdrop-blur-xl py-3.5 px-6 md:px-15 shadow-lg border-b border-line'
              : 'bg-transparent py-5 px-6 md:px-15'
          }`}
        >
          <Link href="/" className="flex items-center no-underline">
            <Image
              src="/images/Logo/Treely.png"
              alt="Treely Logo"
              width={132}
              height={40}
              className="h-10 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {[
              { href: '#how', label: 'Nasıl Çalışır' },
              { href: '#packages', label: 'Paketler' },
              { href: '/hakkimizda', label: 'Hakkımızda' },
              { href: '/iletisim', label: 'İletişim' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-normal tracking-wide no-underline transition-colors hover:!text-citrus ${
                  scrolled ? 'text-sub' : 'text-white/80'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className={`hidden md:inline text-sm font-medium no-underline transition-colors ${
                scrolled ? 'text-sub hover:text-navy' : 'text-white/80 hover:text-white'
              }`}
            >
              Giriş Yap
            </Link>
            <Link
              href="/onkayit"
              className="bg-citrus text-white px-5 py-2.5 rounded-full text-sm font-bold tracking-wide no-underline transition-all hover:bg-citrus2 hover:-translate-y-0.5 shadow-lg shadow-citrus/40"
            >
              Hemen Başla
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`md:hidden text-2xl bg-transparent border-none ${scrolled ? 'text-navy' : 'text-white'}`}
              aria-label="Menü"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>

          {/* Mobil Menü İçeriği */}
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 bg-[#FAF9F6]/98 backdrop-blur-xl shadow-2xl p-6 flex flex-col gap-4 md:hidden border-b border-line"
            >
              {[
                { label: 'Nasıl Çalışır', href: '#how' },
                { label: 'Paketler', href: '#packages' },
                { label: 'Hakkımızda', href: '/hakkimizda' },
                { label: 'İletişim', href: '/iletisim' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-navy font-medium text-base no-underline"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Link href="/auth/login" className="text-sub font-medium no-underline" onClick={() => setMobileOpen(false)}>
                Giriş Yap
              </Link>
            </motion.div>
          )}
        </motion.nav>
      )}
    </AnimatePresence>
  )
}

// ── HERO ──
function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center px-6 md:px-15 pt-28 pb-20">
      <div className="absolute inset-0">
        <Image
          src="/images/Second Screen/Tangerine_Garden.jpg"
          alt=""
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center', filter: 'blur(1px)', transform: 'scale(1.2)' }}
          draggable={false}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[rgba(13,43,13,0.62)]" />
      </div>

      <div className="relative z-10 text-center max-w-[900px]">
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={0}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/15 rounded-full px-5 py-2 text-xs font-bold tracking-widest uppercase text-white/90 mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-citrus animate-pulse" />
          Türkiye&apos;nin İlk Oyunlaştırılmış Ağaç Kiralama Platformu
        </motion.div>

        <motion.h1
          variants={fadeUp} initial="hidden" animate="visible" custom={1}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-black leading-none text-white mb-5"
        >
          Kendi Yetiştirdiğin<br />
          <em className="italic text-citrus relative">
            Meyveyi Ye
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute bottom-[-4px] left-0 right-0 h-[3px] bg-gradient-to-r from-citrus to-gold rounded-sm origin-left"
            />
          </em>
        </motion.h1>

        <motion.p
          variants={fadeUp} initial="hidden" animate="visible" custom={2}
          className="text-base md:text-lg font-light leading-relaxed text-white/70 max-w-[560px] mx-auto mb-10"
        >
          Dörtyol&apos;dan sofrana — <strong className="text-gold font-bold">aracısız, oyunlaştırılmış, gerçek.</strong><br />
          Ağacını kirala, büyüt, hasat zamanı kapına gelsin.
        </motion.p>

        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={3}
          className="flex items-center justify-center gap-4 flex-wrap mb-14"
        >
          <Link
            href="/onkayit"
            className="inline-flex items-center gap-2.5 bg-citrus text-white px-8 py-4 rounded-full text-base font-bold tracking-wide no-underline transition-all hover:bg-citrus2 hover:-translate-y-1 shadow-xl shadow-citrus/45"
          >
            🍊 Ağaç Sahiplenmek İstiyorum!
          </Link>
          <a
            href="#how"
            className="inline-flex items-center gap-2.5 bg-white/10 backdrop-blur-lg text-white px-8 py-4 rounded-full text-base font-semibold tracking-wide no-underline transition-all hover:bg-white/18 hover:-translate-y-0.5 border border-white/25"
          >
            🧑‍🌾 Ağacımı Kiralamak İstiyorum!
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
      >
        <div className="w-5 h-9 border-[1.5px] border-white/30 rounded-xl flex justify-center pt-1.5">
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-[3px] h-1.5 bg-white/60 rounded-sm"
          />
        </div>
        <span className="text-[0.6rem] tracking-widest uppercase">Keşfet</span>
      </motion.div>
    </section>
  )
}

// ── HOW IT WORKS ──
export function HowItWorks() {
  const [activeCity, setActiveCity] = useState<string | null>(null)
  const [selectedCity, setSelectedCity] = useState<string | null>(null)
  const [showFarmers, setShowFarmers] = useState(false)
  
  // Mobil cihaz algılayıcısı
  const [isMobile, setIsMobile] = useState(false)

  // Pilot illerin renklerini ayarlamak için CSS enjekte et
  useEffect(() => {
    // Harita yüklendikten sonra renkleri uygula
    const applyColors = () => {
      // Pilot iller: Adana=1, Kahramanmaraş=46, Kilis=79, Gaziantep=27, Hatay=31, Osmaniye=80
      const highlightedCityPlates = ['1', '46', '79', '27', '31', '80']
      
      highlightedCityPlates.forEach(plateNumber => {
        const cityElement = document.getElementById(plateNumber)
        
        if (cityElement) {
          const pathElement = cityElement.querySelector('path')
          
          if (pathElement) {
            pathElement.setAttribute('fill', '#B5E61D')
            pathElement.style.fill = '#B5E61D'
          }
        }
      })
    }

    // CSS ile hover rengini override et
    const style = document.createElement('style')
    style.innerHTML = `
      #1 path, #46 path, #79 path, #27 path, #31 path, #80 path {
        fill: #B5E61D !important;
      }
      #1:hover path, #46:hover path, #79:hover path, #27:hover path, #31:hover path, #80:hover path {
        fill: #A5D60D !important;
      }
    `
    document.head.appendChild(style)

    // Harita render edilene kadar bekle
    const timer = setTimeout(applyColors, 500)
    
    return () => {
      clearTimeout(timer)
      document.head.removeChild(style)
    }
  }, [showFarmers, isMobile])

  const steps = [
    { num: '01', icon: '🌱', title: 'Ağacını Seç', desc: "Ağacına özel bir isim ver ve kendi meyveni yetiştirme serüvenine hemen başla." },
    { num: '02', icon: '📸', title: 'Süreci Takip Et', desc: 'Çiçeklenme, meyve verme — her aşamada çiftçi sana fotoğraf gönderir.' },
    { num: '03', icon: '📦', title: 'Hasatını Al', desc: "Kasım'da taze mandalinalar kutuyla kapına gelir. Aracı yok, ekstra maliyet yok." },
    { num: '04', icon: '🏅', title: 'Sertifikanı Kap', desc: '%5 bereket bağışı ve karbon sertifikaları ile temiz bir dünya için senin de çorbaya tuzun olsun.' },
  ]

  const closeFarmersPanel = () => {
    setShowFarmers(false)
    setSelectedCity(null)
  }

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    handleResize() 
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (showFarmers && isMobile) {
      setTimeout(() => {
        document.getElementById('farmer-panel')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }, 150)
    }
  }, [showFarmers, isMobile])

  return (
    <section id="how" className="py-20 md:py-28 px-6 md:px-15 bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto">
        
        {/* ÜST KISIM: BAŞLIK VE ADIMLAR */}
        <div className="mb-16 md:mb-20">
          <div className="mb-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="text-xs font-bold tracking-widest uppercase text-forest mb-4 pl-5 relative before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-3 before:h-0.5 before:bg-forest before:rounded-sm"
            >
              Nasıl Çalışır?
            </motion.div>

            <motion.h2 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl font-bold text-navy leading-tight mb-5"
            >
              4 ADIMDA,<br /><em className="italic text-citrus">Bahçenden sofrana!</em>
            </motion.h2>

            <motion.p initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              className="text-base font-light leading-relaxed text-sub max-w-[600px]"
            >
              İstediğin ağacı seç, yetiştir, takip et — hasat zamanı kendi ağacının meyvesi kapında.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 md:gap-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 py-6 border-b border-line md:[&:nth-last-child(-n+2)]:border-none last:border-none relative group cursor-default"
              >
                <span className="font-serif text-xs font-bold text-hint absolute top-6 left-0 tracking-wider">{step.num}</span>
                <div className="w-13 h-13 rounded-2xl bg-pale flex items-center justify-center text-2xl shrink-0 ml-8 transition-all duration-300 group-hover:bg-citrus group-hover:scale-105">
                  {step.icon}
                </div>
                <div>
                  <div className="font-serif text-lg font-semibold text-navy mb-1">{step.title}</div>
                  <div className="text-sm font-light leading-relaxed text-sub">{step.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ALT KISIM: HARİTA & PANEL */}
        <div className="relative w-full shadow-2xl rounded-3xl overflow-hidden border border-line bg-white">
          
          <div className="px-4 md:px-6 py-4 border-b border-line bg-off flex justify-between items-center z-20 relative">
            <div>
              <div className="text-sm font-bold tracking-widest uppercase text-forest">TREELY ŞU AN 6 İLDE AKTİF! — Hatay, Kahramanmaraş, Kilis, Gaziantep, Osmaniye, Adana</div>
              <div className="text-sm text-sub mt-1">
                Sahiplenmeye uygun ağaçları görmek için HATAY'ı seç.
              </div>
            </div>
            {showFarmers && (
              <button 
                onClick={closeFarmersPanel}
                className="hidden md:block text-sm font-bold text-citrus hover:underline bg-transparent border-none cursor-pointer"
              >
                Tüm Haritayı Gör ⤢
              </button>
            )}
          </div>

          <div className="flex flex-col md:flex-row h-auto md:h-[540px] relative">
            
            <AnimatePresence>
              {showFarmers && (
                <motion.div
                  key="farmer-panel"
                  id="farmer-panel"
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: isMobile ? '100%' : 380 }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="order-2 md:order-1 h-[400px] md:h-full border-t md:border-t-0 md:border-r border-line bg-white flex flex-col shrink-0 z-10 overflow-hidden"
                >
                  <div className="w-full md:w-[380px] h-full flex flex-col p-5 md:p-6 shrink-0">
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="font-serif text-2xl font-bold text-navy flex items-center gap-2">
                        🍊 Hatay Çiftçileri
                      </h4>
                      <button 
                        onClick={closeFarmersPanel} 
                        className="md:hidden text-lg text-sub bg-transparent border-none cursor-pointer font-bold"
                        aria-label="Paneli kapat"
                      >
                        ✕
                      </button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                      {HATAY_FARMERS.map((farmer) => (
                        <motion.div 
                          key={farmer.id}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          className="flex items-center gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-line/50 hover:border-citrus/40 transition-colors"
                        >
                          <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-sm">
                            <Image 
                              src={farmer.image} 
                              alt={farmer.name} 
                              fill 
                              sizes="64px"
                              className="object-cover" 
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-base font-bold text-navy truncate">{farmer.name}</div>
                            <div className="text-xs text-forest font-medium uppercase tracking-wider mt-0.5">{farmer.location}</div>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {farmer.fruits.map(fruit => (
                                <span key={fruit} className="text-[10px] bg-white border border-line px-2.5 py-0.5 rounded-full text-sub shadow-sm whitespace-nowrap">
                                  {fruit}
                                </span>
                              ))}
                            </div>
                          </div>
                          <button className="bg-citrus text-white px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-citrus2 transition-transform active:scale-95 border-none cursor-pointer shadow-md shadow-citrus/20 shrink-0">
                            Seç
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div 
              layout
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="order-1 md:order-2 flex-1 bg-[#FAF9F6] relative p-4 md:p-8 flex flex-col justify-center items-center h-[350px] md:h-full overflow-hidden"
            >
              <motion.div 
                animate={{ 
                  scale: showFarmers 
                    ? (isMobile ? 1 : 2.8) 
                    : (isMobile ? 1.2 : 3.8),   
                }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="w-full h-full max-w-[700px] flex items-center justify-center origin-center"
              >
                <TurkeyMap
                  showTooltip
                  hoverable
                  customStyle={{ idleColor: '#d1dbdd', hoverColor: '#E87820' }}
                  onHover={(city: { name: string }) => setActiveCity(city.name)}
                  onClick={(city: { name: string }) => {
                    setSelectedCity(city.name)
                    if (city.name === 'Hatay') {
                      setShowFarmers(true)
                    } else {
                      setShowFarmers(false)
                    }
                  }}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  )
}

// ── STATS BAR ──
function StatsBar() {
  const stats = [
    { n: 48, l: 'Dalından kapına taze taze', prefix: ' Saate' },
    { n: 100, l: 'Hasat Garantisi', prefix: '%' },
    { prefix: "ÇKS Belgeli", l: "Tarım Bakanlığı onaylı çiftçiler" },
    { n: 40, l: 'Market fiyatlarından düşük', prefix: 'TL/Kg' },
  ]

  return (
    <section className="py-16 md:py-20 px-6 md:px-15" style={{ background: 'linear-gradient(135deg, #E87820 0%, #C86010 60%, #9A4010 100%)' }}>
      <div className="max-w-[1000px] mx-auto grid grid-cols-2 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`text-center py-5 px-5 ${i < 3 ? 'md:border-r md:border-white/15' : ''} ${i < 2 ? 'border-b md:border-b-0 border-white/15' : ''}`}
          >
            <span className="font-serif text-3xl md:text-4xl font-bold text-white block leading-none">
              {stat.n ? <><CountUp target={stat.n} />{stat.prefix}</> : stat.prefix || stat.l}
            </span>
            <span className="text-xs text-white/70 font-normal tracking-widest uppercase mt-1.5 block">{stat.l}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

// ── PACKAGES ──
function PackagesSection() {
  const packages = [
    { name: 'Minik Fidan', price: '590', kg: 15, delivery: 1, pricePerKg: 40, featured: false, features: ['1 Mandalina Ağacı Hissesi', 'Dijital Ağaç İsimlendirme', 'Aylık Özet', 'Hasat Takip Bildirimleri', 'Çiftçi Profili & Fotoğraflar Albümü','Hasat Şenlikleri Katılım Hakkı'] },
    { name: 'Kızıl Çam', price: '1.090', kg: 30, delivery: 2, pricePerKg: 37, featured: true, features: ['2 Mandalina Ağacı Hissesi', 'Tüm "Minik Fidan" Özellikleri','Ağaç Üzerinde Fiziki İsim Kartı', 'Haftalık Özet', 'Gerçek Bahçe Ziyaretleri', 'Blockchain Tabanlı Sertifikasyon'] },
    { name: 'Ulu Çınar', price: '1.690', kg: 45, delivery: 3, pricePerKg: 37, featured: false, features: ['3 Mandalina Ağacı Hissesi', 'Tüm "Kızıl Çam" Özellikleri', 'Yeni Özelliklere Erken Erişim','Öğretici Ağaç Bakım Rehberi','Ağaç Üzerinde Fiziki Fotoğraf','Özel Şeflerden Tarifler','Öncelikli Müşteri Destek Hizmeti'] },
  ]

  return (
    <section id="packages" className="py-20 md:py-28 px-6 md:px-15 bg-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
          <div className="text-xs font-bold tracking-widest uppercase text-forest mb-4 flex items-center justify-center gap-2">
            <span className="w-3 h-0.5 bg-forest rounded-sm" />Paketler<span className="w-3 h-0.5 bg-forest rounded-sm" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-4">Sana uygun <em className="italic text-citrus">paketi seç!</em></h2>
          <p className="text-base font-light text-sub max-w-[500px] mx-auto">Paylaşımlı ağaç kiralama hizmeti sayesinde hasat döneminde taze mandalina doğrudan kapında.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-[1250px] mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-white rounded-[28px] overflow-hidden border-[2.5px] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer ${
                pkg.featured ? 'border-family-pkg-border shadow-xl md:scale-110' : 'border-line'
              }`}
            >
              <div className={`px-7 pt-8 pb-6 border-b border-family-pkg-border ${pkg.featured ? 'bg-family-pkg' : ''}`}>
                {pkg.featured && (
                  <span className="inline-block bg-forest text-white rounded-full px-3.5 py-1 text-[0.62rem] font-bold tracking-wider uppercase mb-4">
                    ⭐ En Çok Tercih Edilen
                  </span>
                )}
                <div className={`text-xs font-bold tracking-widest uppercase mb-2.5 ${pkg.featured ? 'text-forest' : 'text-hint'}`}>{pkg.name}</div>
                <div className={`font-serif text-5xl font-bold leading-none ${pkg.featured ? 'text-navy' : 'text-navy'}`}>
                  {pkg.price}<span className={`font-sans text-sm font-light ${pkg.featured ? 'text-forest/80' : 'text-hint'}`}> TL/sezon</span>
                </div>
                <div className={`inline-flex items-center gap-1.5 mt-2.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                  pkg.featured ? 'bg-white/30 text-forest' : 'bg-pale text-forest'
                }`}>
                  🍊 {pkg.kg} kg · {pkg.delivery} teslimat · {pkg.pricePerKg} TL/kg
                </div>
              </div>

              <div className={`px-7 pt-6 pb-7 ${pkg.featured ? 'bg-family-pkg' : ''}` }>
                <ul className="flex flex-col gap-2.5 mb-6 text-left">
                  {pkg.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-base font-light leading-relaxed ${pkg.featured ? 'text-forest/90' : 'text-sub'}`}>
                      <span className={`w-[18px] h-[18px] rounded-full flex items-center justify-center text-[0.6rem] shrink-0 mt-0.5 ${
                        pkg.featured ? 'bg-white/30 text-forest' : 'bg-mint text-olive'
                      }`}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/onkayit"
                    className={`block w-full py-3.5 rounded-full border-none font-sans text-base font-bold tracking-wide text-center no-underline transition-all hover:-translate-y-0.5 ${
                    pkg.featured
                      ? 'bg-forest text-white shadow-lg shadow-forest/30 hover:bg-forest-light'
                      : 'bg-pale text-forest hover:bg-mint'
                  }`}
                >
                  Hemen Başla →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA SECTION ──
function CTASection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-15 bg-[#FAF9F6]">
      <div className="max-w-[860px] mx-auto relative overflow-hidden rounded-[32px] px-8 md:px-20 py-16 md:py-20 text-center"
        style={{ background: 'linear-gradient(160deg, #0D2B0D, #163D16)' }}
      >
        <div className="absolute top-[-40%] right-[-10%] w-[60%] h-[200%] bg-[radial-gradient(ellipse,rgba(74,168,52,.12),transparent_65%)]" />
        <div className="absolute bottom-[-30%] left-[-10%] w-[50%] h-[180%] bg-[radial-gradient(ellipse,rgba(232,120,32,.08),transparent_65%)]" />

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative z-10">
          <div className="text-xs font-bold tracking-widest uppercase text-forest-light mb-3.5">🌱 Bir sonraki sezon seni bekliyor</div>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight mb-3.5">
            Ağacını kirala,<br />hasadını kap!
          </h2>
          <p className="text-sm font-light text-white/65 mb-9">Hemen önkaydını yaptır, Hatay/Dörtyol&apos;daki ağacını seç ve maceraya başla.</p>

          <Link
            href="/onkayit"
            className="inline-flex items-center gap-2 bg-citrus text-white px-8 py-4 rounded-full text-base font-bold tracking-wide no-underline transition-all hover:bg-citrus2 hover:-translate-y-1 shadow-xl shadow-citrus/40"
          >
            🍊 Hemen Önkayıt Yaptır!
          </Link>
          <p className="text-xs text-white/40 mt-3.5">Ücretsiz kayıt · Kredi kartı gerekmez</p>
        </motion.div>
      </div>
    </section>
  )
}

// ── FOOTER ──
function Footer() {
  return (
    <footer className="bg-navy px-6 md:px-15 pt-16 pb-9 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          <div className="max-w-[280px]">
            <Link href="/" className="mb-3 inline-flex items-center no-underline">
              <Image
                src="/images/Logo/Treely.png"
                alt="Treely Logo"
                width={112}
                height={34}
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-sm font-light text-white/45 leading-relaxed">
              Türkiye&apos;nin ilk oyunlaştırılmış ağaç kiralama platformu. Anadolu&apos;dan sofranıza.
            </p>
          </div>

          {[
            { title: 'Platform', links: [{ l: 'Nasıl Çalışır', h: '#how' }, { l: 'Paketler', h: '#packages' }, { l: 'Dashboard', h: '/dashboard' }] },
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
  )
}

// ── MAIN PAGE ──
export default function HomePage() {
  return (
    <main className="bg-[#FAF9F6]">
      <Navbar />
      <Hero />
      <HowItWorks />
      <StatsBar />
      <PackagesSection />
      <CTASection />
      <Footer />
    </main>
  )
}