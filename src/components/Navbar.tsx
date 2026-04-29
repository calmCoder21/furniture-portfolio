'use client'

import Link from 'next/link'
import Image from 'next/image'
import { supabase } from '@/lib/supabaseClient'
import { useEffect, useState } from 'react'
import { Menu, X, LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession()
      setIsLoggedIn(!!data.session)
    }
    checkUser()

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setIsLoggedIn(!!session)
    })

    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      authListener.subscription.unsubscribe()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()
    if (!error) {
      setIsLoggedIn(false)
      setIsMobileMenuOpen(false)
      router.push('/')
      router.refresh()
    }
  }

  const navLinks = [
    { href: '/gallery', label: 'Collection' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <nav className={`
        fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-out
        ${scrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-100/50' 
          : 'bg-white/95 backdrop-blur-sm border-b border-gray-100'
        }
      `}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* Logo Section with Floating Effect */}
            <Link 
              href="/" 
              className="group relative flex items-center gap-3 transition-all duration-300 hover:scale-105"
            >
              <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden">
                <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-xl group-hover:bg-amber-400/30 transition-all duration-500"></div>
                <Image 
                  src="/logo.png" 
                  alt="Delux Furniture Logo"
                  fill
                  className="object-contain drop-shadow-lg"
                  priority
                />
              </div>
              <span className="text-xl md:text-2xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent group-hover:from-amber-600 group-hover:to-amber-800 transition-all duration-300">
                Delux Furniture
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2 lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-3 py-2 text-gray-700 font-medium text-sm lg:text-base transition-all duration-300 hover:text-amber-600 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-amber-600 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </Link>
              ))}

              {/* Auth Button */}
              {isLoggedIn ? (
                <div className="flex items-center gap-2 ml-4">
                  <Link 
                    href="/admin" 
                    className="group relative px-5 py-2.5 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-gray-900/20 hover:-translate-y-0.5 overflow-hidden"
                  >
                    <span className="relative z-10">Dashboard</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="p-2 text-gray-600 hover:text-red-500 transition-colors duration-300 cursor-pointer"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link 
                  href="/login" 
                  className="group relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 overflow-hidden border-2 border-gray-900 hover:border-amber-500"
                >
                  <span className="relative z-10 text-gray-900 group-hover:text-white transition-colors duration-300">Login</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-amber-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-all duration-300 flex items-center justify-center group"
            >
              <div className="absolute inset-0 rounded-full bg-amber-400/0 group-hover:bg-amber-400/10 transition-all duration-300"></div>
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-gray-700" />
              ) : (
                <Menu className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`
        fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-all duration-500
        ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
      `} onClick={() => setIsMobileMenuOpen(false)} />

      {/* Mobile Menu Panel */}
      <div className={`
        fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transition-all duration-500 transform
        ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8">
                <Image src="/logo.png" alt="Logo" fill className="object-contain" />
              </div>
              <span className="font-bold text-lg">Menu</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <div className="flex-1 py-8 px-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-gray-700 font-medium text-lg hover:text-amber-600 hover:translate-x-2 transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
            
            <div className="pt-6 mt-6 border-t space-y-4">
              {isLoggedIn ? (
                <>
                  <Link
                    href="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full text-center px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl font-semibold"
                  >
                    Dashboard
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-red-200 text-red-600 rounded-xl font-semibold hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-colors"
                >
                  Login
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Footer */}
          <div className="p-6 border-t bg-gray-50">
            <p className="text-xs text-gray-500 text-center">
              © 2024 Delux Furniture
            </p>
          </div>
        </div>
      </div>
    </>
  )
}