'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { registerSchema } from '@/lib/validations/auth'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [agreeToTerms, setAgreeToTerms] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    
    if (!agreeToTerms) {
      toast.error('Kullanım koşullarını kabul etmelisiniz')
      return
    }

    const formData = new FormData(e.currentTarget)
    const data = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
      username: formData.get('username') as string,
      full_name: formData.get('full_name') as string || undefined,
      phone: formData.get('phone') as string,
    }

    const result = registerSchema.safeParse(data)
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
      toast.success('Kayıt başarılı! Giriş yapabilirsiniz.')
      window.location.href = '/auth/login'
    } catch {
      toast.error('Kayıt sırasında bir hata oluştu')
    } finally {
      setLoading(false)
    }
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

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl transform -translate-y-8 scale-90">
        <h1 className="font-serif text-3xl font-bold text-white mb-2">Kayıt Ol</h1>
        <p className="text-sm text-white/50 mb-8">Ağacını sahiplenerek sende bahçıvan olma serüvenine katıl!</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">Ad Soyad</label>
            <input name="full_name" type="text" placeholder="Ali Yılmaz" className={inputClass('full_name')} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">E-posta</label>
            <input name="email" type="email" placeholder="ali@email.com" className={inputClass('email')} />
            {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">Telefon Numarası</label>
            <input name="phone" type="tel" placeholder="5551234567" className={inputClass('phone')} />
            {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">Kullanıcı Adı</label>
            <input name="username" type="text" placeholder="bahcivan_ali" className={inputClass('username')} />
            {errors.username && <p className="text-xs text-red-400 mt-1">{errors.username}</p>}
          </div>
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">Şifre</label>
            <input name="password" type="password" placeholder="En az 8 karakter" className={inputClass('password')} />
            {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password}</p>}
          </div>

          <div className="flex items-start gap-2 mt-2">
            <input
              type="checkbox"
              id="terms"
              checked={agreeToTerms}
              onChange={(e) => setAgreeToTerms(e.target.checked)}
              className="w-4 h-4 rounded mt-1 cursor-pointer accent-citrus"
            />
            <label htmlFor="terms" className="text-xs text-white/70 leading-relaxed">
              <Link href="/terms" className="underline text-citrus hover:text-citrus2">Kullanım Koşulları</Link>'nı kabul ederim
            </label>
          </div>

          <button type="submit" disabled={loading || !agreeToTerms}
            className="w-full py-3.5 rounded-full bg-citrus text-white font-bold text-sm tracking-wide transition-all hover:bg-citrus2 hover:-translate-y-0.5 shadow-lg shadow-citrus/40 disabled:opacity-50 border-none cursor-pointer mt-2">
            {loading ? '⏳ Kayıt yapılıyor...' : '🌱 Kayıt Ol'}
          </button>
        </form>

        <p className="text-center text-sm text-white/40 mt-6">
          Zaten hesabınız var mı?{' '}
          <Link href="/auth/login" className="text-citrus font-semibold no-underline hover:underline">Giriş Yap</Link>
        </p>
      </div>
    </motion.div>
  )
}
