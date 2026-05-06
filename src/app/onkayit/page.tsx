'use client'

import { createClient } from '@/lib/supabase/client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useRef } from 'react'

// ── ANIMATIONS ──
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
}

// ── INPUT COMPONENT ──
function FloatingInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  icon,
  placeholder,
  error,
}: {
  id: string
  label: string
  type?: string
  value: string
  onChange: (v: string) => void
  icon: string
  placeholder: string
  error?: string
}) {
  const [focused, setFocused] = useState(false)
  const active = focused || value.length > 0

  return (
    <div className="relative w-full">
      <div
        className={`relative flex items-center gap-4 rounded-xl border-2 px-5 py-4 transition-all duration-300 bg-white/5 backdrop-blur-md ${
          error
            ? 'border-red-500/70 bg-red-500/5'
            : focused
            ? 'border-citrus/80 bg-white/10 shadow-[0_4px_20px_rgba(232,120,32,0.15)]'
            : 'border-white/20 hover:border-white/40'
        }`}
      >
        <span className="text-2xl shrink-0 select-none opacity-80">{icon}</span>
        <div className="flex-1 relative flex flex-col justify-center">
          <label
            htmlFor={id}
            className={`absolute left-0 transition-all duration-300 pointer-events-none font-medium ${
              active
                ? '-top-6 text-[10px] tracking-widest uppercase text-citrus/90'
                : 'top-1/2 -translate-y-1/2 text-sm text-white/50'
            }`}
          >
            {label}
          </label>
          <input
            id={id}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={focused ? placeholder : ''}
            className="w-full bg-transparent outline-none border-none text-white text-base font-light placeholder:text-white/20 caret-citrus mt-1"
            autoComplete={type === 'email' ? 'email' : type === 'tel' ? 'tel' : 'name'}
          />
        </div>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="text-[11px] text-red-400 ml-2 font-medium overflow-hidden"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── CONFETTI PARTICLE ──
function SuccessParticles() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 400 - 200,
    y: Math.random() * -300 - 50,
    rotate: Math.random() * 1080 - 540,
    scale: Math.random() * 0.8 + 0.3,
    delay: Math.random() * 0.4,
    emoji: ['🍊', '🌿', '🍋', '🌱', '✨', '🎉', '🌳'][Math.floor(Math.random() * 7)],
  }))

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center z-50">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: p.scale }}
          animate={{
            opacity: 0,
            x: p.x,
            y: p.y,
            rotate: p.rotate,
            scale: 0,
          }}
          transition={{ duration: 2, delay: p.delay, ease: 'easeOut' }}
          className="absolute text-2xl"
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  )
}

// ── MAIN PAGE ──
export default function OnkayitPage() {
  const supabase = createClient() // BUNU EKLİYORUZ 👈
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [acceptPrivacy, setAcceptPrivacy] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; terms?: string; privacy?: string }>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, '')
    const cleaned = digits.startsWith('0') ? digits.slice(1) : digits
    if (cleaned.length <= 3) return cleaned
    if (cleaned.length <= 6) return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`
    if (cleaned.length <= 8) return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 8)} ${cleaned.slice(8, 10)}`
  }

  const handlePhoneChange = (value: string) => {
    setPhone(formatPhone(value))
  }

  const validate = () => {
    const newErrors: typeof errors = {}

    if (!name.trim()) newErrors.name = 'İsim soyisim zorunludur'
    else if (name.trim().split(' ').length < 2) newErrors.name = 'Lütfen adınızı ve soyadınızı girin'

    if (!email.trim()) newErrors.email = 'E-posta zorunludur'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Geçerli bir e-posta girin'

    const phoneDigits = phone.replace(/\D/g, '')
    if (!phone.trim()) newErrors.phone = 'Telefon numarası zorunludur'
    else if (phoneDigits.length < 10) newErrors.phone = 'Geçerli bir telefon numarası girin'

    if (!acceptTerms) newErrors.terms = 'Kullanım Koşulları\'nı kabul etmelisiniz'
    if (!acceptPrivacy) newErrors.privacy = 'Gizlilik Politikası\'nı kabul etmelisiniz'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Gerçek Supabase Veri Gönderimi 🚀
    const { error } = await supabase
      .from('onkayitlar')
      .insert([
        { 
          ad_soyad: name, 
          eposta: email, 
          telefon_no: phone.replace(/\s/g, '') // Veritabanına kaydederken boşlukları temizleyelim
        }
      ]);

    setLoading(false);

    if (error) {
      console.error('Kayıt Hatası:', error);
      alert('Sistem Hatası: ' + error.message);
    } else {
      // Başarılı olursa kendi yazdığınız zafer ekranına geçiş yapacak
      setSubmitted(true);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-forest font-sans">
      {/* Gelişmiş Arka Plan Görseli ve Gradientler */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/onkayit/steptodown.com400048.jpg"
          alt="Önkayıt Background"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center', filter: 'brightness(0.5)', transform: 'scale(1.02)' }}
          draggable={false}
          aria-hidden="true"
        />
        
        {/* Modern Işık Efektleri */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[radial-gradient(ellipse,rgba(232,120,32,0.15),transparent_70%)] blur-3xl mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[radial-gradient(ellipse,rgba(74,168,52,0.15),transparent_70%)] blur-3xl mix-blend-screen" />
      </div>

      {/* Treely Logo - Daha belirgin */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute top-8 left-8 md:top-10 md:left-12 z-50"
      >
        <Link href="/" className="inline-flex items-center no-underline hover:opacity-80 transition-opacity">
          <Image
            src="/images/Logo/Treely.png"
            alt="Treely Logo"
            width={160}
            height={48}
            className="h-12 w-auto drop-shadow-2xl"
            priority
          />
        </Link>
      </motion.div>

      {/* Ana İçerik Konteyneri */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-24">
        <div className="w-full max-w-[408px]">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[1.75rem] p-6 md:p-8 shadow-2xl"
              >
                {/* Üst Bilgi */}
                <motion.div
                  variants={fadeUp} initial="hidden" animate="visible" custom={0}
                  className="text-center mb-8"
                >
                  <div className="inline-flex items-center gap-2 bg-citrus/20 border border-citrus/30 rounded-full px-4 py-1.5 text-[10px] font-bold tracking-widest uppercase text-citrus-light mb-6 shadow-inner">
                    <span className="w-2 h-2 rounded-full bg-citrus animate-pulse shadow-[0_0_8px_rgba(232,120,32,0.8)]" />
                    2026 Sezonu İçin Önkayıt
                  </div>

                  <h1 className="font-serif text-2xl md:text-3xl font-bold text-white leading-snug mb-3">
                    Dalından Kopacak<br />
                    <span className="text-citrus">Tazeliğe</span> Hazır Mısın?
                  </h1>

                  <p className="text-sm font-light leading-relaxed text-white/60 mx-auto">
                    Hemen önkaydını tamamla, lansmanda öncelikli ol ve <strong className="text-white">kendi ağacını</strong> ilk sen seç.
                  </p>
                </motion.div>

                {/* Form */}
                <motion.form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  variants={fadeUp} initial="hidden" animate="visible" custom={1}
                  className="flex flex-col gap-4"
                >
                  <FloatingInput
                    id="onkayit-name"
                    label="Adınız ve Soyadınız"
                    value={name}
                    onChange={setName}
                    icon="🧑‍🌾"
                    placeholder="Örn: Ayşe Yılmaz"
                    error={errors.name}
                  />

                  <FloatingInput
                    id="onkayit-email"
                    label="E-posta Adresiniz"
                    type="email"
                    value={email}
                    onChange={setEmail}
                    icon="✉️"
                    placeholder="ornek@treely.com"
                    error={errors.email}
                  />

                  <FloatingInput
                    id="onkayit-phone"
                    label="Cep Telefonunuz"
                    type="tel"
                    value={phone}
                    onChange={handlePhoneChange}
                    icon="📱"
                    placeholder="5XX XXX XX XX"
                    error={errors.phone}
                  />

                  {/* Gönder Butonu */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.03 }}
                    whileTap={{ scale: loading ? 1 : 0.97 }}
                    className={`relative mt-4 w-full py-4 rounded-xl text-[15px] font-bold tracking-wider uppercase border-none cursor-pointer transition-all duration-300 overflow-hidden ${
                      loading
                        ? 'bg-white/10 text-white/50 cursor-not-allowed'
                        : 'bg-gradient-to-r from-citrus to-citrus2 text-white shadow-[0_8px_25px_rgba(232,120,32,0.4)] hover:shadow-[0_12px_35px_rgba(232,120,32,0.6)]'
                    }`}
                  >
                    {loading && (
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      {loading ? (
                        <>
                          <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="inline-block text-xl">⏳</motion.span>
                          İşleniyor...
                        </>
                      ) : (
                        <>Önkaydı Tamamla 🍊</>
                      )}
                    </span>
                  </motion.button>
                </motion.form>

                {/* Kullanım Koşulları & Gizlilik Politikası Checkboxları */}
                <motion.div
                  variants={fadeUp} initial="hidden" animate="visible" custom={2}
                  className="mt-5 flex flex-col gap-3"
                >
                  {/* Kullanım Koşulları */}
                  <div>
                    <label
                      htmlFor="accept-terms"
                      className="flex items-start gap-3 cursor-pointer group"
                    >
                      <div className="relative mt-0.5 shrink-0">
                        <input
                          id="accept-terms"
                          type="checkbox"
                          checked={acceptTerms}
                          onChange={(e) => { setAcceptTerms(e.target.checked); if (e.target.checked) setErrors((prev) => ({ ...prev, terms: undefined })) }}
                          className="sr-only peer"
                        />
                        <div className={`w-[18px] h-[18px] rounded-md border-2 transition-all duration-200 flex items-center justify-center ${
                          errors.terms
                            ? 'border-red-500/70 bg-red-500/10'
                            : acceptTerms
                            ? 'border-citrus bg-citrus shadow-[0_0_8px_rgba(232,120,32,0.3)]'
                            : 'border-white/30 bg-white/5 group-hover:border-white/50'
                        }`}>
                          {acceptTerms && (
                            <motion.svg
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                              className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none"
                            >
                              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </motion.svg>
                          )}
                        </div>
                      </div>
                      <span className="text-[12px] text-white/60 leading-relaxed select-none">
                        <Link href="/terms" className="text-white hover:text-citrus transition-colors underline decoration-white/30" onClick={(e) => e.stopPropagation()}>Kullanım Koşulları</Link>'nı okudum ve kabul ediyorum.
                      </span>
                    </label>
                    <AnimatePresence>
                      {errors.terms && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 4 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          className="text-[11px] text-red-400 ml-[30px] font-medium overflow-hidden"
                        >
                          {errors.terms}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Gizlilik Politikası */}
                  <div>
                    <label
                      htmlFor="accept-privacy"
                      className="flex items-start gap-3 cursor-pointer group"
                    >
                      <div className="relative mt-0.5 shrink-0">
                        <input
                          id="accept-privacy"
                          type="checkbox"
                          checked={acceptPrivacy}
                          onChange={(e) => { setAcceptPrivacy(e.target.checked); if (e.target.checked) setErrors((prev) => ({ ...prev, privacy: undefined })) }}
                          className="sr-only peer"
                        />
                        <div className={`w-[18px] h-[18px] rounded-md border-2 transition-all duration-200 flex items-center justify-center ${
                          errors.privacy
                            ? 'border-red-500/70 bg-red-500/10'
                            : acceptPrivacy
                            ? 'border-citrus bg-citrus shadow-[0_0_8px_rgba(232,120,32,0.3)]'
                            : 'border-white/30 bg-white/5 group-hover:border-white/50'
                        }`}>
                          {acceptPrivacy && (
                            <motion.svg
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                              className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none"
                            >
                              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </motion.svg>
                          )}
                        </div>
                      </div>
                      <span className="text-[12px] text-white/60 leading-relaxed select-none">
                        <Link href="/privacy" className="text-white hover:text-citrus transition-colors underline decoration-white/30" onClick={(e) => e.stopPropagation()}>Gizlilik Politikası</Link>'nı okudum ve kabul ediyorum.
                      </span>
                    </label>
                    <AnimatePresence>
                      {errors.privacy && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 4 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          className="text-[11px] text-red-400 ml-[30px] font-medium overflow-hidden"
                        >
                          {errors.privacy}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              /* ─── BAŞARI EKRANI ─── */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-10 md:p-12 shadow-2xl text-center relative overflow-hidden"
              >
                <SuccessParticles />

                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.3, type: 'spring', damping: 15 }}
                  className="w-28 h-28 rounded-full bg-gradient-to-tr from-green-500 to-green-400 flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(34,197,94,0.4)] relative z-10"
                >
                  <span className="text-5xl text-white">🎉</span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="font-serif text-3xl md:text-4xl font-bold text-white mb-4 relative z-10"
                >
                  Tebrikler, <span className="text-green-400">{name.split(' ')[0]}!</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-base font-light text-white/70 max-w-[320px] mx-auto mb-6 relative z-10"
                >
                  Önkaydın başarıyla oluşturuldu. Hasat zamanı yaklaşırken sana <strong className="text-white">{email}</strong> adresinden ulaşacağız.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="flex flex-col gap-4 relative z-10"
                >
                  <Link
                    href="/"
                    className="w-full py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold tracking-wide transition-colors border border-white/10"
                  >
                    Ana Sayfaya Dön
                  </Link>
                </motion.div>
              </motion.div>
            )}  
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}