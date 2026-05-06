'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { loginSchema } from '@/lib/validations/auth'
import toast from 'react-hot-toast'

const DEMO_ACCOUNTS = {
  user: { email: 'ali@email.com', password: '12345678' },
  admin: { email: 'admin@treely.com', password: '12345678' },
}

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    }

    const result = loginSchema.safeParse(data)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.issues.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message
      })
      setErrors(fieldErrors)
      return
    }

    setErrors({})
    setLoading(true)

    try {
      await new Promise((r) => setTimeout(r, 1000))

      const isAdmin = data.email.toLowerCase() === DEMO_ACCOUNTS.admin.email
      const redirect = isAdmin ? '/admin/dashboard' : '/dashboard'
      const roleName = isAdmin ? 'Admin' : 'Bahçıvan'

      // Set cookies for middleware auth
      document.cookie = `treely_logged_in=true; path=/; max-age=${60 * 60 * 24 * 7}`
      document.cookie = `treely_role=${isAdmin ? 'admin' : 'user'}; path=/; max-age=${60 * 60 * 24 * 7}`

      // Set localStorage for AppContext
      localStorage.setItem('treely_logged_in', 'true')
      localStorage.setItem('treely_profile', JSON.stringify({
        username: isAdmin ? 'admin' : 'bahcivan_ali',
        full_name: isAdmin ? 'Admin Yönetici' : 'Ali Yılmaz',
        email: data.email,
        role: isAdmin ? 'admin' : 'user',
        xp: 480, level: 3, streak: 12,
      }))

      toast.success(`${roleName} olarak giriş başarılı!`)
      window.location.href = redirect
    } catch {
      toast.error('E-posta veya şifre hatalı')
    } finally {
      setLoading(false)
    }
  }

  function fillDemo(type: 'user' | 'admin') {
    const form = document.querySelector('form') as HTMLFormElement
    const emailInput = form.querySelector('input[name="email"]') as HTMLInputElement
    const passInput = form.querySelector('input[name="password"]') as HTMLInputElement
    emailInput.value = DEMO_ACCOUNTS[type].email
    passInput.value = DEMO_ACCOUNTS[type].password
  }

  const inputClass = (field: string) =>
    `w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur border text-white placeholder-white/40 text-sm outline-none transition-all focus:bg-white/16 focus:border-white/35 ${
      errors[field] ? 'border-red-400' : 'border-white/15'
    }`

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="lg:hidden mb-8 text-center">
        <Link href="/" className="inline-flex items-center gap-2 no-underline mb-4">
          <div className="w-9 h-9 bg-citrus rounded-lg flex items-center justify-center text-lg shadow-lg shadow-citrus/40">🌳</div>
          <span className="font-serif text-2xl font-bold text-white">Treely</span>
        </Link>
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
        <h1 className="font-serif text-3xl font-bold text-white mb-2">Giriş Yap</h1>
        <p className="text-sm text-white/50 mb-6">Geri dön şef, bahçenin sana ihtiyacı var... 🌳</p>

        <div className="flex gap-2 mb-6">
          <button type="button" onClick={() => fillDemo('user')}
            className="flex-1 py-2.5 rounded-xl bg-white/8 border border-white/15 text-xs font-bold text-white/70 cursor-pointer transition-all hover:bg-white/15 hover:text-white">
            🌱 Demo Kullanıcı
          </button>
          <button type="button" onClick={() => fillDemo('admin')}
            className="flex-1 py-2.5 rounded-xl bg-white/8 border border-white/15 text-xs font-bold text-white/70 cursor-pointer transition-all hover:bg-white/15 hover:text-white">
            🔧 Demo Admin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">E-posta</label>
            <input name="email" type="email" placeholder="ali@email.com" className={inputClass('email')} />
            {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">Şifre</label>
            <input name="password" type="password" placeholder="Şifrenizi girin" className={inputClass('password')} />
            {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password}</p>}
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3.5 rounded-full bg-citrus text-white font-bold text-sm tracking-wide transition-all hover:bg-citrus2 hover:-translate-y-0.5 shadow-lg shadow-citrus/40 disabled:opacity-50 border-none cursor-pointer mt-2">
            {loading ? '⏳ Giriş yapılıyor...' : '🔑 Giriş Yap'}
          </button>
        </form>

        <p className="text-center text-sm text-white/40 mt-6">
          Henüz hesabınız yok mu?{' '}
          <Link href="/auth/register" className="text-citrus font-semibold no-underline hover:underline">Kayıt Ol</Link>
        </p>
      </div>

      <div className="mt-4 bg-white/5 backdrop-blur border border-white/8 rounded-2xl p-4">
        <p className="text-[0.65rem] text-white/35 text-center leading-relaxed">
          <strong className="text-white/50">Demo Hesapları:</strong><br />
          👤 Kullanıcı: <span className="text-citrus/70">ali@email.com</span> / 12345678<br />
          🔧 Admin: <span className="text-citrus/70">admin@treely.com</span> / 12345678
        </p>
      </div>
    </motion.div>
  )
}
