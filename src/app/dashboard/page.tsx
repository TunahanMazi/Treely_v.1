'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useApp } from '@/lib/context/AppContext'
import XPBar from '@/components/gamification/XPBar'
import StreakCounter from '@/components/gamification/StreakCounter'
import BadgeGrid from '@/components/gamification/BadgeGrid'
import DailyTaskList from '@/components/gamification/DailyTaskList'
import LevelUpModal from '@/components/gamification/LevelUpModal'
import VirtualGarden from '@/components/garden/VirtualGarden'
import ShipmentTracker from '@/components/logistics/ShipmentTracker'
import CarbonCounter from '@/components/logistics/CarbonCounter'
import NotificationBell from '@/components/notifications/NotificationBell'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  const {
    profile, tasks, badges, notifications, activePackages, hasActivePackage,
    season, showLevelUp, showWaterDrop,
    completeTask, closeLevelUp, clearWaterDrop, markNotificationRead, logout,
    cancelPackage,
  } = useApp()

  const mainPkg = activePackages[0]

  function handleCompleteTask(taskId: string) {
    completeTask(taskId)
    const task = tasks.find((t) => t.id === taskId)
    if (task && !task.completed) {
      toast.success(`+${task.xp_reward} XP kazandınız! 🌟`)
      const allDone = tasks.filter((t) => t.id !== taskId).every((t) => t.completed)
      if (allDone) {
        setTimeout(() => toast.success('+50 Bonus XP! Tüm görevler tamam 🎉'), 500)
      }
    }
  }

  function handleCancelPackage(pkgId: string) {
    if (confirm('Paketi iptal etmek istediğinize emin misiniz? İade işlemi başlatılacaktır.')) {
      cancelPackage(pkgId)
      toast.success('Paket iptal edildi. İade işleminiz başlatılmıştır.')
    }
  }

  // Only show shipment tracker when season is harvest or fruit
  const showShipmentTracker = hasActivePackage && (season === 'harvest' || season === 'fruit')

  return (
    <div className="min-h-screen bg-off relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-[radial-gradient(ellipse_at_center,rgba(74,173,52,0.08),transparent_70%)] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-[radial-gradient(ellipse_at_center,rgba(232,120,32,0.05),transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[60%] bg-[radial-gradient(ellipse_at_center,rgba(11,45,78,0.05),transparent_70%)] pointer-events-none" />

      {/* Top nav */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-line/50 px-6 md:px-10 py-3.5 flex items-center justify-between sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div className="w-8 h-8 bg-citrus rounded-lg flex items-center justify-center text-base shadow-md shadow-citrus/30">🌳</div>
          <span className="font-serif text-xl font-bold text-navy">Treely</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {[
            { href: '/dashboard', label: 'Bahçem', active: true },
            { href: '/packages', label: 'Paketler' },
            { href: '/social', label: 'Sosyal' },
            { href: '/profile', label: 'Profil' },
          ].map((link) => (
            <Link key={link.href} href={link.href}
              className={`text-sm font-medium no-underline transition-colors ${link.active ? 'text-citrus' : 'text-sub hover:text-navy'}`}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <NotificationBell notifications={notifications} onMarkRead={markNotificationRead} />
          <div className="relative group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-citrus to-gold flex items-center justify-center text-white text-sm font-bold cursor-pointer">
              {profile.full_name?.charAt(0) || 'U'}
            </div>
            {/* Dropdown */}
            <div className="absolute top-full right-0 mt-1 w-44 bg-white rounded-xl border border-line shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <div className="px-4 py-3 border-b border-line">
                <div className="text-sm font-bold text-navy truncate">{profile.full_name}</div>
                <div className="text-xs text-hint truncate">@{profile.username}</div>
              </div>
              <Link href="/profile" className="block px-4 py-2.5 text-sm text-sub no-underline hover:bg-off transition-colors">
                👤 Profilim
              </Link>
              {profile.role === 'admin' && (
                <Link href="/admin/dashboard" className="block px-4 py-2.5 text-sm text-sub no-underline hover:bg-off transition-colors">
                  🔧 Admin Panel
                </Link>
              )}
              <button onClick={logout}
                className="w-full text-left px-4 py-2.5 text-sm text-red-500 font-medium bg-transparent border-none cursor-pointer hover:bg-red-50 transition-colors rounded-b-xl">
                🚪 Çıkış Yap
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile nav */}
      <div className="md:hidden flex items-center justify-around bg-white border-b border-line py-2 sticky top-[52px] z-30">
        {[
          { href: '/dashboard', label: '🏡 Bahçem', active: true },
          { href: '/packages', label: '📦 Paketler' },
          { href: '/social', label: '👥 Sosyal' },
          { href: '/profile', label: '👤 Profil' },
        ].map((link) => (
          <Link key={link.href} href={link.href}
            className={`text-xs font-medium no-underline py-1 ${link.active ? 'text-citrus' : 'text-hint'}`}>
            {link.label}
          </Link>
        ))}
      </div>

      <main className="max-w-[1200px] mx-auto px-4 md:px-8 py-6 md:py-10">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-1">
            Merhaba, {profile.full_name}! 👋
          </h1>
          <p className="text-sm text-sub">Ağacınız sizi bekliyor. Bugün ne yapmak istersiniz?</p>
        </motion.div>

        {!hasActivePackage ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-gradient-to-br from-citrus to-gold rounded-2xl p-8 text-center text-white mb-8">
            <span className="text-4xl mb-3 block">🌱</span>
            <h2 className="font-serif text-2xl font-bold mb-2">Henüz bir paketiniz yok</h2>
            <p className="text-sm text-white/80 mb-4">Hemen bir paket seçerek ağacınızı kiralamaya başlayın!</p>
            <Link href="/packages" className="inline-block bg-white text-citrus px-6 py-3 rounded-full font-bold text-sm no-underline hover:shadow-lg transition-all">
              Paketlere Git →
            </Link>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Left column */}
            <div className="md:col-span-2 flex flex-col gap-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <VirtualGarden season={season} treeName={mainPkg?.tree_name || 'Güneş'} showWaterDrop={showWaterDrop} onWaterComplete={clearWaterDrop} />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <DailyTaskList tasks={tasks} onComplete={handleCompleteTask} />
              </motion.div>

              {/* Shipment tracker — only shown in harvest/fruit season per spec */}
              {showShipmentTracker && mainPkg && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  <ShipmentTracker status={mainPkg.shipment_status} trackingNumber={mainPkg.tracking_number} estimatedDelivery="2026-11-15" />
                </motion.div>
              )}

              {/* Active packages with cancel option */}
              {activePackages.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                  className="bg-white rounded-2xl p-5 border border-line shadow-sm">
                  <h3 className="font-serif text-lg font-bold text-navy mb-4">📦 Aktif Paketlerim</h3>
                  <div className="flex flex-col gap-3">
                    {activePackages.map((pkg) => (
                      <div key={pkg.id} className="flex items-center gap-4 p-4 bg-off rounded-xl">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-forest to-forest-light flex items-center justify-center text-white text-xl">🌳</div>
                        <div className="flex-1">
                          <div className="text-sm font-bold text-navy">{pkg.name} ({pkg.kg} kg)</div>
                          <div className="text-xs text-hint">Ağaç: &quot;{pkg.tree_name}&quot; · {pkg.delivery} teslimat</div>
                        </div>
                        <button onClick={() => handleCancelPackage(pkg.id)}
                          className="text-xs font-bold text-red-500 bg-red-50 px-3 py-1.5 rounded-full border-none cursor-pointer hover:bg-red-100 transition-colors">
                          İptal Et
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <XPBar xp={profile.xp} level={profile.level} />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <StreakCounter streak={profile.streak} />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                <CarbonCounter capacityKg={mainPkg?.kg || 30} />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <BadgeGrid badges={badges} />
              </motion.div>
            </div>
          </div>
        )}
      </main>

      <LevelUpModal show={showLevelUp} level={profile.level} onClose={closeLevelUp} />
    </div>
  )
}
