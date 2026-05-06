'use client'

import { motion } from 'framer-motion'
import type { GardenSeason } from '@/lib/types'
import { getSeasonDisplayName, getSeasonEmoji } from '@/lib/season'
import WaterDropEffect from './WaterDropEffect'
import SeasonBadge from './SeasonBadge'

interface VirtualGardenProps {
  season: GardenSeason
  treeName?: string
  showWaterDrop?: boolean
  onWaterComplete?: () => void
}

const seasonColors: Record<GardenSeason, { sky: string; ground: string; canopy: string; trunk: string }> = {
  dormant: {
    sky: 'linear-gradient(180deg, #2A3A50 0%, #4A5A70 40%, #8A9AAA 100%)',
    ground: '#6A7A6A',
    canopy: '#4A5A3A',
    trunk: '#5A4030',
  },
  blossom: {
    sky: 'linear-gradient(180deg, #4A8ADA 0%, #8AB8F0 40%, #C0E8C0 100%)',
    ground: '#5AAA38',
    canopy: '#4A9030',
    trunk: '#8B5E3C',
  },
  fruit: {
    sky: 'linear-gradient(180deg, #0B2D4E 0%, #1A6FA0 40%, #5AAA38 100%)',
    ground: '#3A8A28',
    canopy: '#4A9030',
    trunk: '#8B5E3C',
  },
  harvest: {
    sky: 'linear-gradient(180deg, #8A4A10 0%, #CA7020 40%, #DAA040 100%)',
    ground: '#6A7A3A',
    canopy: '#7A8A40',
    trunk: '#6A4020',
  },
}

export default function VirtualGarden({ season, treeName = 'Güneş', showWaterDrop = false, onWaterComplete }: VirtualGardenProps) {
  const colors = seasonColors[season]

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
      <div className="flex items-center justify-between px-6 pt-5 pb-3">
        <h3 className="font-serif text-xl font-bold text-navy flex items-center gap-2">🌳 Sanal Bahçem</h3>
        <SeasonBadge season={season} />
      </div>

      <div className="relative h-[280px] md:h-[340px] overflow-hidden mx-4 mb-4 rounded-2xl shadow-inner border border-line/50">
        {/* Sky */}
        <motion.div
          key={season + '-sky'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
          style={{ background: colors.sky }}
        />

        {/* Sun/Moon */}
        {season === 'dormant' ? (
          <div className="absolute top-5 right-6 w-10 h-10 rounded-full bg-gradient-to-br from-[#C0C8D8] to-[#8090A0] shadow-[0_0_0_6px_rgba(160,170,190,.2)]" />
        ) : (
          <motion.div
            animate={{ boxShadow: ['0 0 0 8px rgba(244,208,64,.15)', '0 0 0 14px rgba(244,208,64,.25)', '0 0 0 8px rgba(244,208,64,.15)'] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-5 right-6 w-10 h-10 rounded-full bg-gradient-to-br from-[#fff7a0] to-[#f4d040]"
          />
        )}

        {/* Snow for dormant */}
        {season === 'dormant' && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, 300], opacity: [1, 0] }}
                transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }}
                className="absolute w-1.5 h-1.5 rounded-full bg-white/60"
                style={{ left: `${Math.random() * 100}%`, top: '-5px' }}
              />
            ))}
          </div>
        )}

        {/* Blossoms for blossom season */}
        {season === 'blossom' && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, 200], x: [0, 30, -20, 10], rotate: [0, 180, 360], opacity: [1, 0.5, 0] }}
                transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 4 }}
                className="absolute text-lg"
                style={{ left: `${20 + Math.random() * 60}%`, top: '10%' }}
              >
                🌸
              </motion.div>
            ))}
          </div>
        )}

        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-[35%]" style={{ background: colors.ground }} />

        {/* Tree */}
        <motion.div
          animate={{ rotate: [-1, 1, -1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[35%] left-1/2 -translate-x-1/2"
          style={{ transformOrigin: 'bottom center' }}
        >
          <svg width="160" height="200" viewBox="0 0 160 200" fill="none">
            {/* Trunk */}
            <rect x="72" y="110" width="16" height="90" rx="6" fill={colors.trunk} />
            {/* Canopy layers */}
            <ellipse cx="80" cy="90" rx="65" ry="60" fill={colors.canopy} opacity=".9" />
            <ellipse cx="60" cy="80" rx="45" ry="42" fill={colors.canopy} />
            <ellipse cx="100" cy="78" rx="42" ry="40" fill={colors.canopy} />
            <ellipse cx="80" cy="60" rx="50" ry="48" fill={season === 'dormant' ? '#5A6A4A' : '#5AAA40'} />
            <ellipse cx="80" cy="45" rx="38" ry="35" fill={season === 'dormant' ? '#6A7A5A' : '#6ABB50'} />
            {/* Highlight */}
            <ellipse cx="65" cy="42" rx="15" ry="12" fill="rgba(255,255,255,.1)" />

            {/* Fruits for fruit/harvest season */}
            {(season === 'fruit' || season === 'harvest') && (
              <>
                <circle cx="50" cy="80" r="8" fill="#E87820" /><circle cx="52" cy="77" r="3" fill="rgba(255,255,255,.35)" />
                <circle cx="110" cy="75" r="8" fill="#F09030" /><circle cx="112" cy="72" r="3" fill="rgba(255,255,255,.35)" />
                <circle cx="75" cy="55" r="9" fill="#E87820" /><circle cx="77" cy="52" r="3.2" fill="rgba(255,255,255,.35)" />
                <circle cx="95" cy="60" r="8" fill="#F09030" /><circle cx="97" cy="57" r="2.8" fill="rgba(255,255,255,.35)" />
                <circle cx="65" cy="95" r="7" fill="#E07010" />
                <circle cx="95" cy="90" r="7.5" fill="#E87820" /><circle cx="97" cy="87" r="2.5" fill="rgba(255,255,255,.3)" />
              </>
            )}

            {/* Blossoms for blossom season */}
            {season === 'blossom' && (
              <>
                <circle cx="50" cy="70" r="5" fill="#FFB0C8" opacity=".8" />
                <circle cx="110" cy="65" r="5" fill="#FFC0D0" opacity=".8" />
                <circle cx="75" cy="45" r="6" fill="#FFB0C8" opacity=".8" />
                <circle cx="95" cy="50" r="5" fill="#FFC0D0" opacity=".8" />
                <circle cx="60" cy="90" r="4" fill="#FFB0C8" opacity=".7" />
                <circle cx="100" cy="85" r="4" fill="#FFC0D0" opacity=".7" />
              </>
            )}
          </svg>
        </motion.div>

        {/* Tree name label */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-[38%] left-1/2 -translate-x-1/2 bg-white rounded-xl px-3 py-1.5 shadow-lg text-xs font-bold text-navy whitespace-nowrap"
        >
          🌳 &quot;{treeName}&quot;
        </motion.div>

        {/* Season info */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-lg px-3 py-1.5 text-xs font-bold text-navy shadow-md">
          {getSeasonEmoji(season)} {getSeasonDisplayName(season)} Dönemi
        </div>

        {/* Water drop effect */}
        {showWaterDrop && <WaterDropEffect onComplete={onWaterComplete} />}
      </div>
    </div>
  )
}
