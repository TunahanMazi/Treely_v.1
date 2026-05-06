'use server'

// ═══════════════════════════════════════════
// Treely — Profile Server Actions
// ═══════════════════════════════════════════

import { createClient } from '@/lib/supabase/server'
import { deliveryAddressSchema } from '@/lib/validations/profile'
import type { DeliveryAddress } from '@/lib/types'

export async function updateDeliveryAddress(userId: string, address: DeliveryAddress) {
  const supabase = await createClient()

  const parsed = deliveryAddressSchema.safeParse(address)
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const { error } = await supabase
    .from('profiles')
    .update({ delivery_address: parsed.data })
    .eq('id', userId)

  if (error) {
    return { error: 'Adres güncellenemedi' }
  }

  return { success: true }
}

export async function getHarvestHistory(userId: string) {
  const supabase = await createClient()

  const { data } = await supabase
    .from('packages')
    .select('*, trees(location)')
    .eq('user_id', userId)
    .eq('status', 'completed')
    .order('season_year', { ascending: false })

  return data || []
}
