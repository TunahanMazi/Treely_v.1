// ═══════════════════════════════════════════
// Treely — Season Calculation
// ═══════════════════════════════════════════

import type { GardenSeason } from './types'

/**
 * Determines the garden season based on the calendar month.
 * month 12,1,2 → 'dormant'  (Uykuda: Ara–Şub)
 * month 3,4,5  → 'blossom'  (Çiçek: Mar–May)
 * month 6,7,8  → 'fruit'    (Meyve: Haz–Ağu)
 * month 9,10,11 → 'harvest' (Hasat: Eyl–Kas)
 */
export function getGardenSeason(month: number): GardenSeason {
  if (month === 12 || month === 1 || month === 2) return 'dormant'
  if (month >= 3 && month <= 5) return 'blossom'
  if (month >= 6 && month <= 8) return 'fruit'
  if (month >= 9 && month <= 11) return 'harvest'
  // Fallback — should never happen for valid months (1-12)
  return 'dormant'
}

/**
 * Returns the Turkish display name for a garden season.
 */
export function getSeasonDisplayName(season: GardenSeason): string {
  const names: Record<GardenSeason, string> = {
    dormant: 'Uykuda',
    blossom: 'Çiçek',
    fruit: 'Meyve',
    harvest: 'Hasat',
  }
  return names[season]
}

/**
 * Returns the emoji for a garden season.
 */
export function getSeasonEmoji(season: GardenSeason): string {
  const emojis: Record<GardenSeason, string> = {
    dormant: '❄️',
    blossom: '🌸',
    fruit: '🍊',
    harvest: '📦',
  }
  return emojis[season]
}

/**
 * Returns the current season based on today's date.
 */
export function getCurrentSeason(): GardenSeason {
  const month = new Date().getMonth() + 1
  return getGardenSeason(month)
}
