'use client'

import { motion } from 'framer-motion'

const metrics = [
  { label: 'Aktif Ağaç', value: 50, icon: '🌳', color: 'from-forest to-forest-light' },
  { label: 'Toplam Kullanıcı', value: 127, icon: '👥', color: 'from-citrus to-gold' },
  { label: 'Aktif Paket', value: 89, icon: '📦', color: 'from-navy to-navy2' },
  { label: 'Toplam Gelir', value: '94.340 ₺', icon: '💰', color: 'from-[#854D0E] to-[#A06020]' },
]

const recentOrders = [
  { user: 'Ali Yılmaz', pkg: 'Aile (30kg)', date: '2026-04-15', status: 'active' },
  { user: 'Zeynep Kaya', pkg: 'Premium (45kg)', date: '2026-04-14', status: 'active' },
  { user: 'Mehmet Demir', pkg: 'Başlangıç (15kg)', date: '2026-04-12', status: 'active' },
]

export default function AdminDashboardPage() {
  return (
    <div className="p-6 md:p-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-serif text-3xl font-bold text-navy mb-2">📊 Admin Dashboard</h1>
        <p className="text-sm text-sub mb-8">Platform metrikleri ve operasyonel özet</p>
      </motion.div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`bg-gradient-to-br ${m.color} rounded-2xl p-5 text-white shadow-lg`}
          >
            <span className="text-3xl mb-3 block">{m.icon}</span>
            <div className="font-serif text-2xl font-bold">{typeof m.value === 'number' ? m.value.toLocaleString() : m.value}</div>
            <div className="text-xs text-white/60 mt-1">{m.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-line shadow-sm p-6"
      >
        <h2 className="font-serif text-xl font-bold text-navy mb-4">Son Siparişler</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="text-left py-3 px-2 text-xs font-bold text-hint tracking-wider uppercase">Kullanıcı</th>
                <th className="text-left py-3 px-2 text-xs font-bold text-hint tracking-wider uppercase">Paket</th>
                <th className="text-left py-3 px-2 text-xs font-bold text-hint tracking-wider uppercase">Tarih</th>
                <th className="text-left py-3 px-2 text-xs font-bold text-hint tracking-wider uppercase">Durum</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, i) => (
                <tr key={i} className="border-b border-line/50 hover:bg-off/50 transition-colors">
                  <td className="py-3 px-2 font-medium text-navy">{order.user}</td>
                  <td className="py-3 px-2 text-sub">{order.pkg}</td>
                  <td className="py-3 px-2 text-hint">{new Date(order.date).toLocaleDateString('tr-TR')}</td>
                  <td className="py-3 px-2">
                    <span className="bg-forest-light/10 text-forest-light text-xs font-bold px-2.5 py-1 rounded-full">Aktif</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
