'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { useApp } from '@/lib/context/AppContext'

const packageList = [
  { type: '15kg' as const, name: 'Başlangıç', price: 590, kg: 15, delivery: 1, pricePerKg: 40, features: ['1 Mandalina Ağacı', 'Sanal bahçe erişimi', 'XP & Streak sistemi', 'Hasat takip bildirimleri'] },
  { type: '30kg' as const, name: 'Aile', price: 1180, kg: 30, delivery: 2, pricePerKg: 37, featured: true, features: ['2 Mandalina Ağacı', 'Tüm Başlangıç özellikleri', '2 ayrı hasat teslimatı', 'Öncelikli bahçe ziyareti'] },
  { type: '45kg' as const, name: 'Premium', price: 1770, kg: 45, delivery: 3, pricePerKg: 37, features: ['3 Mandalina Ağacı', 'Tüm Aile özellikleri', 'Ağaç adlandırma hakkı', 'Dijital sertifika'] },
]

export default function PackagesPage() {
  const { purchasePackage, activePackages, cancelPackage } = useApp()
  const [selected, setSelected] = useState<string | null>(null)
  const [purchasing, setPurchasing] = useState(false)

  // Check which types are already active
  const activeTypes = activePackages.map((p) => p.type)

  async function handlePurchase(packageType: '15kg' | '30kg' | '45kg') {
    setPurchasing(true)
    await new Promise((r) => setTimeout(r, 1500))

    const result = purchasePackage(packageType)
    if (!result.success) {
      toast.error(result.error || 'Bir hata oluştu')
    } else {
      toast.success('Paket başarıyla satın alındı! 🎉')
    }
    setPurchasing(false)
    setSelected(null)
  }

  function handleCancel(pkgId: string) {
    if (confirm('Paketi iptal etmek istediğinize emin misiniz?')) {
      cancelPackage(pkgId)
      toast.success('Paket iptal edildi. İade işleminiz başlatılmıştır.')
    }
  }

  return (
    <div className="min-h-screen bg-off">
      <nav className="bg-white border-b border-line px-6 md:px-10 py-3.5 flex items-center justify-between sticky top-0 z-40">
        <Link href="/dashboard" className="flex items-center gap-2 no-underline">
          <div className="w-8 h-8 bg-citrus rounded-lg flex items-center justify-center text-base shadow-md shadow-citrus/30">🌳</div>
          <span className="font-serif text-xl font-bold text-navy">Treely</span>
        </Link>
        <Link href="/dashboard" className="text-sm text-sub no-underline hover:text-navy">← Bahçeme Dön</Link>
      </nav>

      <main className="max-w-[1000px] mx-auto px-4 md:px-8 py-8 md:py-14">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="text-xs font-bold tracking-widest uppercase text-forest mb-3 flex items-center justify-center gap-2">
            <span className="w-3 h-0.5 bg-forest rounded-sm" />Paketler<span className="w-3 h-0.5 bg-forest rounded-sm" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-navy mb-3">
            Sana uygun <em className="italic text-citrus">paket</em>
          </h1>
          <p className="text-base font-light text-sub max-w-md mx-auto">
            Ağacını kirala, oyun oyna, hasatını al. Yıllık kira bedeli.
          </p>
        </motion.div>

        {/* Active packages banner */}
        {activePackages.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 bg-white rounded-2xl p-5 border border-line shadow-sm">
            <h3 className="font-serif text-lg font-bold text-navy mb-3">📦 Aktif Paketleriniz</h3>
            <div className="flex flex-col gap-2">
              {activePackages.map((pkg) => (
                <div key={pkg.id} className="flex items-center gap-3 p-3 bg-off rounded-xl">
                  <span className="text-xl">🌳</span>
                  <div className="flex-1">
                    <span className="text-sm font-bold text-navy">{pkg.name} ({pkg.kg} kg)</span>
                    <span className="text-xs text-hint ml-2">Ağaç: &quot;{pkg.tree_name}&quot;</span>
                  </div>
                  <button onClick={() => handleCancel(pkg.id)}
                    className="text-xs font-bold text-red-500 bg-red-50 px-3 py-1.5 rounded-full border-none cursor-pointer hover:bg-red-100 transition-colors">
                    İptal Et
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="grid md:grid-cols-3 gap-8 max-w-[1250px] mx-auto">
          {packageList.map((pkg, i) => {
            const isAlreadyActive = activeTypes.includes(pkg.type)
            return (
              <motion.div
                key={pkg.type}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white rounded-[28px] overflow-hidden border-[2.5px] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  pkg.featured ? 'border-family-pkg-border shadow-xl md:scale-110' : 'border-line shadow-lg'
                } ${isAlreadyActive ? 'opacity-60' : 'cursor-pointer'}`}
              >
                <div className={`px-7 pt-8 pb-6 border-b border-family-pkg-border ${pkg.featured ? 'bg-family-pkg' : ''}`}>
                  {pkg.featured && (
                    <span className="inline-block bg-forest text-white rounded-full px-3.5 py-1 text-[0.62rem] font-bold uppercase mb-4">
                      ⭐ En Çok Tercih Edilen
                    </span>
                  )}
                  {isAlreadyActive && (
                    <span className="inline-block bg-forest-light text-white rounded-full px-3.5 py-1 text-[0.62rem] font-bold uppercase mb-4">
                      ✓ Aktif
                    </span>
                  )}
                  <div className={`text-xs font-bold tracking-widest uppercase mb-2 ${pkg.featured ? 'text-forest' : 'text-hint'}`}>{pkg.name}</div>
                  <div className={`font-serif text-5xl font-bold ${pkg.featured ? 'text-navy' : 'text-navy'}`}>
                    {pkg.price.toLocaleString()}<span className={`font-sans text-sm font-light ${pkg.featured ? 'text-forest/80' : 'text-hint'}`}> TL/yıl</span>
                  </div>
                  <div className={`inline-flex items-center gap-1.5 mt-2.5 rounded-full px-3.5 py-1 text-xs font-bold tracking-wide ${
                    pkg.featured ? 'bg-white/30 text-forest' : 'bg-pale text-forest'
                  }`}>
                    🍊 {pkg.kg} kg · {pkg.delivery} teslimat · {pkg.pricePerKg} TL/kg
                  </div>
                </div>

                <div className={`px-7 pt-6 pb-7 ${pkg.featured ? 'bg-family-pkg' : ''}`}>
                  <ul className="flex flex-col gap-2 mb-6">
                    {pkg.features.map((f) => (
                      <li key={f} className={`flex items-start gap-2 text-base font-light tracking-wide ${pkg.featured ? 'text-forest/90' : 'text-sub'}`}>
                        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[0.5rem] shrink-0 mt-0.5 ${
                          pkg.featured ? 'bg-white/30 text-forest' : 'bg-mint text-olive'
                        }`}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => !isAlreadyActive && setSelected(pkg.type)}
                    disabled={isAlreadyActive}
                    className={`w-full py-3 rounded-full border-none text-base font-bold tracking-wide cursor-pointer transition-all hover:-translate-y-0.5 ${
                      isAlreadyActive
                        ? 'bg-off text-hint cursor-not-allowed'
                        : pkg.featured ? 'bg-forest text-white shadow-lg shadow-forest/30 hover:bg-forest-light' : 'bg-pale text-forest hover:bg-mint'
                    }`}
                  >
                    {isAlreadyActive ? '✓ Zaten Aktif' : 'Satın Al →'}
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        <p className="text-center text-xs text-hint">
          💳 Güvenli ödeme · 🔄 İptal garantisi · 📦 Ücretsiz kargo
        </p>
      </main>

      {/* Purchase Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
              {(() => {
                const pkg = packageList.find((p) => p.type === selected)!
                return (
                  <>
                    <h2 className="font-serif text-2xl font-bold text-navy mb-2">Paket Özeti</h2>
                    <div className="bg-off rounded-2xl p-5 mb-6">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-sub">Paket</span>
                        <span className="text-sm font-bold text-navy">{pkg.name} ({pkg.kg} kg)</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-sub">Fiyat</span>
                        <span className="text-sm font-bold text-navy">{pkg.price.toLocaleString()} TL/yıl</span>
                      </div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-sub">Teslimat</span>
                        <span className="text-sm font-bold text-navy">{pkg.delivery} kez</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-sub">Tahmini Hasat</span>
                        <span className="text-sm font-bold text-navy">Kasım 2026</span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setSelected(null)}
                        className="flex-1 py-3 rounded-full border border-line text-sm font-bold text-sub bg-white cursor-pointer hover:bg-off transition-all">
                        İptal
                      </button>
                      <button onClick={() => handlePurchase(selected as '15kg' | '30kg' | '45kg')} disabled={purchasing}
                        className="flex-1 py-3 rounded-full bg-citrus text-white text-sm font-bold border-none cursor-pointer hover:bg-citrus2 transition-all shadow-lg shadow-citrus/40 disabled:opacity-50">
                        {purchasing ? '⏳ İşleniyor...' : '✅ Onayla'}
                      </button>
                    </div>
                  </>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
