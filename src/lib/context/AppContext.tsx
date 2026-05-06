'use client'

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import { calculateLevel, getLevelThreshold, calculateCO2 } from '@/lib/gamification'
import { getCurrentSeason } from '@/lib/season'
import type { GardenSeason, ShipmentStatus } from '@/lib/types'

// ── Types ──
export interface UserProfile {
  username: string
  full_name: string
  email: string
  role: 'user' | 'admin'
  xp: number
  level: number
  streak: number
}

export interface UserPackage {
  id: string
  type: '15kg' | '30kg' | '45kg'
  name: string
  kg: number
  delivery: number
  status: 'active' | 'cancelled'
  shipment_status: ShipmentStatus
  tracking_number: string | null
  tree_name: string
  purchased_at: string
}

export interface TaskItem {
  id: string
  name: string
  description: string
  xp_reward: number
  icon: string
  completed: boolean
}

export interface Badge {
  key: string
  name: string
  description: string
  icon: string
  awarded: boolean
}

export interface Notification {
  id: string
  type: string
  title: string
  body: string | null
  is_read: boolean
  created_at: string
}

export interface Friend {
  id: string
  username: string
  full_name: string
  level: number
  xp: number
  streak: number
  tree_name: string
  badges: string[]
}

interface AppState {
  profile: UserProfile
  packages: UserPackage[]
  tasks: TaskItem[]
  badges: Badge[]
  notifications: Notification[]
  friends: Friend[]
  wateredToday: string[]
  showLevelUp: boolean
  showWaterDrop: boolean
}

interface AppContextType extends AppState {
  // Auth
  login: (email: string) => void
  logout: () => void
  isLoggedIn: boolean

  // Packages
  purchasePackage: (type: '15kg' | '30kg' | '45kg') => { success: boolean; error?: string }
  cancelPackage: (pkgId: string) => void
  hasActivePackage: boolean
  activePackages: UserPackage[]

  // Tasks
  completeTask: (taskId: string) => void

  // Social
  waterFriend: (friendId: string) => { success: boolean; error?: string }
  addFriend: (friendId: string) => void

  // Notifications
  markNotificationRead: (id: string) => void
  addNotification: (type: string, title: string, body?: string) => void

  // Level up modal
  closeLevelUp: () => void

  // Water drop
  clearWaterDrop: () => void

  // Season
  season: GardenSeason
}

// ── Default data ──
const DEFAULT_PROFILE: UserProfile = {
  username: 'bahcivan_ali', full_name: 'Ali Yılmaz', email: 'ali@email.com',
  role: 'user', xp: 480, level: 3, streak: 12,
}

const DEFAULT_TASKS: TaskItem[] = [
  { id: '1', name: 'Sulama', description: 'Ağacını sula ve büyümesine yardımcı ol', xp_reward: 10, icon: '💧', completed: false },
  { id: '2', name: 'Budama', description: 'Dalları buda, sağlıklı büyümeyi destekle', xp_reward: 10, icon: '✂️', completed: false },
  { id: '3', name: 'Zararlı Kontrolü', description: 'Zararlıları kontrol et ve ağacını koru', xp_reward: 10, icon: '🐛', completed: false },
  { id: '4', name: 'Gübreleme', description: 'Toprağı gübrele, verimini artır', xp_reward: 10, icon: '🌿', completed: false },
]

const DEFAULT_BADGES: Badge[] = [
  { key: 'ilk_hasat', name: 'İlk Hasat', description: 'İlk hasatını tamamladın!', icon: '🏆', awarded: false },
  { key: 'cicek_ustasi', name: 'Çiçek Ustası', description: "Level 5'e ulaştın!", icon: '🌸', awarded: false },
  { key: 'sadik_bahcivan', name: 'Sadık Bahçıvan', description: '30 gün arka arkaya!', icon: '🌟', awarded: false },
  { key: 'streak_7', name: '7 Gün Serisi', description: '7 gün üst üste aktif!', icon: '🔥', awarded: true },
  { key: 'streak_100', name: '100 Gün Serisi', description: '100 gün üst üste aktif!', icon: '💎', awarded: false },
]

const DEFAULT_FRIENDS: Friend[] = [
  { id: '1', username: 'zeynep_bahce', full_name: 'Zeynep Kaya', level: 5, xp: 520, streak: 18, tree_name: 'Papatya', badges: ['streak_7', 'cicek_ustasi'] },
  { id: '2', username: 'mehmet_yesil', full_name: 'Mehmet Yeşil', level: 3, xp: 310, streak: 7, tree_name: 'Bulut', badges: ['streak_7'] },
]

const DEFAULT_NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'badge', title: 'Yeni Rozet: 7 Gün Serisi', body: '7 gün üst üste aktif oldunuz!', is_read: false, created_at: new Date().toISOString() },
  { id: '2', type: 'system', title: 'Hoş geldiniz!', body: 'Treely ailesine katıldığınız için teşekkürler.', is_read: true, created_at: new Date(Date.now() - 86400000).toISOString() },
]

const DEFAULT_PACKAGES: UserPackage[] = [
  {
    id: 'pkg-1', type: '30kg', name: 'Aile', kg: 30, delivery: 2,
    status: 'active', shipment_status: 'packaged', tracking_number: 'TR2026ABC123',
    tree_name: 'Güneş', purchased_at: '2026-03-01',
  },
]

const PACKAGE_CONFIG = {
  '15kg': { name: 'Başlangıç', kg: 15, delivery: 1, price: 590 },
  '30kg': { name: 'Aile', kg: 30, delivery: 2, price: 1180 },
  '45kg': { name: 'Premium', kg: 45, delivery: 3, price: 1770 },
}

const TREE_NAMES = ['Güneş', 'Papatya', 'Bulut', 'Yıldız', 'Deniz', 'Rüzgar', 'Toprak', 'Nehir']

// ── Helpers ──
function loadState<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const stored = localStorage.getItem(`treely_${key}`)
    return stored ? JSON.parse(stored) : fallback
  } catch { return fallback }
}

function saveState(key: string, value: unknown) {
  if (typeof window === 'undefined') return
  localStorage.setItem(`treely_${key}`, JSON.stringify(value))
}

// ── Context ──
const AppContext = createContext<AppContextType | null>(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(() => loadState('profile', DEFAULT_PROFILE))
  const [packages, setPackages] = useState<UserPackage[]>(() => loadState('packages', DEFAULT_PACKAGES))
  const [tasks, setTasks] = useState<TaskItem[]>(() => loadState('tasks', DEFAULT_TASKS))
  const [badges, setBadges] = useState<Badge[]>(() => loadState('badges', DEFAULT_BADGES))
  const [notifications, setNotifications] = useState<Notification[]>(() => loadState('notifications', DEFAULT_NOTIFICATIONS))
  const [friends] = useState<Friend[]>(DEFAULT_FRIENDS)
  const [wateredToday, setWateredToday] = useState<string[]>(() => loadState('watered', []))
  const [showLevelUp, setShowLevelUp] = useState(false)
  const [showWaterDrop, setShowWaterDrop] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(() => loadState('logged_in', false))

  const season = getCurrentSeason()
  const activePackages = packages.filter((p) => p.status === 'active')
  const hasActivePackage = activePackages.length > 0

  // Persist state
  useEffect(() => { saveState('profile', profile) }, [profile])
  useEffect(() => { saveState('packages', packages) }, [packages])
  useEffect(() => { saveState('tasks', tasks) }, [tasks])
  useEffect(() => { saveState('badges', badges) }, [badges])
  useEffect(() => { saveState('notifications', notifications) }, [notifications])
  useEffect(() => { saveState('watered', wateredToday) }, [wateredToday])
  useEffect(() => { saveState('logged_in', isLoggedIn) }, [isLoggedIn])

  // ── Auth ──
  const login = useCallback((email: string) => {
    const isAdmin = email.toLowerCase() === 'admin@treely.com'
    setProfile((prev) => ({ ...prev, email, role: isAdmin ? 'admin' : 'user' }))
    setIsLoggedIn(true)
  }, [])

  const logout = useCallback(() => {
    setIsLoggedIn(false)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('treely_logged_in')
      window.location.href = '/'
    }
  }, [])

  // ── Notifications helper ──
  const addNotification = useCallback((type: string, title: string, body?: string) => {
    const notif: Notification = {
      id: `notif-${Date.now()}`, type, title, body: body || null,
      is_read: false, created_at: new Date().toISOString(),
    }
    setNotifications((prev) => [notif, ...prev])
  }, [])

  // ── Tasks ──
  const completeTask = useCallback((taskId: string) => {
    setTasks((prev) => {
      const updated = prev.map((t) => t.id === taskId ? { ...t, completed: true } : t)
      saveState('tasks', updated)

      const task = prev.find((t) => t.id === taskId)
      if (!task || task.completed) return prev

      let xpGain = task.xp_reward
      const allDone = updated.every((t) => t.completed)
      if (allDone) xpGain += 50

      setProfile((p) => {
        const newXP = p.xp + xpGain
        const newLevel = calculateLevel(newXP)
        if (newLevel > p.level) {
          setShowLevelUp(true)
          addNotification('level_up', `Seviye ${newLevel}!`, `Tebrikler! Seviye ${newLevel}'e ulaştınız.`)
        }
        // Check streak badge
        if (p.streak >= 7) {
          setBadges((b) => b.map((badge) => badge.key === 'streak_7' ? { ...badge, awarded: true } : badge))
        }
        if (p.streak >= 30) {
          setBadges((b) => {
            const updated = b.map((badge) => badge.key === 'sadik_bahcivan' ? { ...badge, awarded: true } : badge)
            addNotification('badge', 'Yeni Rozet: Sadık Bahçıvan', '30 gün arka arkaya aktif oldunuz!')
            return updated
          })
        }
        if (newLevel >= 5) {
          setBadges((b) => b.map((badge) => badge.key === 'cicek_ustasi' ? { ...badge, awarded: true } : badge))
        }
        return { ...p, xp: newXP, level: newLevel }
      })

      // Trigger water drop for "Sulama"
      if (task.name === 'Sulama') {
        setShowWaterDrop(true)
      }

      if (allDone) {
        addNotification('system', 'Tüm görevler tamamlandı!', '+50 Bonus XP kazandınız 🎉')
      }

      return updated
    })
  }, [addNotification])

  // ── Packages ──
  const purchasePackage = useCallback((type: '15kg' | '30kg' | '45kg') => {
    // Check duplicate
    if (packages.some((p) => p.type === type && p.status === 'active')) {
      return { success: false, error: 'Bu paketten zaten aktif bir aboneliğiniz var.' }
    }

    const config = PACKAGE_CONFIG[type]
    const treeName = TREE_NAMES[Math.floor(Math.random() * TREE_NAMES.length)]
    const newPkg: UserPackage = {
      id: `pkg-${Date.now()}`, type, name: config.name, kg: config.kg, delivery: config.delivery,
      status: 'active', shipment_status: 'pending', tracking_number: null,
      tree_name: treeName, purchased_at: new Date().toISOString(),
    }
    setPackages((prev) => [...prev, newPkg])
    addNotification('system', `${config.name} paketi satın alındı!`, `"${treeName}" isimli ağacınız hazır 🌳`)
    return { success: true }
  }, [packages, addNotification])

  const cancelPackage = useCallback((pkgId: string) => {
    setPackages((prev) => prev.map((p) => p.id === pkgId ? { ...p, status: 'cancelled' as const } : p))
    addNotification('system', 'Paket iptal edildi', 'İade işleminiz başlatılmıştır.')
  }, [addNotification])

  // ── Social ──
  const waterFriend = useCallback((friendId: string) => {
    if (wateredToday.includes(friendId)) {
      return { success: false, error: 'Bugün bu arkadaşınızı zaten suladınız.' }
    }
    setWateredToday((prev) => [...prev, friendId])
    setProfile((p) => ({ ...p, xp: p.xp + 5 }))
    return { success: true }
  }, [wateredToday])

  const addFriend = useCallback((friendId: string) => {
    addNotification('friend_request', 'Arkadaşlık isteği gönderildi!', 'İsteğiniz onay bekliyor.')
  }, [addNotification])

  // ── Notifications ──
  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, is_read: true } : n))
  }, [])

  const value: AppContextType = {
    profile, packages, tasks, badges, notifications, friends, wateredToday,
    showLevelUp, showWaterDrop, season,
    isLoggedIn, login, logout,
    purchasePackage, cancelPackage, hasActivePackage, activePackages,
    completeTask,
    waterFriend, addFriend,
    markNotificationRead, addNotification,
    closeLevelUp: () => setShowLevelUp(false),
    clearWaterDrop: () => setShowWaterDrop(false),
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
