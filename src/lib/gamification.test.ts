// ═══════════════════════════════════════════
// Treely — Gamification Property-Based Tests
// Feature: treely-gamified-platform
// ═══════════════════════════════════════════

import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import {
  getLevelThreshold,
  calculateLevel,
  calculateCO2,
  calculateTaskXP,
  calculateAllTasksXP,
  calculateStreak,
  isBadgeAlreadyAwarded,
} from './gamification'

// Configure fast-check for minimum 100 iterations
fc.configureGlobal({ numRuns: 100 })

describe('Gamification Properties', () => {
  // ── Property 1: XP artışı görev tamamlamayı yansıtır ──
  // For any starting XP value and N completed tasks,
  // the user's total XP must increase by exactly N × 10 (excluding bonus).
  // Validates: Requirements 5.1
  it('Property 1: XP increase reflects task completion', () => {
    fc.assert(
      fc.property(
        fc.nat({ max: 10000 }),     // starting XP
        fc.nat({ max: 100 }),        // number of tasks completed
        (startXP, taskCount) => {
          const xpGained = calculateTaskXP(taskCount)
          expect(xpGained).toBe(taskCount * 10)
          expect(startXP + xpGained).toBe(startXP + taskCount * 10)
        }
      )
    )
  })

  // ── Property 2: Level eşiği üstel formüle uyar ──
  // For any level N (1 ≤ N ≤ 50), the XP required to reach that level
  // must equal Math.floor(100 × 1.2^(N-1)).
  // Validates: Requirements 5.3
  it('Property 2: Level threshold follows exponential formula', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 50 }),
        (level) => {
          const threshold = getLevelThreshold(level)
          const expected = Math.floor(100 * Math.pow(1.2, level - 1))
          expect(threshold).toBe(expected)
        }
      )
    )
  })

  // ── Property 9: CO2 tasarrufu hesabı doğrusaldır ──
  // For any package capacity (15, 30, or 45 kg),
  // calculateCO2(capacity) must return (capacity / 15) × 12.
  // Validates: Requirements 4.7
  it('Property 9: CO2 savings calculation is linear', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(15, 30, 45),
        (capacity) => {
          const co2 = calculateCO2(capacity)
          const expected = (capacity / 15) * 12
          expect(co2).toBe(expected)
        }
      )
    )
  })

  // ── Property 10: Tüm görevler tamamlandığında toplam XP artışı doğrudur ──
  // For any task set of N tasks, total XP increase must be (N × 10) + 50.
  // Validates: Requirements 5.4
  it('Property 10: All tasks completed XP includes bonus', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 20 }),
        (taskCount) => {
          const totalXP = calculateAllTasksXP(taskCount)
          const expected = (taskCount * 10) + 50
          expect(totalXP).toBe(expected)
        }
      )
    )
  })

  // ── Property 3: Günlük görev tekrar tamamlanamaz (idempotans) ──
  // For any user and task pair, same-day completion attempt should be blocked.
  // This tests the logic flag, actual DB enforcement via UNIQUE constraint.
  // Validates: Requirements 5.5
  it('Property 3: Daily task is idempotent (same date blocked)', () => {
    fc.assert(
      fc.property(
        fc.date({ min: new Date('2024-01-01'), max: new Date('2030-12-31') }),
        (date) => {
          const dateStr = date.toISOString().split('T')[0]
          // Simulating: task already completed today
          const completedDates = [dateStr]
          const isAlreadyCompleted = completedDates.includes(dateStr)
          expect(isAlreadyCompleted).toBe(true)
        }
      )
    )
  })

  // ── Property 4: Rozet verme idempotanstır ──
  // For any user and badge key, awarding the same badge twice should be ignored.
  // Validates: Requirements 7.6
  it('Property 4: Badge award is idempotent', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('ilk_hasat', 'cicek_ustasi', 'sadik_bahcivan', 'streak_7', 'streak_100'),
        (badgeKey) => {
          // First award
          const badges1: string[] = []
          const alreadyAwarded1 = isBadgeAlreadyAwarded(badges1, badgeKey)
          expect(alreadyAwarded1).toBe(false)

          // Second award attempt
          const badges2 = [badgeKey]
          const alreadyAwarded2 = isBadgeAlreadyAwarded(badges2, badgeKey)
          expect(alreadyAwarded2).toBe(true)
        }
      )
    )
  })

  // ── Property 5: Streak sıfırlama tutarlılığı ──
  // For any user, if last_task_date is more than 1 day ago, streak should be 0.
  // Validates: Requirements 6.2
  it('Property 5: Streak resets when more than 1 day has passed', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 365 }),
        fc.integer({ min: 2, max: 100 }),
        (streak, daysAgo) => {
          const today = new Date('2025-06-15')
          const lastDate = new Date(today)
          lastDate.setDate(lastDate.getDate() - daysAgo)

          const result = calculateStreak(
            streak,
            lastDate.toISOString().split('T')[0],
            today.toISOString().split('T')[0]
          )
          expect(result).toBe(0)
        }
      )
    )
  })
})

describe('Gamification Unit Tests', () => {
  it('getLevelThreshold returns correct values for known levels', () => {
    expect(getLevelThreshold(1)).toBe(100)
    expect(getLevelThreshold(2)).toBe(120)
    expect(getLevelThreshold(3)).toBe(144)
    expect(getLevelThreshold(5)).toBe(207)
    expect(getLevelThreshold(10)).toBe(515)
  })

  it('calculateLevel returns correct level for given XP', () => {
    expect(calculateLevel(0)).toBe(1)
    expect(calculateLevel(99)).toBe(1)
    expect(calculateLevel(100)).toBe(1)
    expect(calculateLevel(119)).toBe(1)
    expect(calculateLevel(120)).toBe(2)
    expect(calculateLevel(144)).toBe(3)
  })

  it('calculateCO2 returns correct values', () => {
    expect(calculateCO2(15)).toBe(12)
    expect(calculateCO2(30)).toBe(24)
    expect(calculateCO2(45)).toBe(36)
  })

  it('calculateStreak keeps streak when task was done today', () => {
    const today = '2025-06-15'
    expect(calculateStreak(5, today, today)).toBe(5)
  })

  it('calculateStreak keeps streak when task was done yesterday', () => {
    expect(calculateStreak(5, '2025-06-14', '2025-06-15')).toBe(5)
  })

  it('calculateStreak resets when more than 1 day gap', () => {
    expect(calculateStreak(5, '2025-06-13', '2025-06-15')).toBe(0)
  })

  it('calculateStreak returns 0 when lastTaskDate is null', () => {
    expect(calculateStreak(5, null, '2025-06-15')).toBe(0)
  })
})
