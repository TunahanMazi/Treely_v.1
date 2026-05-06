'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { treeSchema } from '@/lib/validations/admin'
import toast from 'react-hot-toast'

interface MockTree { id: string; location: string; total_capacity_kg: number; available_capacity_kg: number; status: string }

const initialTrees: MockTree[] = [
  { id: '1', location: 'Dörtyol, Hatay - Bahçe A', total_capacity_kg: 120, available_capacity_kg: 45, status: 'active' },
  { id: '2', location: 'Dörtyol, Hatay - Bahçe A', total_capacity_kg: 120, available_capacity_kg: 90, status: 'active' },
  { id: '3', location: 'Dörtyol, Hatay - Bahçe B', total_capacity_kg: 120, available_capacity_kg: 120, status: 'active' },
  { id: '4', location: 'Dörtyol, Hatay - Bahçe B', total_capacity_kg: 120, available_capacity_kg: 0, status: 'inactive' },
]

export default function AdminTreesPage() {
  const [trees, setTrees] = useState(initialTrees)
  const [showAdd, setShowAdd] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = { location: formData.get('location') as string, total_capacity_kg: Number(formData.get('capacity')) || 120, status: 'active' as const }

    const result = treeSchema.safeParse(data)
    if (!result.success) {
      const fe: Record<string, string> = {}
      result.error.issues.forEach((err) => { if (err.path[0]) fe[err.path[0] as string] = err.message })
      setErrors(fe)
      return
    }

    setErrors({})
    const newTree: MockTree = { id: String(Date.now()), location: data.location, total_capacity_kg: data.total_capacity_kg, available_capacity_kg: data.total_capacity_kg, status: 'active' }
    setTrees([...trees, newTree])
    setShowAdd(false)
    toast.success('Ağaç eklendi! 🌳')
  }

  function handleDelete(id: string) {
    setTrees(trees.filter((t) => t.id !== id))
    toast.success('Ağaç silindi')
  }

  function handleToggleStatus(id: string) {
    setTrees(trees.map((t) => t.id === id ? { ...t, status: t.status === 'active' ? 'inactive' : 'active' } : t))
    toast.success('Durum güncellendi')
  }

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-serif text-3xl font-bold text-navy mb-1">🌳 Ağaç Yönetimi</h1>
          <p className="text-sm text-sub">Fiziksel ağaçları yönetin, kapasite takibi yapın</p>
        </motion.div>
        <button onClick={() => setShowAdd(true)} className="bg-citrus text-white px-5 py-2.5 rounded-full text-sm font-bold border-none cursor-pointer hover:bg-citrus2 transition-all shadow-md shadow-citrus/30">
          + Yeni Ağaç
        </button>
      </div>

      {/* Tree cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {trees.map((tree, i) => {
          const usage = ((tree.total_capacity_kg - tree.available_capacity_kg) / tree.total_capacity_kg) * 100
          return (
            <motion.div
              key={tree.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-line shadow-sm p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">🌳</span>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${tree.status === 'active' ? 'bg-forest-light/10 text-forest-light' : 'bg-red-50 text-red-500'}`}>
                  {tree.status === 'active' ? 'Aktif' : 'Pasif'}
                </span>
              </div>
              <div className="text-sm font-bold text-navy mb-1">{tree.location}</div>
              <div className="text-xs text-hint mb-3">ID: {tree.id.substring(0, 8)}...</div>

              <div className="mb-2">
                <div className="flex justify-between text-xs text-hint mb-1">
                  <span>Kapasite</span>
                  <span>{tree.available_capacity_kg}/{tree.total_capacity_kg} kg</span>
                </div>
                <div className="h-2 bg-off rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-forest to-forest-light rounded-full transition-all" style={{ width: `${usage}%` }} />
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button onClick={() => handleToggleStatus(tree.id)} className="flex-1 py-2 rounded-xl text-xs font-bold border border-line bg-white text-sub cursor-pointer hover:bg-off transition-colors">
                  {tree.status === 'active' ? 'Pasife Al' : 'Aktif Et'}
                </button>
                <label className="flex-1 py-2 rounded-xl text-xs font-bold border border-line bg-white text-sub cursor-pointer hover:bg-off transition-colors text-center">
                  📷 Medya
                  <input type="file" accept="image/*,video/*" className="hidden" onChange={() => toast.success('Medya yüklendi! 📷')} />
                </label>
                <button onClick={() => handleDelete(tree.id)} className="px-3 py-2 rounded-xl text-xs font-bold border border-red-200 bg-white text-red-500 cursor-pointer hover:bg-red-50 transition-colors">
                  🗑️
                </button>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAdd && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
              <h2 className="font-serif text-2xl font-bold text-navy mb-6">🌳 Yeni Ağaç Ekle</h2>
              <form onSubmit={handleAdd} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-semibold text-sub mb-1">Konum</label>
                  <input name="location" placeholder="Dörtyol, Hatay - Bahçe C" className="w-full px-4 py-2.5 rounded-xl bg-off border border-line text-sm text-navy outline-none focus:border-citrus" />
                  {errors.location && <p className="text-xs text-red-500 mt-0.5">{errors.location}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-sub mb-1">Toplam Kapasite (kg)</label>
                  <input name="capacity" type="number" defaultValue={120} className="w-full px-4 py-2.5 rounded-xl bg-off border border-line text-sm text-navy outline-none focus:border-citrus" />
                </div>
                <div className="flex gap-3 mt-2">
                  <button type="button" onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-full border border-line text-sm font-bold text-sub bg-white cursor-pointer hover:bg-off">İptal</button>
                  <button type="submit" className="flex-1 py-2.5 rounded-full bg-citrus text-white text-sm font-bold border-none cursor-pointer hover:bg-citrus2 shadow-lg shadow-citrus/30">Ekle</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
