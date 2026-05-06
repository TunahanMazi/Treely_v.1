'use server'

// ═══════════════════════════════════════════
// Treely — Social Server Actions
// ═══════════════════════════════════════════

import { createClient } from '@/lib/supabase/server'
import { FRIEND_WATER_XP } from '@/lib/types'

export async function waterFriendTree(actorId: string, targetUserId: string) {
  const supabase = await createClient()
  const today = new Date().toISOString().split('T')[0]

  // Check daily limit — Property 6 (idempotent)
  const { data: existing } = await supabase
    .from('friend_waterings')
    .select('id')
    .eq('actor_id', actorId)
    .eq('target_id', targetUserId)
    .eq('watered_date', today)
    .single()

  if (existing) {
    return { success: false, error: 'Bugün bu arkadaşınızı zaten suladınız' }
  }

  // Record watering
  const { error } = await supabase
    .from('friend_waterings')
    .insert({ actor_id: actorId, target_id: targetUserId, watered_date: today })

  if (error) {
    return { success: false, error: 'Sulama kaydedilemedi' }
  }

  // Award XP to both users
  for (const uid of [actorId, targetUserId]) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('xp')
      .eq('id', uid)
      .single()

    if (profile) {
      await supabase
        .from('profiles')
        .update({ xp: profile.xp + FRIEND_WATER_XP })
        .eq('id', uid)
    }
  }

  return { success: true }
}

export async function sendFriendRequest(requesterId: string, addresseeId: string) {
  const supabase = await createClient()

  if (requesterId === addresseeId) {
    return { error: 'Kendinize arkadaşlık isteği gönderemezsiniz' }
  }

  // Check if friendship already exists
  const { data: existing } = await supabase
    .from('friendships')
    .select('id, status')
    .or(`and(requester_id.eq.${requesterId},addressee_id.eq.${addresseeId}),and(requester_id.eq.${addresseeId},addressee_id.eq.${requesterId})`)
    .single()

  if (existing) {
    return { error: existing.status === 'accepted' ? 'Zaten arkadaşsınız' : 'İstek zaten gönderildi' }
  }

  const { error } = await supabase
    .from('friendships')
    .insert({ requester_id: requesterId, addressee_id: addresseeId })

  if (error) {
    return { error: 'İstek gönderilemedi' }
  }

  // Send notification
  await supabase.from('notifications').insert({
    user_id: addresseeId,
    type: 'friend_request',
    title: 'Yeni Arkadaşlık İsteği',
    body: 'Birileri senin bahçıvan arkadaşın olmak istiyor!',
  })

  return { success: true }
}

export async function acceptFriendRequest(userId: string, friendshipId: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('friendships')
    .update({ status: 'accepted' })
    .eq('id', friendshipId)
    .eq('addressee_id', userId)

  if (error) {
    return { error: 'İstek kabul edilemedi' }
  }

  return { success: true }
}

export async function searchUsers(query: string) {
  const supabase = await createClient()

  const { data } = await supabase
    .from('profiles')
    .select('id, username, full_name, level, xp')
    .ilike('username', `%${query}%`)
    .limit(10)

  return data || []
}
