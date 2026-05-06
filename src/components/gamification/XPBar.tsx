'use client'

import { motion } from 'framer-motion'
import { getLevelThreshold } from '@/lib/gamification'

interface XPBarProps {
  xp: number
  level: number
}

export default function XPBar({ xp, level }: XPBarProps) {
  // getLevelThreshold(n) returns XP needed to REACH level n
  const currentLevelStart = getLevelThreshold(level)
  const nextLevelStart = getLevelThreshold(level + 1)
  const xpIntoLevel = xp - currentLevelStart
  const xpNeeded = nextLevelStart - currentLevelStart
  const progress = xpNeeded > 0 ? (xpIntoLevel / xpNeeded) * 100 : 0
  const clampedProgress = Math.max(0, Math.min(100, progress))

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-citrus/5 rounded-full blur-3xl pointer-events-none transition-all group-hover:bg-citrus/10" />

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3.5">
          <motion.div 
            initial={{ scale: 0.8, rotate: -10 }} 
            animate={{ scale: 1, rotate: 0 }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-citrus to-gold flex items-center justify-center text-white font-serif font-bold text-xl shadow-[0_8px_16px_rgba(232,120,32,0.3)] relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.4)0%,transparent_50%)]" />
            {level}
          </motion.div>
          <div>
            <div className="text-[0.65rem] font-bold text-hint tracking-[0.2em] uppercase mb-0.5">Seviye İlerlemesi</div>
            <div className="font-serif text-2xl font-black text-navy">{xp.toLocaleString()} <span className="text-sm font-sans font-medium text-sub">XP</span></div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[0.65rem] font-bold text-hint tracking-[0.2em] uppercase mb-0.5">Hedef</div>
          <div className="text-sm font-bold text-navy bg-off px-3 py-1 rounded-full">{nextLevelStart.toLocaleString()} XP</div>
        </div>
      </div>

      <div className="relative h-4 bg-off rounded-full overflow-hidden shadow-inner border border-white/50">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clampedProgress}%` }}
          transition={{ duration: 1.5, type: 'spring', damping: 20 }}
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-forest to-forest-light rounded-full relative overflow-hidden"
        >
          {/* Animated light sweep */}
          <motion.div 
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] transform -skew-x-12"
          />
        </motion.div>
      </div>
      
      <div className="flex justify-between mt-2.5 px-1 relative z-10">
        <span className="text-xs font-medium text-sub">{xpIntoLevel} / {xpNeeded} XP Kaldı</span>
        <span className="text-xs font-bold text-citrus">{clampedProgress.toFixed(0)}%</span>
      </div>
    </div>
  )
}
