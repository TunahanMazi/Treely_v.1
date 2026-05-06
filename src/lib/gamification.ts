// ═══════════════════════════════════════════
// Treely — Gamification Pure Functions
// ═══════════════════════════════════════════

/**
 * Calculates the XP threshold required to reach a given level.
 * Formula: Math.floor(100 * 1.2^(level - 1))
 */
export function getLevelThreshold(level: number): number {
  if (level < 1) return 0
  return Math.floor(100 * Math.pow(1.2, level - 1))
}

/**
 * Calculates which level a user is at given their total XP.
 * Finds the highest level N where getLevelThreshold(N) <= totalXP.
 */
export function calculateLevel(totalXP: number): number {
  if (totalXP < 0) return 1
  let level = 1
  while (getLevelThreshold(level + 1) <= totalXP) {
    level++
  }
  return level
}

/**
 * Calculates CO2 savings based on rented tree capacity.
 * Formula: (capacityKg / 15) * 12  (kg CO2 per year)
 */
export function calculateCO2(capacityKg: number): number {
  return (capacityKg / 15) * 12
}

/**
 * Calculates total XP gained from completing N tasks.
 * Each task gives TASK_XP_REWARD (10) XP.
 */
export function calculateTaskXP(taskCount: number): number {
  return taskCount * 10
}

/**
 * Calculates total XP when all daily tasks are completed.
 * Formula: (taskCount * 10) + 50 (bonus)
 */
export function calculateAllTasksXP(taskCount: number): number {
  return (taskCount * 10) + 50
}

/**
 * Determines if a streak should be reset based on last task date.
 * Returns 0 if more than 1 day has passed, current streak otherwise.
 */
export function calculateStreak(
  currentStreak: number,
  lastTaskDate: string | null,
  today: string
): number {
  if (!lastTaskDate) return 0

  const last = new Date(lastTaskDate)
  const now = new Date(today)

  // Reset time to start of day for comparison
  last.setHours(0, 0, 0, 0)
  now.setHours(0, 0, 0, 0)

  const diffMs = now.getTime() - last.getTime()
  const diffDays = diffMs / (1000 * 60 * 60 * 24)

  if (diffDays > 1) return 0
  return currentStreak
}

/**
 * Checks if a badge has already been awarded based on existing badge keys.
 * Returns true if badge already exists (award should be skipped).
 */
export function isBadgeAlreadyAwarded(
  existingBadgeKeys: string[],
  badgeKey: string
): boolean {
  return existingBadgeKeys.includes(badgeKey)
}
