import Link from 'next/link'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-off flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-navy border-r border-white/10 p-6 shrink-0 sticky top-0 h-screen">
        <Link href="/" className="flex items-center gap-2 no-underline mb-10">
          <div className="w-8 h-8 bg-citrus rounded-lg flex items-center justify-center text-base shadow-lg shadow-citrus/40">🌳</div>
          <span className="font-serif text-xl font-bold text-white">Treely</span>
        </Link>

        <span className="text-[0.6rem] font-bold text-white/30 tracking-widest uppercase mb-3">Admin Panel</span>

        <nav className="flex flex-col gap-1">
          {[
            { href: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
            { href: '/admin/trees', label: 'Ağaç Yönetimi', icon: '🌳' },
            { href: '/admin/logistics', label: 'Lojistik', icon: '📦' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/60 no-underline transition-colors hover:bg-white/10 hover:text-white"
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto">
          <div className="border-t border-white/10 pt-4">
            <Link href="/dashboard" className="flex items-center gap-2 text-xs text-white/40 no-underline hover:text-white/60 transition-colors">
              ← Kullanıcı Paneline Dön
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-h-screen">
        {/* Mobile header */}
        <div className="md:hidden bg-navy px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div className="w-7 h-7 bg-citrus rounded-lg flex items-center justify-center text-sm">🌳</div>
            <span className="font-serif text-lg font-bold text-white">Admin</span>
          </Link>
          <div className="flex gap-2">
            {[
              { href: '/admin/dashboard', icon: '📊' },
              { href: '/admin/trees', icon: '🌳' },
              { href: '/admin/logistics', icon: '📦' },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="text-lg no-underline">{link.icon}</Link>
            ))}
          </div>
        </div>

        {children}
      </div>
    </div>
  )
}
