'use server'

// ═══════════════════════════════════════════
// Treely — Package Server Actions
// ═══════════════════════════════════════════

import { createClient } from '@/lib/supabase/server'
import { purchaseSchema } from '@/lib/validations/package'
import { PACKAGE_CONFIG } from '@/lib/types'
import type { PackageType } from '@/lib/types'

export async function purchasePackage(userId: string, packageType: PackageType) {
  const supabase = await createClient()

  // Validate
  const parsed = purchaseSchema.safeParse({ package_type: packageType })
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const config = PACKAGE_CONFIG[packageType]
  const seasonYear = new Date().getFullYear()

  // Check for existing active package of same type
  const { data: existingPkg } = await supabase
    .from('packages')
    .select('id')
    .eq('user_id', userId)
    .eq('package_type', packageType)
    .eq('status', 'active')
    .single()

  if (existingPkg) {
    return { error: 'Bu tip için zaten aktif bir paketiniz var' }
  }

  // Find best tree (highest available capacity) — Property 11
  const { data: trees } = await supabase
    .from('trees')
    .select('*')
    .eq('status', 'active')
    .gte('available_capacity_kg', config.capacity_kg)
    .order('available_capacity_kg', { ascending: false })
    .limit(1)

  if (!trees || trees.length === 0) {
    return { error: 'Uygun ağaç bulunamadı. Lütfen daha sonra tekrar deneyin.' }
  }

  const selectedTree = trees[0]

  // Decrease tree capacity — Property 7 (CHECK constraint prevents negative)
  const { error: updateError } = await supabase
    .from('trees')
    .update({
      available_capacity_kg: selectedTree.available_capacity_kg - config.capacity_kg,
    })
    .eq('id', selectedTree.id)

  if (updateError) {
    return { error: 'Kapasite güncellenemedi' }
  }

  // Create package record
  const { data: pkg, error: pkgError } = await supabase
    .from('packages')
    .insert({
      user_id: userId,
      tree_id: selectedTree.id,
      package_type: packageType,
      capacity_kg: config.capacity_kg,
      price_tl: config.price_tl,
      status: 'active',
      season_year: seasonYear,
    })
    .select()
    .single()

  if (pkgError || !pkg) {
    // Rollback tree capacity
    await supabase
      .from('trees')
      .update({
        available_capacity_kg: selectedTree.available_capacity_kg,
      })
      .eq('id', selectedTree.id)
    return { error: 'Paket oluşturulamadı' }
  }

  return { packageId: pkg.id, treeId: selectedTree.id }
}

export async function cancelPackage(userId: string, packageId: string) {
  const supabase = await createClient()

  // Get package details
  const { data: pkg } = await supabase
    .from('packages')
    .select('*')
    .eq('id', packageId)
    .eq('user_id', userId)
    .eq('status', 'active')
    .single()

  if (!pkg) {
    return { error: 'Aktif paket bulunamadı' }
  }

  // Cancel package
  const { error: cancelError } = await supabase
    .from('packages')
    .update({ status: 'cancelled' })
    .eq('id', packageId)

  if (cancelError) {
    return { error: 'Paket iptal edilemedi' }
  }

  // Release capacity back to tree
  const { data: tree } = await supabase
    .from('trees')
    .select('available_capacity_kg')
    .eq('id', pkg.tree_id)
    .single()

  if (tree) {
    await supabase
      .from('trees')
      .update({
        available_capacity_kg: tree.available_capacity_kg + pkg.capacity_kg,
      })
      .eq('id', pkg.tree_id)
  }

  // XP Refund (calculate based on package actions)
  const xpRefund = pkg.capacity_kg * 2 // Simple refund formula
  const { data: profile } = await supabase
    .from('profiles')
    .select('xp')
    .eq('id', userId)
    .single()

  if (profile) {
    const newXP = Math.max(0, profile.xp - xpRefund)
    await supabase
      .from('profiles')
      .update({ xp: newXP })
      .eq('id', userId)
  }

  return { xpRefund }
}
