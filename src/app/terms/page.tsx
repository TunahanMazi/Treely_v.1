import Link from 'next/link'

export default function TermsPage() {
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
        <h1 className="font-serif text-4xl font-bold text-navy mb-8">Kullanım Koşulları</h1>

        <div className="prose prose-sm text-sub leading-relaxed space-y-6">
          <p className="text-hint text-xs">Son güncelleme: 20 Nisan 2026</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">1. Hizmet Tanımı</h2>
          <p>Treely, kullanıcıların fiziksel mandalina ağaçlarından kapasite kiralayarak taze meyve almasını sağlayan dijital bir platform hizmetidir. Platform; ağaç kiralama, sanal bahçe deneyimi, oyunlaştırma mekanikleri ve ürün teslimatı hizmetlerini kapsar.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">2. Üyelik ve Hesap</h2>
          <p>Platform&apos;a kayıt olmak için geçerli bir e-posta adresi ve en az 8 karakterlik bir şifre gereklidir. Kullanıcılar hesap bilgilerinin güvenliğinden sorumludur.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">3. Paket Kiralama</h2>
          <p>Kullanıcılar 15 kg, 30 kg veya 45 kg olmak üzere üç farklı paket seçeneğinden birini kiralayabilir. Kiralama yıllık bazda yapılır ve hasat dönemi sonunda taze mandalinalar kullanıcıya teslim edilir.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">4. İptal ve İade</h2>
          <p>Hasat sezonu başlamadan önce yapılan iptal taleplerinde tam iade yapılır. Hasat sezonu başladıktan sonra iptal mümkün değildir. Doğal afet durumlarında orantılı kredi veya sonraki sezon için ikame paket sunulur.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">5. Oyunlaştırma</h2>
          <p>Platform içi XP, rozet ve streak mekanikleri tamamen dijitaldir ve herhangi bir maddi değeri yoktur. Treely, oyunlaştırma kurallarını önceden bildirmeksizin değiştirme hakkını saklı tutar.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">6. Teslimat</h2>
          <p>Teslimatlarda belirtilen teslimat tarihleri tahminidir. Hava koşulları ve lojistik gecikmeler teslimat tarihini etkileyebilir. Kargo takibi platform üzerinden yapılabilir.</p>

          <h2 className="font-serif text-xl font-bold text-navy mt-8 mb-3">7. İletişim</h2>
          <p>Sorularınız için: <strong className="text-navy">destek@treely.com.tr</strong></p>
        </div>
      </main>
    </div>
  )
}