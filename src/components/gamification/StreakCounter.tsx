'use client'

import { motion } from 'framer-motion'

interface StreakCounterProps {
  streak: number
}

export default function StreakCounter({ streak }: StreakCounterProps) {
  const milestones = [7, 30, 100]
  const nextMilestone = milestones.find((m) => m > streak) || streak + 10

  return (
    <div className="bg-white rounded-2xl p-5 border border-line shadow-sm">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <motion.div
            animate={streak > 0 ? { scale: [1, 1.15, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-3xl"
          >
            🔥
          </motion.div>
          <div>
            <div className="text-xs font-bold text-hint tracking-wider uppercase">Günlük Seri</div>
            <div className="font-serif text-2xl font-bold text-navy">{streak} gün</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-hint">Sonraki rozet</div>
          <div className="text-sm font-bold text-citrus">{nextMilestone} gün</div>
        </div>
      </div>

      {/* Streak dots */}
      <div className="flex gap-1 mt-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={i}
            className={`flex-1 h-2 rounded-full transition-colors ${
              i < (streak % 7 || (streak > 0 ? 7 : 0)) ? 'bg-gradient-to-r from-citrus to-gold' : 'bg-pale'
            }`}
          />
        ))}
      </div>
      <div className="text-[0.6rem] text-hint mt-1 text-center">Bu haftaki serin</div>
    </div>
  )
}
