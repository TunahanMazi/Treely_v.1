'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function WelcomePage() {
  const router = useRouter()
  const [clicked, setClicked] = useState(false)
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([])
  const [showGuide, setShowGuide] = useState(true)

  const buttonRef = useRef<HTMLButtonElement>(null)
  const svgPathRef = useRef<SVGPathElement>(null)
  const arrowHeadRef = useRef<SVGPathElement>(null)

  const handleCrateClick = () => {
    setClicked(true)
    setShowGuide(false)
    
    // Narenciye patlama parçacıkları
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100 - 50,
      y: Math.random() * -80 - 30,
    }))
    setParticles(newParticles)

    // Patlama efektinden sonra ana sayfaya yönlendir
    setTimeout(() => {
      router.push('/home')
    }, 500)
  }

  useEffect(() => {
    // Mobilde (dokunmatik cihazlarda) ok işaretini ve kaydırma ipucunu gizle
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) setShowGuide(false)

    const handleScroll = () => {
      if (window.scrollY > 24) setShowGuide(false)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Fareyi takip eden SVG Kılavuz Oku
  useEffect(() => {
    if (!showGuide) return
    
    let animationFrameId: number
    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }
    window.addEventListener('mousemove', handleMouseMove)

    const drawArrow = () => {
      if (buttonRef.current && svgPathRef.current && arrowHeadRef.current) {
        const rect = buttonRef.current.getBoundingClientRect()
        // Kasanın merkez koordinatlarını al
        const targetX = rect.left + rect.width / 2
        const targetY = rect.top + rect.height * 0.2

        const dx = targetX - mouseX
        const dy = targetY - mouseY
        const dist = Math.hypot(dx, dy)

        if (dist > 40) {
          const midX = (mouseX + targetX) / 2
          const midY = (mouseY + targetY) / 2
          const offset = Math.min(180, dist * 0.45)
          const t = Math.max(-1, Math.min(1, (mouseY - targetY) / 220))
          const controlX = midX
          const controlY = midY + offset * t

          const path = `M ${mouseX} ${mouseY} Q ${controlX} ${controlY} ${targetX} ${targetY}`
          svgPathRef.current.setAttribute('d', path)

          const angle = Math.atan2(targetY - controlY, targetX - controlX)
          const headLen = 12
          const headPath = `M ${targetX} ${targetY} L ${targetX - headLen * Math.cos(angle - Math.PI / 6)} ${targetY - headLen * Math.sin(angle - Math.PI / 6)} M ${targetX} ${targetY} L ${targetX - headLen * Math.cos(angle + Math.PI / 6)} ${targetY - headLen * Math.sin(angle + Math.PI / 6)}`
          arrowHeadRef.current.setAttribute('d', headPath)
          
          const opacity = Math.min(0.95, Math.max(0, (dist - 40) / 420))
          svgPathRef.current.style.opacity = opacity.toString()
          arrowHeadRef.current.style.opacity = opacity.toString()
        } else {
          svgPathRef.current.style.opacity = '0'
          arrowHeadRef.current.style.opacity = '0'
        }
      }
      animationFrameId = requestAnimationFrame(drawArrow)
    }
    
    drawArrow()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [showGuide])

  return (
    <main className="relative w-full h-[100dvh] overflow-hidden bg-[#0D2B0D]">
      
      {/* ==========================================
          1. MASAÜSTÜ (DESKTOP) KATMANI
          (Sadece tablet ve üzeri ekranlarda görünür: hidden md:block)
          ========================================== */}
      <div 
        className="hidden md:block absolute"
        style={{
          top: '50%',
          left: '39%',
          transform: 'translate(-39%, -50%)',
          minWidth: '100vw',
          minHeight: '100dvh',
          aspectRatio: '2754 / 1536',
        }}
      >
        <Image
          src="/images/First Screen/16-9 Son with grayscale.webp"
          alt="Treely Manav"
          fill
          priority
          quality={95}
          style={{ objectFit: 'fill' }}
          draggable={false}
        />
        
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 85% 75% at 50% 50%, transparent 50%, rgba(0,0,0,0.3) 100%)',
        }} />

        <motion.button
          ref={buttonRef} // SVG Oku sadece masaüstünde çalışacağı için ref buraya veriliyor
          onClick={handleCrateClick}
          aria-label="Portakal kasasına gir — ana sayfaya geç"
          className="absolute z-30 border-none bg-transparent cursor-pointer outline-none"
          style={{
            left: '29.88%',
            top: '62.69%',
            width: '17.57%',
            height: '27.86%',
            clipPath: 'polygon(26% 0%, 97% 2%, 100% 12%, 93% 100%, 5% 100%, 0% 88%)',
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          <AnimatePresence>
            {clicked && (
              <motion.div
                key="ripple"
                initial={{ opacity: 0.8, scale: 0.5 }}
                animate={{ opacity: 0, scale: 2.2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="absolute inset-0 pointer-events-none bg-[rgba(232,120,32,0.35)]"
                style={{ clipPath: 'polygon(26% 0%, 97% 2%, 100% 12%, 93% 100%, 5% 100%, 0% 88%)' }}
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 1, x: '0%', y: '0%', scale: 1 }}
                animate={{ opacity: 0, x: `${p.x}px`, y: `${p.y}px`, scale: 0.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="absolute left-1/2 top-1/2 w-3 h-3 rounded-full pointer-events-none bg-[#E87820]"
              />
            ))}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* ==========================================
          2. MOBİL (MOBILE) KATMANI
          (Sadece mobil ekranlarda görünür: block md:hidden)
          ========================================== */}
      <div 
        className="block md:hidden absolute inset-0"
        style={{
          minWidth: '100vw',
          minHeight: '100dvh',
        }}
      >
        <Image
          src="/images/First Screen/mobil.png" 
          alt="Treely Manav Mobile"
          fill
          priority
          quality={95}
          style={{ objectFit: 'cover', objectPosition: 'center' }} 
          draggable={false}
        />
        
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 85% 75% at 50% 50%, transparent 50%, rgba(0,0,0,0.3) 100%)',
        }} />

        <motion.button
          onClick={handleCrateClick}
          aria-label="Portakal kasasına gir — ana sayfaya geç"
          className="absolute z-30 border-none bg-transparent cursor-pointer outline-none"
          style={{
            // DİKKAT: Mobil tasarımındaki kasanın konumuna göre bu değerleri güncellemelisin
            left: '25%',   // Kasa soldan % kaçta başlıyor?
            top: '60%',    // Kasa yukarıdan % kaçta başlıyor?
            width: '50%',  // Kasanın genişliği % kaç?
            height: '25%', // Kasanın yüksekliği % kaç?
          }}
          whileTap={{ scale: 0.97 }}
        >
          <AnimatePresence>
            {clicked && (
              <motion.div
                key="ripple-mobile"
                initial={{ opacity: 0.8, scale: 0.5 }}
                animate={{ opacity: 0, scale: 2.2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="absolute inset-0 pointer-events-none bg-[rgba(232,120,32,0.35)] rounded-2xl"
              />
            )}
          </AnimatePresence>
          <AnimatePresence>
            {particles.map((p) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 1, x: '0%', y: '0%', scale: 1 }}
                animate={{ opacity: 0, x: `${p.x}px`, y: `${p.y}px`, scale: 0.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="absolute left-1/2 top-1/2 w-3 h-3 rounded-full pointer-events-none bg-[#E87820]"
              />
            ))}
          </AnimatePresence>
        </motion.button>
      </div>


      {/* SVG Kılavuz Oku (Sadece masaüstünde) */}
      {showGuide && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 hidden md:block">
          <path ref={svgPathRef} stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeDasharray="10 6" fill="none" />
          <path ref={arrowHeadRef} stroke="rgba(255,255,255,0.8)" strokeWidth="2" fill="none" />
        </svg>
      )}

      {/* Treely Logo */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="absolute top-6 left-6 z-[60]"
      >
        <Image
          src="/images/Logo/Treely.png"
          alt="Treely Logo"
          width={160}
          height={48}
          className="h-12 w-auto drop-shadow-lg"
          priority
        />
      </motion.div>

      {/* Alt Keşfet İpucu */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/60 pointer-events-none"
      >
      </motion.div>

      {/* Tıklama Sonrası Kararma Efekti */}
      <AnimatePresence>
        {clicked && (
          <motion.div
            key="fade"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 z-40 pointer-events-none bg-[rgba(13,43,13,0.6)]"
          />
        )}
      </AnimatePresence>
    </main>
  )
}