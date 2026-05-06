// ═══════════════════════════════════════════
// Treely — Core Type Definitions
// ═══════════════════════════════════════════

export type PackageType = '15kg' | '30kg' | '45kg'
export type ShipmentStatus = 'pending' | 'harvested' | 'packaged' | 'shipped' | 'delivered'
export type GardenSeason = 'dormant' | 'blossom' | 'fruit' | 'harvest'
export type BadgeKey = 'ilk_hasat' | 'cicek_ustasi' | 'sadik_bahcivan' | 'streak_7' | 'streak_100'
export type NotificationType = 'badge' | 'level_up' | 'harvest' | 'friend_request' | 'system'
export type UserRole = 'user' | 'admin'
export type TreeStatus = 'active' | 'inactive'
export type PackageStatus = 'active' | 'cancelled' | 'completed'
export type FriendshipStatus = 'pending' | 'accepted'
export type MediaType = 'image' | 'video'

export interface DeliveryAddress {
  name: string
  surname: string
  address: string
  city: string
  postal_code: string
  phone: string
}

export interface LevelThreshold {
  level: number
  requiredXP: number // Math.floor(100 * Math.pow(1.2, level - 1))
}

export interface Profile {
  id: string
  username: string
  full_name: string | null
  role: UserRole
  xp: number
  level: number
  streak: number
  last_task_date: string | null
  delivery_address: DeliveryAddress | null
  created_at: string
}

export interface Tree {
  id: string
  location: string
  total_capacity_kg: number
  available_capacity_kg: number
  status: TreeStatus
  created_at: string
}

export interface TreeMedia {
  id: string
  tree_id: string
  season: GardenSeason
  url: string
  media_type: MediaType
  uploaded_at: string
}

export interface Package {
  id: string
  user_id: string
  tree_id: string
  package_type: PackageType
  capacity_kg: number
  price_tl: number
  status: PackageStatus
  season_year: number
  shipment_status: ShipmentStatus
  tracking_number: string | null
  estimated_delivery: string | null
  created_at: string
}

export interface TaskDefinition {
  id: string
  name: string
  description: string | null
  xp_reward: number
  icon: string | null
}

export interface TaskCompletion {
  id: string
  user_id: string
  task_id: string
  completed_date: string
}

export interface BadgeDefinition {
  id: string
  key: BadgeKey
  name: string
  description: string | null
  icon: string | null
}

export interface UserBadge {
  id: string
  user_id: string
  badge_key: BadgeKey
  awarded_at: string
}

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  body: string | null
  is_read: boolean
  created_at: string
}

export interface Friendship {
  id: string
  requester_id: string
  addressee_id: string
  status: FriendshipStatus
  created_at: string
}

export interface FriendWatering {
  id: string
  actor_id: string
  target_id: string
  watered_date: string
}

// Package pricing map
export const PACKAGE_CONFIG: Record<PackageType, { capacity_kg: number; price_tl: number }> = {
  '15kg': { capacity_kg: 15, price_tl: 590 },
  '30kg': { capacity_kg: 30, price_tl: 1180 },
  '45kg': { capacity_kg: 45, price_tl: 1770 },
}

// Task XP reward
export const TASK_XP_REWARD = 10
export const ALL_TASKS_BONUS_XP = 50
export const FRIEND_WATER_XP = 5
