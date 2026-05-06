'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useSound } from '@/hooks/useSound'

interface LevelUpModalProps {
  show: boolean
  level: number
  onClose: () => void
}

// Simple internal confetti component using framer motion
function Confetti() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; delay: number }>>([])

  useEffect(() => {
    const colors = ['#E87820', '#F09030', '#4A9030', '#5AAA38', '#D4A030', '#FFF8F0']
    const newParticles = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 600, // wider spread
      y: (Math.random() - 0.5) * 600,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.2
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{ 
            x: p.x, 
            y: p.y, 
            scale: [0, 1.5, 0], 
            opacity: [1, 1, 0],
            rotate: [0, Math.random() * 360]
          }}
          transition={{ duration: 1.5 + Math.random(), delay: p.delay, ease: "easeOut" }}
          className="absolute w-3 h-3 rounded-sm"
          style={{ backgroundColor: p.color }}
        />
      ))}
    </div>
  )
}

export default function LevelUpModal({ show, level, onClose }: LevelUpModalProps) {
  const { playSound } = useSound()

  useEffect(() => {
    if (show) {
      playSound('levelup')
    }
  }, [show, playSound])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <Confetti />
          
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 15, stiffness: 200 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-navy to-navy2 rounded-3xl p-8 max-w-sm w-full text-center shadow-[0_20px_60px_-15px_rgba(232,120,32,0.4)] border border-white/20 relative overflow-hidden"
          >
            {/* Ambient light inside modal */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-32 bg-[radial-gradient(ellipse_at_top,rgba(244,208,64,0.15),transparent_70%)] pointer-events-none" />

            <motion.div
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 2 }}
              className="text-6xl mb-4 relative z-10"
            >
              🎉
            </motion.div>
            <h2 className="font-serif text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-citrus to-gold mb-2 relative z-10">
              Seviye {level}!
            </h2>
            <p className="text-sm font-light text-white/70 mb-6 relative z-10">
              Tebrikler! Yeni seviyeye ulaştınız. Ağacınız büyümeye devam ediyor ve bahçeniz artık daha güzel.
            </p>
            <div className="flex justify-center gap-2 mb-8 relative z-10">
              {[...Array(Math.min(level, 5))].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15, scale: 0.5 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.15 * i, type: "spring" }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl shadow-inner border border-white/10"
                >
                  ⭐
                </motion.div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-citrus to-citrus2 text-white font-bold text-sm border-none cursor-pointer transition-all shadow-lg shadow-citrus/40 relative z-10"
            >
              Harika! 🌟
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
