import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ET-Sentinel | Autonomous Financial Guardian',
  description: 'AI-Powered Agent protecting your wealth through Economic Times Market Insights.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
