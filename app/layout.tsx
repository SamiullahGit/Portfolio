import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar/Navbar'
import AnimatedBackground from '@/components/UI/AnimatedBackground'
import FloatingElements from '@/components/UI/FloatingElements'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Sami Ullah | Portfolio',
  description: 'Innovative Developer & Problem Solver',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} bg-black text-white overflow-x-hidden font-sans`}
      >
        <AnimatedBackground />
        <FloatingElements />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        <footer className="py-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Sami Ullah. All rights reserved.</p>
        </footer>
      </body>
    </html>
  )
}
