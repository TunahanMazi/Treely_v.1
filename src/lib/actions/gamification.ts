'use server'

// ═══════════════════════════════════════════
// Treely — Gamification Server Actions
// ═══════════════════════════════════════════

import { createClient } from '@/lib/supabase/server'
import { getLevelThreshold, calculateLevel } from '@/lib/gamification'
import type { BadgeKey } from '@/lib/types'

export async function completeTask(userId: string, taskId: string) {
  const supabase = await createClient()
  const today = new Date().toISOString().split('T')[0]

  // Check if task already completed today (idempotency — Property 3)
  const { data: existing } = await supabase
    .from('task_completions')
    .select('id')
    .eq('user_id', userId)
    .eq('task_id', taskId)
    .eq('completed_date', today)
    .single()

  if (existing) {
    return { error: 'Bugün bu görevi zaten tamamladınız', alreadyCompleted: true }
  }

  // Insert task completion
  const { error: insertError } = await supabase
    .from('task_completions')
    .insert({ user_id: userId, task_id: taskId, completed_date: today })

  if (insertError) {
    return { error: 'Görev tamamlanamadı' }
  }

  // Get task XP reward
  const { data: task } = await supabase
    .from('task_definitions')
    .select('xp_reward')
    .eq('id', taskId)
    .single()

  const xpReward = task?.xp_reward || 10

  // Get current user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('xp, level, streak, last_task_date')
    .eq('id', userId)
    .single()

  if (!profile) return { error: 'Profil bulunamadı' }

  let totalXPGain = xpReward

  // Check if all tasks completed today → bonus 50 XP
  const { data: allTasks } = await supabase
    .from('task_definitions')
    .select('id')

  const { data: todayCompletions } = await supabase
    .from('task_completions')
    .select('task_id')
    .eq('user_id', userId)
    .eq('completed_date', today)

  const allTasksCompleted = allTasks &&
    todayCompletions &&
    allTasks.length > 0 &&
    todayCompletions.length >= allTasks.length

  if (allTasksCompleted) {
    totalXPGain += 50
  }

  // Update XP and streak
  const newXP = profile.xp + totalXPGain
  const newLevel = calculateLevel(newXP)
  const leveledUp = newLevel > profile.level

  // Calculate streak
  let newStreak = profile.streak
  if (profile.last_task_date === today) {
    // Already did a task today, streak stays
  } else if (
    profile.last_task_date &&
    new Date(today).getTime() - new Date(profile.last_task_date).getTime() <= 86400000
  ) {
    newStreak += 1
  } else {
    newStreak = 1
  }

  // Update profile
  await supabase
    .from('profiles')
    .update({
      xp: newXP,
      level: newLevel,
      streak: newStreak,
      last_task_date: today,
    })
    .eq('id', userId)

  // Check for badge awards
  const badges: BadgeKey[] = []

  // Level 5 badge
  if (newLevel >= 5) {
    await awardBadge(userId, 'cicek_ustasi')
    badges.push('cicek_ustasi')
  }

  // Streak badges
  if (newStreak >= 7) {
    await awardBadge(userId, 'streak_7')
    badges.push('streak_7')
  }
  if (newStreak >= 30) {
    await awardBadge(userId, 'sadik_bahcivan')
    badges.push('sadik_bahcivan')
  }
  if (newStreak >= 100) {
    await awardBadge(userId, 'streak_100')
    badges.push('streak_100')
  }

  // Level up notification
  if (leveledUp) {
    await supabase.from('notifications').insert({
      user_id: userId,
      type: 'level_up',
      title: `Seviye ${newLevel}!`,
      body: `Tebrikler! Seviye ${newLevel}'e ulaştınız. Yeni XP hedefi: ${getLevelThreshold(newLevel + 1)}`,
    })
  }

  return {
    xp: totalXPGain,
    newLevel: leveledUp ? newLevel : undefined,
    badges,
    allTasksCompleted: allTasksCompleted || false,
    newStreak,
  }
}

async function awardBadge(userId: string, badgeKey: BadgeKey) {
  const supabase = await createClient()

  // Idempotent badge award (Property 4) — UNIQUE constraint handles duplicates
  const { error } = await supabase
    .from('user_badges')
    .upsert(
      { user_id: userId, badge_key: badgeKey },
      { onConflict: 'user_id,badge_key' }
    )

  if (!error) {
    // Create notification
    const { data: badge } = await supabase
      .from('badge_definitions')
      .select('name, description')
      .eq('key', badgeKey)
      .single()

    if (badge) {
      await supabase.from('notifications').insert({
        user_id: userId,
        type: 'badge',
        title: `Yeni Rozet: ${badge.name}`,
        body: badge.description,
      })
    }
  }
}
