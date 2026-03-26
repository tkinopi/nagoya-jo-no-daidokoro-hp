import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '名古屋嬢の台所 栄店 | 名古屋めし専門の隠れ家居酒屋',
  description: '名古屋市中区栄の名古屋めし専門居酒屋。女性運営のアットホームな雰囲気で、本格的な名古屋めしをお楽しみいただけます。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
