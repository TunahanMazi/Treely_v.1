import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { AppProvider } from "@/lib/context/AppContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Treely — Kendi Yetiştirdiğin Meyveyi Ye",
  description:
    "Türkiye'nin ilk oyunlaştırılmış mandalina ağacı kiralama platformu. Ağacını kirala, sanal bahçende büyüt, hasat zamanı kapına gelsin.",
  keywords: "ağaç kiralama, mandalina, oyunlaştırma, Dörtyol, Hatay, sanal bahçe",
  openGraph: {
    title: "Treely — Kendi Yetiştirdiğin Meyveyi Ye",
    description: "Dörtyol'dan sofrana — aracısız, oyunlaştırılmış, gerçek.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,700;0,9..144,900;1,9..144,400;1,9..144,700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased bg-white">
        <AppProvider>
          {children}
        </AppProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1A1A16',
              color: '#FDFCF8',
              borderRadius: '12px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            },
            success: {
              iconTheme: { primary: '#4AAD34', secondary: '#FFF' },
            },
            error: {
              iconTheme: { primary: '#E87820', secondary: '#FFF' },
            },
          }}
        />
      </body>
    </html>
  );
}
