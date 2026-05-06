'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { deliveryAddressSchema } from '@/lib/validations/profile'
import toast from 'react-hot-toast'

const mockAddress = { name: 'Ali', surname: 'Yılmaz', address: 'Atatürk Caddesi No: 45/3', city: 'İstanbul', postal_code: '34000', phone: '05551234567' }
const mockHarvests = [
  { season_year: 2025, kg: 30, xp: 1200, badges: ['streak_7', 'cicek_ustasi'] },
]

export default function ProfilePage() {
  const [address, setAddress] = useState(mockAddress)
  const [editing, setEditing] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name') as string,
      surname: formData.get('surname') as string,
      address: formData.get('address') as string,
      city: formData.get('city') as string,
      postal_code: formData.get('postal_code') as string,
      phone: formData.get('phone') as string,
    }

    const result = deliveryAddressSchema.safeParse(data)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.issues.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message
      })
      setErrors(fieldErrors)
      return
    }

    setErrors({})
    setSaving(true)
    await new Promise((r) => setTimeout(r, 1000))
    setAddress(data)
    setEditing(false)
    setSaving(false)
    toast.success('Adres güncellendi! ✅')
  }

  const inputClass = (field: string) =>
    `w-full px-4 py-2.5 rounded-xl bg-off border text-navy text-sm outline-none transition-all focus:border-citrus focus:ring-1 focus:ring-citrus/20 ${
      errors[field] ? 'border-red-400' : 'border-line'
    }`

  return (
    <div className="min-h-screen bg-off">
      <nav className="bg-white border-b border-line px-6 md:px-10 py-3.5 flex items-center justify-between sticky top-0 z-40">
        <Link href="/dashboard" className="flex items-center gap-2 no-underline">
          <div className="w-8 h-8 bg-citrus rounded-lg flex items-center justify-center text-base shadow-md shadow-citrus/30">🌳</div>
          <span className="font-serif text-xl font-bold text-navy">Treely</span>
        </Link>
        <Link href="/dashboard" className="text-sm text-sub no-underline hover:text-navy">← Bahçeme Dön</Link>
      </nav>

      <main className="max-w-[800px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-3xl font-bold text-navy mb-8">
          👤 Profilim
        </motion.h1>

        {/* Delivery Address */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 border border-line shadow-sm mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-bold text-navy">📍 Teslimat Adresi</h2>
            {!editing && (
              <button onClick={() => setEditing(true)} className="text-xs font-bold text-citrus bg-citrus/10 px-3 py-1.5 rounded-full border-none cursor-pointer hover:bg-citrus/20 transition-colors">
                Düzenle
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSave} className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-sub mb-1">Ad</label>
                <input name="name" defaultValue={address.name} className={inputClass('name')} />
                {errors.name && <p className="text-xs text-red-500 mt-0.5">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-sub mb-1">Soyad</label>
                <input name="surname" defaultValue={address.surname} className={inputClass('surname')} />
                {errors.surname && <p className="text-xs text-red-500 mt-0.5">{errors.surname}</p>}
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-sub mb-1">Adres</label>
                <input name="address" defaultValue={address.address} className={inputClass('address')} />
                {errors.address && <p className="text-xs text-red-500 mt-0.5">{errors.address}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-sub mb-1">Şehir</label>
                <input name="city" defaultValue={address.city} className={inputClass('city')} />
                {errors.city && <p className="text-xs text-red-500 mt-0.5">{errors.city}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-sub mb-1">Posta Kodu</label>
                <input name="postal_code" defaultValue={address.postal_code} className={inputClass('postal_code')} />
                {errors.postal_code && <p className="text-xs text-red-500 mt-0.5">{errors.postal_code}</p>}
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-sub mb-1">Telefon</label>
                <input name="phone" defaultValue={address.phone} className={inputClass('phone')} />
                {errors.phone && <p className="text-xs text-red-500 mt-0.5">{errors.phone}</p>}
              </div>
              <div className="col-span-2 flex gap-3 mt-2">
                <button type="button" onClick={() => { setEditing(false); setErrors({}) }} className="flex-1 py-2.5 rounded-full border border-line text-sm font-bold text-sub bg-white cursor-pointer hover:bg-off">İptal</button>
                <button type="submit" disabled={saving} className="flex-1 py-2.5 rounded-full bg-citrus text-white text-sm font-bold border-none cursor-pointer hover:bg-citrus2 shadow-lg shadow-citrus/30 disabled:opacity-50">
                  {saving ? '⏳ Kaydediliyor...' : '💾 Kaydet'}
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {[
                { l: 'Ad Soyad', v: `${address.name} ${address.surname}` },
                { l: 'Telefon', v: address.phone },
                { l: 'Adres', v: address.address, full: true },
                { l: 'Şehir', v: address.city },
                { l: 'Posta Kodu', v: address.postal_code },
              ].map((item) => (
                <div key={item.l} className={item.full ? 'col-span-2' : ''}>
                  <span className="text-xs text-hint block mb-0.5">{item.l}</span>
                  <span className="text-sm font-medium text-navy">{item.v}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Harvest History */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-line shadow-sm"
        >
          <h2 className="font-serif text-xl font-bold text-navy mb-4">🍊 Hasat Geçmişi</h2>

          {mockHarvests.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-4xl block mb-3">📭</span>
              <p className="text-sm text-hint">Henüz tamamlanmış hasat sezonu yok.</p>
              <p className="text-xs text-hint mt-1">İlk hasatınız bu sezon gerçekleşecek!</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {mockHarvests.map((h) => (
                <div key={h.season_year} className="flex items-center gap-4 p-4 bg-off rounded-xl">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-citrus to-gold flex items-center justify-center text-white font-serif font-bold text-lg">
                    {h.season_year}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-navy">Sezon {h.season_year}</div>
                    <div className="text-xs text-hint">{h.kg} kg hasat · {h.xp} XP kazanıldı</div>
                  </div>
                  <div className="flex gap-1">
                    {h.badges.map((b) => (
                      <span key={b} className="text-lg" title={b}>🏅</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  )
}
