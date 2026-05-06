'use server'

// ═══════════════════════════════════════════
// Treely — Admin Server Actions
// ═══════════════════════════════════════════

import { createClient } from '@/lib/supabase/server'
import { treeSchema, shipmentSchema, trackingNumberSchema } from '@/lib/validations/admin'
import type { ShipmentStatus } from '@/lib/types'

export async function createTree(input: { location: string; total_capacity_kg?: number; status?: string }) {
  const supabase = await createClient()
  const parsed = treeSchema.safeParse(input)
  if (!parsed.success) return { error: parsed.error.issues[0].message }

  const { data, error } = await supabase
    .from('trees')
    .insert({
      location: parsed.data.location,
      total_capacity_kg: parsed.data.total_capacity_kg,
      available_capacity_kg: parsed.data.total_capacity_kg,
      status: parsed.data.status,
    })
    .select()
    .single()

  if (error) return { error: 'Ağaç oluşturulamadı' }
  return { tree: data }
}

export async function updateTree(treeId: string, input: { location?: string; status?: string }) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('trees')
    .update(input)
    .eq('id', treeId)

  if (error) return { error: 'Ağaç güncellenemedi' }
  return { success: true }
}

export async function deleteTree(treeId: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('trees')
    .delete()
    .eq('id', treeId)

  if (error) return { error: 'Ağaç silinemedi' }
  return { success: true }
}

export async function updateShipmentStatus(packageId: string, status: ShipmentStatus) {
  const supabase = await createClient()

  const parsed = shipmentSchema.safeParse({ package_id: packageId, status })
  if (!parsed.success) return { error: parsed.error.issues[0].message }

  const { error } = await supabase
    .from('packages')
    .update({ shipment_status: status })
    .eq('id', packageId)

  if (error) return { error: 'Durum güncellenemedi' }

  // If delivered, award İlk Hasat badge
  if (status === 'delivered') {
    const { data: pkg } = await supabase
      .from('packages')
      .select('user_id')
      .eq('id', packageId)
      .single()

    if (pkg) {
      await supabase
        .from('user_badges')
        .upsert(
          { user_id: pkg.user_id, badge_key: 'ilk_hasat' },
          { onConflict: 'user_id,badge_key' }
        )

      await supabase.from('notifications').insert({
        user_id: pkg.user_id,
        type: 'harvest',
        title: 'Hasatınız Teslim Edildi!',
        body: 'Taze mandalinalarınız kapınıza ulaştı. Afiyet olsun! 🍊',
      })
    }
  }

  return { success: true }
}

export async function assignTrackingNumber(packageId: string, trackingNo: string) {
  const supabase = await createClient()

  const parsed = trackingNumberSchema.safeParse({ package_id: packageId, tracking_number: trackingNo })
  if (!parsed.success) return { error: parsed.error.issues[0].message }

  const { error } = await supabase
    .from('packages')
    .update({ tracking_number: trackingNo })
    .eq('id', packageId)

  if (error) return { error: 'Takip numarası güncellenemedi' }
  return { success: true }
}

export async function uploadTreeMedia(treeId: string, formData: FormData) {
  const supabase = await createClient()
  const file = formData.get('file') as File
  const season = formData.get('season') as string

  if (!file || !season) return { error: 'Dosya ve mevsim gerekli' }

  const ext = file.name.split('.').pop()
  const path = `tree-media/${treeId}/${season}/${Date.now()}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('tree-media')
    .upload(path, file)

  if (uploadError) return { error: 'Dosya yüklenemedi' }

  const { data: urlData } = supabase.storage.from('tree-media').getPublicUrl(path)

  const { error: insertError } = await supabase
    .from('tree_media')
    .insert({
      tree_id: treeId,
      season,
      url: urlData.publicUrl,
      media_type: file.type.startsWith('video/') ? 'video' : 'image',
    })

  if (insertError) return { error: 'Medya kaydı oluşturulamadı' }
  return { url: urlData.publicUrl }
}

export async function getAdminMetrics() {
  const supabase = await createClient()

  const [trees, users, packages] = await Promise.all([
    supabase.from('trees').select('id', { count: 'exact' }).eq('status', 'active'),
    supabase.from('profiles').select('id', { count: 'exact' }),
    supabase.from('packages').select('id', { count: 'exact' }).eq('status', 'active'),
  ])

  return {
    activeTrees: trees.count || 0,
    totalUsers: users.count || 0,
    activePackages: packages.count || 0,
  }
}
