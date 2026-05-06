'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import type { ShipmentStatus } from '@/lib/types'

interface MockPkg { id: string; user: string; pkg_type: string; status: ShipmentStatus; tracking: string | null }

const initialPackages: MockPkg[] = [
  { id: '1', user: 'Ali Yılmaz', pkg_type: 'Aile (30kg)', status: 'packaged', tracking: 'TR2026ABC123' },
  { id: '2', user: 'Zeynep Kaya', pkg_type: 'Premium (45kg)', status: 'harvested', tracking: null },
  { id: '3', user: 'Mehmet Demir', pkg_type: 'Başlangıç (15kg)', status: 'pending', tracking: null },
]

const statusLabels: Record<ShipmentStatus, string> = { pending: 'Beklemede', harvested: 'Hasat Edildi', packaged: 'Paketlendi', shipped: 'Kargoda', delivered: 'Teslim Edildi' }
const statusColors: Record<ShipmentStatus, string> = { pending: 'bg-gray-100 text-gray-600', harvested: 'bg-yellow-50 text-yellow-700', packaged: 'bg-blue-50 text-blue-600', shipped: 'bg-purple-50 text-purple-600', delivered: 'bg-green-50 text-green-700' }
const nextStatus: Record<ShipmentStatus, ShipmentStatus | null> = { pending: 'harvested', harvested: 'packaged', packaged: 'shipped', shipped: 'delivered', delivered: null }

export default function AdminLogisticsPage() {
  const [packages, setPackages] = useState(initialPackages)

  function advanceStatus(pkgId: string) {
    setPackages(packages.map((p) => {
      if (p.id === pkgId) {
        const next = nextStatus[p.status]
        if (next) {
          toast.success(`Durum güncellendi: ${statusLabels[next]}`)
          return { ...p, status: next }
        }
      }
      return p
    }))
  }

  function setTracking(pkgId: string, tracking: string) {
    setPackages(packages.map((p) => p.id === pkgId ? { ...p, tracking } : p))
    toast.success('Takip numarası güncellendi')
  }

  const totalPkgs = packages.length
  const deliveredPkgs = packages.filter((p) => p.status === 'delivered').length
  const pendingPkgs = totalPkgs - deliveredPkgs

  return (
    <div className="p-6 md:p-10 min-h-screen bg-off relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-[radial-gradient(ellipse_at_center,rgba(74,173,52,0.1),transparent_70%)] pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
        <h1 className="font-serif text-3xl font-bold text-navy mb-2">📦 Lojistik Yönetimi</h1>
        <p className="text-sm text-sub mb-8">Kargo durumlarını yönetin ve takip numarası girin</p>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
        >
          <div className="text-xs font-bold text-hint tracking-widest uppercase mb-1">Toplam Sipariş</div>
          <div className="font-serif text-4xl font-bold text-navy">{totalPkgs}</div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-citrus to-gold rounded-3xl p-6 border border-white/20 shadow-[0_8px_30px_rgba(232,120,32,0.2)] text-white"
        >
          <div className="text-xs font-bold text-white/70 tracking-widest uppercase mb-1">İşlemde</div>
          <div className="font-serif text-4xl font-bold">{pendingPkgs}</div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-forest to-forest-light rounded-3xl p-6 border border-white/20 shadow-[0_8px_30px_rgba(74,173,52,0.2)] text-white"
        >
          <div className="text-xs font-bold text-white/70 tracking-widest uppercase mb-1">Teslim Edilen</div>
          <div className="font-serif text-4xl font-bold">{deliveredPkgs}</div>
        </motion.div>
      </div>

      <div className="flex flex-col gap-4 relative z-10">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
            className="bg-white/90 backdrop-blur-md rounded-2xl border border-white shadow-[0_4px_20px_rgb(0,0,0,0.03)] p-6 transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-citrus to-gold flex items-center justify-center text-white font-bold text-sm shadow-inner">
                    {pkg.user.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-navy">{pkg.user}</div>
                    <div className="text-xs text-hint">{pkg.pkg_type}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${statusColors[pkg.status]}`}>
                  {statusLabels[pkg.status]}
                </span>
                {nextStatus[pkg.status] && (
                  <button
                    onClick={() => advanceStatus(pkg.id)}
                    className="text-xs font-bold text-white bg-forest px-4 py-2 rounded-full border-none cursor-pointer hover:bg-forest/80 transition-colors shadow-md active:scale-95"
                  >
                    → {statusLabels[nextStatus[pkg.status]!]}
                  </button>
                )}
              </div>
            </div>

            {/* Tracking number */}
            <div className="mt-5 flex items-center gap-3 bg-off/50 p-3 rounded-xl border border-line/40">
              <span className="text-xs text-hint shrink-0 font-bold tracking-wider uppercase">Takip No:</span>
              <input
                type="text"
                defaultValue={pkg.tracking || ''}
                placeholder="Kargo takip numarası girin..."
                onBlur={(e) => e.target.value && setTracking(pkg.id, e.target.value)}
                className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-line text-sm text-navy outline-none focus:border-citrus transition-colors"
              />
            </div>

            {/* Status timeline */}
            <div className="mt-5 flex items-center gap-1 px-2">
              {(['pending', 'harvested', 'packaged', 'shipped', 'delivered'] as ShipmentStatus[]).map((s, si) => {
                const active = (['pending', 'harvested', 'packaged', 'shipped', 'delivered'] as ShipmentStatus[]).indexOf(pkg.status) >= si
                return (
                  <div key={s} className="flex items-center flex-1">
                    <div className={`w-3 h-3 rounded-full shrink-0 shadow-sm transition-colors duration-500 ${active ? 'bg-forest-light scale-110' : 'bg-line'}`} />
                    {si < 4 && <div className={`flex-1 h-0.5 transition-colors duration-500 ${active ? 'bg-forest-light' : 'bg-line'}`} />}
                  </div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
