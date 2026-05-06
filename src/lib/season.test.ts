// ═══════════════════════════════════════════
// Treely — Season Property-Based Tests
// Feature: treely-gamified-platform
// ═══════════════════════════════════════════

import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import { getGardenSeason } from './season'
import type { GardenSeason } from './types'

fc.configureGlobal({ numRuns: 100 })

describe('Season Properties', () => {
  // ── Property 8: Mevsim hesaplama deterministik ve kapsamlıdır ──
  // For any calendar month (1–12), getGardenSeason() must always return
  // the same GardenSeason value and produce one of the four seasons.
  // Validates: Requirements 8.1, 8.2
  it('Property 8: Season calculation is deterministic and comprehensive', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 12 }),
        (month) => {
          const season1 = getGardenSeason(month)
          const season2 = getGardenSeason(month)

          // Deterministic
          expect(season1).toBe(season2)

          // Must be one of the 4 seasons
          const validSeasons: GardenSeason[] = ['dormant', 'blossom', 'fruit', 'harvest']
          expect(validSeasons).toContain(season1)
        }
      )
    )
  })
})

describe('Season Unit Tests', () => {
  it('returns dormant for December, January, February', () => {
    expect(getGardenSeason(12)).toBe('dormant')
    expect(getGardenSeason(1)).toBe('dormant')
    expect(getGardenSeason(2)).toBe('dormant')
  })

  it('returns blossom for March, April, May', () => {
    expect(getGardenSeason(3)).toBe('blossom')
    expect(getGardenSeason(4)).toBe('blossom')
    expect(getGardenSeason(5)).toBe('blossom')
  })

  it('returns fruit for June, July, August', () => {
    expect(getGardenSeason(6)).toBe('fruit')
    expect(getGardenSeason(7)).toBe('fruit')
    expect(getGardenSeason(8)).toBe('fruit')
  })

  it('returns harvest for September, October, November', () => {
    expect(getGardenSeason(9)).toBe('harvest')
    expect(getGardenSeason(10)).toBe('harvest')
    expect(getGardenSeason(11)).toBe('harvest')
  })

  it('all 12 months are covered', () => {
    const seasons = new Set<GardenSeason>()
    for (let m = 1; m <= 12; m++) {
      seasons.add(getGardenSeason(m))
    }
    expect(seasons.size).toBe(4)
  })
})
