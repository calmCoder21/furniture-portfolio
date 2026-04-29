'use client'

import Link from 'next/link'
import { useState } from 'react'
import { 
  Share2,  
  MessageSquare, 
  Camera,    
  Play as YoutubeIcon,
  Mail, 
  MapPin, 
  Phone, 
  ArrowUp 
} from 'lucide-react'
import { Play } from 'next/font/google'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [email, setEmail] = useState('')

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email)
    setEmail('')
    alert('Thanks for subscribing!')
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-auto">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400"></div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 bg-gradient-to-r from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-xl">🪑</span>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Delux Furniture
              </h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Premium handcrafted furniture designed for elegance and built for comfort. 
              Transforming houses into homes since 2024.
            </p>
            
            {/* Social Links Section in Footer.tsx */}
              <div className="flex gap-3 pt-2">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-500 transition-all duration-300 hover:scale-110 group">
                  <Share2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-500 transition-all duration-300 hover:scale-110 group">
                  <MessageSquare className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-500 transition-all duration-300 hover:scale-110 group">
                  <Camera className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-amber-500 transition-all duration-300 hover:scale-110 group">
                  <YoutubeIcon className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                </a>
              </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-6 uppercase text-xs tracking-wider text-amber-400 relative inline-block">
              Quick Links
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-transparent"></div>
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/gallery', label: 'Collection', icon: '🛋️' },
                { href: '/about', label: 'Our Story', icon: '✨' },
                { href: '/contact', label: 'Contact Us', icon: '📞' },
                { href: '/login', label: 'Admin Login', icon: '🔒' }
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href} 
                    className="group flex items-center gap-2 text-gray-300 hover:text-amber-400 transition-all duration-300 text-sm"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-amber-400">
                      {link.icon}
                    </span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-6 uppercase text-xs tracking-wider text-amber-400 relative inline-block">
              Contact Info
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-transparent"></div>
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3 group">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <p className="text-sm text-gray-300 leading-relaxed">
                  123 Design District<br />
                  New York, NY 10001
                </p>
              </div>
              <div className="flex gap-3 group">
                <Mail className="w-5 h-5 text-amber-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <a href="mailto:hello@deluxfurniture.com" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  hello@deluxfurniture.com
                </a>
              </div>
              <div className="flex gap-3 group">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <a href="tel:+1234567890" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  +1 (234) 567-890
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 className="font-semibold mb-6 uppercase text-xs tracking-wider text-amber-400 relative inline-block">
              Newsletter
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-amber-400 to-transparent"></div>
            </h4>
            <p className="text-sm text-gray-300 mb-4">
              Subscribe to get special offers, free giveaways, and exclusive deals.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all duration-300"
                />
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-white font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section with Payment Methods */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-xs text-gray-400">
                © {currentYear} Delux Furniture. All rights reserved. | 
                <Link href="/privacy" className="hover:text-amber-400 transition-colors ml-1">Privacy Policy</Link> | 
                <Link href="/terms" className="hover:text-amber-400 transition-colors ml-1">Terms of Service</Link>
              </p>
            </div>
            
            {/* Payment Methods */}
            <div className="flex gap-3">
              <span className="text-xs text-gray-400 uppercase tracking-wider">Secure payments:</span>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-white/10 rounded text-xs">VISA</span>
                <span className="px-2 py-1 bg-white/10 rounded text-xs">MasterCard</span>
                <span className="px-2 py-1 bg-white/10 rounded text-xs">Amex</span>
                <span className="px-2 py-1 bg-white/10 rounded text-xs">PayPal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 group animate-bounce-slow"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5 text-white group-hover:-translate-y-1 transition-transform" />
      </button>
    </footer>
  )
}