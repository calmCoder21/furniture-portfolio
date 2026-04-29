import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Delux Furniture | Premium Collection',
  description: 'Handcrafted luxury furniture for modern living.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {/* Navbar shows on all pages */}
        <Navbar />
        
        {/* Main content grows to fill space so footer stays at bottom */}
        <main className="flex-grow pt-16 md:pt-20">
          {children}
        </main>

        {/* Footer shows on all pages */}
        <Footer />
      </body>
    </html>
  )
}