'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useApp } from '@/lib/context/AppContext'
import { getSeasonDisplayName, getSeasonEmoji } from '@/lib/season'

const SEARCHABLE_USERS = [
  { id: '3', username: 'ali_cicek', full_name: 'Ali Çiçek', level: 7, xp: 890, streak: 25, tree_name: 'Yıldız', badges: ['streak_7', 'cicek_ustasi', 'sadik_bahcivan'] },
  { id: '4', username: 'ayse_tarla', full_name: 'Ayşe Tarla', level: 4, xp: 410, streak: 14, tree_name: 'Deniz', badges: ['streak_7'] },
]

const BADGE_ICONS: Record<string, string> = {
  ilk_hasat: '🏆', cicek_ustasi: '🌸', sadik_bahcivan: '🌟', streak_7: '🔥', streak_100: '💎',
}

export default function SocialPage() {
  const { friends, wateredToday, waterFriend, addFriend, season } = useApp()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<typeof SEARCHABLE_USERS>([])
  const [sentRequests, setSentRequests] = useState<string[]>([])

  function handleSearch() {
    if (searchQuery.length < 2) {
      toast.error('En az 2 karakter girin')
      return
    }
    const results = SEARCHABLE_USERS.filter((u) =>
      u.username.includes(searchQuery.toLowerCase()) || u.full_name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    setSearchResults(results)
    if (results.length === 0) toast('Kullanıcı bulunamadı', { icon: '🔍' })
  }

  function handleWater(friendId: string) {
    const result = waterFriend(friendId)
    if (!result.success) {
      toast.error(result.error || 'Bir hata oluştu')
    } else {
      toast.success('+5 XP kazandınız! Arkadaşınız da +5 XP aldı 🌱')
    }
  }

  function handleAddFriend(userId: string) {
    addFriend(userId)
    setSentRequests((prev) => [...prev, userId])
    toast.success('Arkadaşlık isteği gönderildi! 📩')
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

      <main className="max-w-[800px] mx-auto px-4 md:px-8 py-8 md:py-12">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-serif text-3xl font-bold text-navy mb-8">
          👥 Sosyal Bahçe
        </motion.h1>

        {/* Search */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 border border-line shadow-sm mb-6">
          <h2 className="font-serif text-lg font-bold text-navy mb-4">🔍 Bahçıvan Arkadaşı Bul</h2>
          <div className="flex gap-3">
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Kullanıcı adı ile ara..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-off border border-line text-sm text-navy outline-none focus:border-citrus transition-colors"
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()} />
            <button onClick={handleSearch}
              className="px-5 py-2.5 rounded-xl bg-citrus text-white text-sm font-bold border-none cursor-pointer hover:bg-citrus2 transition-colors shadow-sm shadow-citrus/30">
              Ara
            </button>
          </div>

          {searchResults.length > 0 && (
            <div className="mt-4 flex flex-col gap-2">
              {searchResults.map((user) => (
                <div key={user.id} className="flex items-center gap-3 p-3 bg-off rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-forest to-forest-light flex items-center justify-center text-white font-bold text-sm">
                    {user.full_name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-navy">{user.full_name}</div>
                    <div className="text-xs text-hint">@{user.username} · Seviye {user.level} · 🌳 &quot;{user.tree_name}&quot;</div>
                    <div className="flex gap-0.5 mt-1">
                      {user.badges.map((b) => (
                        <span key={b} className="text-sm" title={b}>{BADGE_ICONS[b] || '🏅'}</span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddFriend(user.id)}
                    disabled={sentRequests.includes(user.id)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-full border-none cursor-pointer transition-colors ${
                      sentRequests.includes(user.id)
                        ? 'bg-mint text-forest'
                        : 'text-white bg-forest hover:bg-forest/80'
                    }`}
                  >
                    {sentRequests.includes(user.id) ? '✓ Gönderildi' : '+ Arkadaş Ekle'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Friends */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="font-serif text-lg font-bold text-navy mb-4">🌱 Arkadaş Bahçeleri</h2>

          <div className="grid md:grid-cols-2 gap-4">
            {friends.map((friend) => (
              <motion.div key={friend.id} whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-line shadow-sm overflow-hidden">
                {/* Mini garden preview */}
                <div className="h-32 relative" style={{ background: 'linear-gradient(180deg, #4A8ADA 0%, #5AAA38 100%)' }}>
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-b from-[#5AAA38] to-[#3A7A28]" />
                  <motion.div animate={{ rotate: [-1, 1, -1] }} transition={{ duration: 4, repeat: Infinity }}
                    className="absolute bottom-3 left-1/2 -translate-x-1/2">
                    <svg width="50" height="65" viewBox="0 0 50 65" fill="none">
                      <rect x="22" y="35" width="6" height="30" rx="3" fill="#8B5E3C"/>
                      <circle cx="25" cy="25" r="18" fill="#4A9030"/>
                      <circle cx="25" cy="15" r="14" fill="#5AAA40"/>
                      <circle cx="18" cy="28" r="4" fill="#E87820"/>
                      <circle cx="32" cy="22" r="4" fill="#F09030"/>
                    </svg>
                  </motion.div>
                  <div className="absolute top-2 left-2 bg-white/90 rounded-lg px-2 py-1 text-[0.6rem] font-bold text-navy">
                    {getSeasonEmoji(season)} {getSeasonDisplayName(season)}
                  </div>
                  <div className="absolute top-2 right-2 bg-white/90 rounded-lg px-2 py-1 text-[0.6rem] font-bold text-navy">
                    🌳 &quot;{friend.tree_name}&quot;
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-citrus to-gold flex items-center justify-center text-white font-bold text-xs">
                      {friend.full_name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-navy">{friend.full_name}</div>
                      <div className="text-xs text-hint">@{friend.username}</div>
                    </div>
                    {/* Badges earned */}
                    <div className="flex gap-0.5">
                      {friend.badges.map((b) => (
                        <span key={b} className="text-base" title={b}>{BADGE_ICONS[b] || '🏅'}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 mb-3 text-center">
                    <div className="flex-1 bg-off rounded-lg py-2">
                      <div className="text-sm font-bold text-navy">⚡ {friend.xp}</div>
                      <div className="text-[0.6rem] text-hint">XP</div>
                    </div>
                    <div className="flex-1 bg-off rounded-lg py-2">
                      <div className="text-sm font-bold text-navy">📊 Lv.{friend.level}</div>
                      <div className="text-[0.6rem] text-hint">Seviye</div>
                    </div>
                    <div className="flex-1 bg-off rounded-lg py-2">
                      <div className="text-sm font-bold text-navy">🔥 {friend.streak}</div>
                      <div className="text-[0.6rem] text-hint">Streak</div>
                    </div>
                  </div>

                  <button onClick={() => handleWater(friend.id)}
                    disabled={wateredToday.includes(friend.id)}
                    className={`w-full py-2.5 rounded-full text-sm font-bold border-none cursor-pointer transition-all ${
                      wateredToday.includes(friend.id)
                        ? 'bg-mint text-forest'
                        : 'bg-citrus text-white shadow-sm shadow-citrus/30 hover:bg-citrus2 hover:-translate-y-0.5'
                    }`}>
                    {wateredToday.includes(friend.id) ? '✓ Bugün Suladın' : '💧 Ağacını Sula (+5 XP)'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}
