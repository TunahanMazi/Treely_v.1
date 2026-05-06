import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b border-line px-6 md:px-15 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div className="w-8 h-8 bg-citrus rounded-lg flex items-center justify-center text-base shadow-md shadow-citrus/30">🌳</div>
          <span className="font-serif text-xl font-bold text-navy">Treely</span>
        </Link>
        <Link href="/" className="text-sm text-sub no-underline hover:text-navy">← Ana Sayfa</Link>
      </nav>

      <main className="max-w-[720px] mx-auto px-6 py-12 md:py-16">
        <h1 className="font-serif text-4xl font-bold text-navy mb-8">Gizlilik Politikası ve KVKK</h1>

        <div className="prose prose-sm text-sub leading-relaxed space-y-6">
          <p className="text-hint text-xs">Son güncelleme: 20 Nisan 2026</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">1. Veri Sorumlusu</h2>
          <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) kapsamında, Treely platformu veri sorumlusu sıfatıyla kişisel verilerinizi işlemektedir.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">2. Toplanan Veriler</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Kimlik bilgileri (ad, soyad, kullanıcı adı)</li>
            <li>İletişim bilgileri (e-posta, telefon, adres)</li>
            <li>Platform kullanım verileri (XP, seviye, görev geçmişi)</li>
            <li>Ödeme bilgileri (üçüncü taraf ödeme hizmeti aracılığıyla)</li>
          </ul>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">3. Veri İşleme Amaçları</h2>
          <p>Kişisel verileriniz; hizmet sunumu, paket yönetimi, teslimat organizasyonu, oyunlaştırma mekanikleri, istatistiksel analiz ve yasal yükümlülükler kapsamında işlenmektedir.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">4. Veri Saklama</h2>
          <p>Verileriniz Supabase altyapısı üzerinde şifreli olarak saklanmaktadır. Row Level Security (RLS) politikaları ile her kullanıcı yalnızca kendi verilerine erişebilir.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">5. Veri Aktarımı</h2>
          <p>Kişisel verileriniz, açık rızanız olmaksızın üçüncü taraflara aktarılmaz. Kargo teslimatı için gerekli minimum bilgi (ad, adres, telefon) lojistik iş ortaklarımızla paylaşılır.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">6. Haklarınız</h2>
          <p>KVKK&apos;nın 11. maddesi kapsamında; verilerinize erişim, düzeltme, silme, işlemenin kısıtlanması ve veri taşınabilirliği haklarına sahipsiniz.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">7. Çerezler</h2>
          <p>Platform, oturum yönetimi ve kullanıcı deneyimini iyileştirmek amacıyla çerez kullanmaktadır.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">8. İletişim</h2>
          <p>KVKK kapsamındaki başvurularınız için: <strong className="text-navy">kvkk@treely.com.tr</strong></p>
        </div>
      </main>
    </div>
  )
}