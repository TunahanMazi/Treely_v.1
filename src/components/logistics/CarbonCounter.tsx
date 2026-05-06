'use client'

import { motion } from 'framer-motion'
import { calculateCO2 } from '@/lib/gamification'

interface CarbonCounterProps {
  capacityKg: number
}

export default function CarbonCounter({ capacityKg }: CarbonCounterProps) {
  const co2 = calculateCO2(capacityKg)

  return (
    <div className="bg-gradient-to-br from-forest to-navy rounded-2xl p-5 text-white shadow-sm">
      <div className="flex items-center gap-3 mb-3">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="text-3xl"
        >
          🌍
        </motion.div>
        <div>
          <div className="text-xs font-bold text-white/60 tracking-wider uppercase">Karbon Ayak İzi Tasarrufu</div>
          <div className="font-serif text-2xl font-bold">{co2} kg CO₂/yıl</div>
        </div>
      </div>
      <div className="flex gap-3 mt-3">
        <div className="flex-1 bg-white/10 rounded-xl p-3 text-center">
          <div className="text-lg font-bold">{capacityKg} kg</div>
          <div className="text-[0.6rem] text-white/50">Kiralanan Kapasite</div>
        </div>
        <div className="flex-1 bg-white/10 rounded-xl p-3 text-center">
          <div className="text-lg font-bold">{Math.round(co2 / 12)} 🌳</div>
          <div className="text-[0.6rem] text-white/50">Ağaç Eşdeğeri</div>
        </div>
      </div>
    </div>
  )
}
