'use client'

import { motion } from 'framer-motion'

interface WaterDropEffectProps {
  onComplete?: () => void
}

export default function WaterDropEffect({ onComplete }: WaterDropEffectProps) {
  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -20, opacity: 1 }}
          animate={{ y: 200, opacity: 0 }}
          transition={{
            duration: 1.5 + Math.random(),
            delay: Math.random() * 0.5,
            ease: 'easeIn',
          }}
          onAnimationComplete={i === 0 ? onComplete : undefined}
          className="absolute"
          style={{ left: `${20 + Math.random() * 60}%` }}
        >
          <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
            <path d="M5 0 Q0 8 5 14 Q10 8 5 0Z" fill="rgba(100,180,255,.7)" />
          </svg>
        </motion.div>
      ))}

      {/* Splash at bottom */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.5, 0], opacity: [0, 0.6, 0] }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-[35%] left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-blue-300/40"
      />
    </div>
  )
}
