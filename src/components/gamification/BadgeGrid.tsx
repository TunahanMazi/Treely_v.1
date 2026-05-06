'use client'

import { motion } from 'framer-motion'

interface Badge {
  key: string
  name: string
  description: string
  icon: string
  awarded: boolean
}

interface BadgeGridProps {
  badges: Badge[]
}

const allBadges: Badge[] = [
  { key: 'ilk_hasat', name: 'İlk Hasat', description: 'İlk hasatını tamamladın!', icon: '🏆', awarded: false },
  { key: 'cicek_ustasi', name: 'Çiçek Ustası', description: "Level 5'e ulaştın!", icon: '🌸', awarded: false },
  { key: 'sadik_bahcivan', name: 'Sadık Bahçıvan', description: '30 gün arka arkaya!', icon: '🌟', awarded: false },
  { key: 'streak_7', name: '7 Gün Serisi', description: '7 gün üst üste aktif!', icon: '🔥', awarded: false },
  { key: 'streak_100', name: '100 Gün Serisi', description: '100 gün üst üste aktif!', icon: '💎', awarded: false },
]

export default function BadgeGrid({ badges }: BadgeGridProps) {
  const awardedKeys = badges.filter((b) => b.awarded).map((b) => b.key)
  const merged = allBadges.map((b) => ({ ...b, awarded: awardedKeys.includes(b.key) }))

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gold/5 rounded-full blur-3xl pointer-events-none transition-all group-hover:bg-gold/10" />

      <h3 className="font-serif text-xl font-bold text-navy mb-5 relative z-10 flex items-center gap-2">
        🏅 Rozetlerim
      </h3>
      
      <div className="grid grid-cols-5 gap-3 relative z-10">
        {merged.map((badge, i) => (
          <motion.div
            key={badge.key}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, type: "spring" }}
            whileHover={badge.awarded ? { scale: 1.1, rotate: [-5, 5, -5, 0] } : {}}
            className={`flex flex-col items-center justify-center aspect-square gap-1.5 p-2 rounded-2xl text-center transition-all cursor-default relative overflow-hidden ${
              badge.awarded
                ? 'bg-gradient-to-br from-white to-pale border border-white shadow-[0_4px_12px_rgba(74,168,52,0.15)]'
                : 'bg-off opacity-40 grayscale border border-line/40'
            }`}
            title={badge.description}
          >
            {badge.awarded && (
               <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.8),transparent)] pointer-events-none" />
            )}
            <span className="text-2xl drop-shadow-sm relative z-10">{badge.icon}</span>
            <span className="text-[0.55rem] font-bold text-navy leading-tight relative z-10">{badge.name}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 text-[0.65rem] font-bold tracking-widest uppercase text-hint text-center relative z-10">
        <span className="text-forest-light">{awardedKeys.length}</span> / {allBadges.length} rozet
      </div>
    </div>
  )
}
