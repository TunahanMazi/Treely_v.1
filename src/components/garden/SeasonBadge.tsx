'use client'

import type { GardenSeason } from '@/lib/types'
import { getSeasonDisplayName, getSeasonEmoji } from '@/lib/season'

interface SeasonBadgeProps {
  season: GardenSeason
}

const seasonStyles: Record<GardenSeason, string> = {
  dormant: 'bg-[#E8EEF4] text-[#4A5A70]',
  blossom: 'bg-[#FFE8F0] text-[#C04080]',
  fruit: 'bg-[#FFF0E0] text-[#A06020]',
  harvest: 'bg-[#F0E8D8] text-[#6A5020]',
}

export default function SeasonBadge({ season }: SeasonBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${seasonStyles[season]}`}>
      {getSeasonEmoji(season)} {getSeasonDisplayName(season)}
    </span>
  )
}
