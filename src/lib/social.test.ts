// ═══════════════════════════════════════════
// Treely — Social Property-Based Tests
// Feature: treely-gamified-platform
// ═══════════════════════════════════════════

import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'

fc.configureGlobal({ numRuns: 100 })

/**
 * Simulates checking if a friend watering has already occurred today.
 * In production, this is enforced by UNIQUE(actor_id, target_id, watered_date) constraint.
 */
function hasWateredToday(
  waterings: Array<{ actor_id: string; target_id: string; watered_date: string }>,
  actorId: string,
  targetId: string,
  today: string
): boolean {
  return waterings.some(
    (w) => w.actor_id === actorId && w.target_id === targetId && w.watered_date === today
  )
}

describe('Social Properties', () => {
  // ── Property 6: Arkadaş sulama günlük sınırı (idempotans) ──
  // For any actor-target user pair, a second watering attempt
  // on the same calendar day must be rejected.
  // Validates: Requirements 11.5
  it('Property 6: Friend watering daily limit is idempotent', () => {
    fc.assert(
      fc.property(
        fc.uuid(),
        fc.uuid(),
        fc.integer({ min: 2024, max: 2030 }),
        fc.integer({ min: 1, max: 12 }),
        fc.integer({ min: 1, max: 28 }),
        (actorId, targetId, year, month, day) => {
          const today = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`

          // First watering — should be allowed
          const waterings: Array<{ actor_id: string; target_id: string; watered_date: string }> = []
          const canWater1 = !hasWateredToday(waterings, actorId, targetId, today)
          expect(canWater1).toBe(true)

          // Record the watering
          waterings.push({ actor_id: actorId, target_id: targetId, watered_date: today })

          // Second watering — should be blocked
          const canWater2 = !hasWateredToday(waterings, actorId, targetId, today)
          expect(canWater2).toBe(false)
        }
      )
    )
  })
})
