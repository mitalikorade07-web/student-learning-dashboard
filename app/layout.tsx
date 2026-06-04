import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Student Dashboard',
  description: 'Modern student learning dashboard',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-[#050816]">
        {children}
      </body>
    </html>
  )
}
