'use client'

import Link from 'next/link'
import { 
  FileText, 
  ShoppingBag, 
  Truck, 
  CreditCard, 
  RefreshCw, 
  Shield, 
  AlertCircle,
  ChevronRight,
  Scale,
  Mail,
  Package,
  DollarSign,
  Clock
} from 'lucide-react'

export default function TermsPage() {
  const sections = [
    {
      icon: Scale,
      title: '1. Acceptance of Terms',
      content: 'By accessing and using Delux Furniture\'s website, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website or services.'
    },
    {
      icon: ShoppingBag,
      title: '2. Products & Pricing',
      content: 'All product descriptions, images, and prices are subject to change without notice. We reserve the right to modify or discontinue any product at any time. Prices are in USD and do not include shipping or applicable taxes.'
    },
    {
      icon: CreditCard,
      title: '3. Orders & Payment',
      content: 'When you place an order, you agree to provide accurate payment information. We reserve the right to refuse or cancel any order for any reason, including product availability, pricing errors, or suspected fraud.'
    },
    {
      icon: Truck,
      title: '4. Shipping & Delivery',
      content: 'Delivery times are estimates and not guaranteed. We are not responsible for delays caused by carriers, weather, or other circumstances beyond our control. Risk of loss passes to you upon delivery.'
    },
    {
      icon: RefreshCw,
      title: '5. Returns & Refunds',
      content: 'We offer a 30-day return policy on most items. Products must be unused and in original packaging. Custom orders and sale items are final sale. Refunds will be processed to the original payment method.'
    },
    {
      icon: Shield,
      title: '6. Warranty Information',
      content: 'Our products come with a lifetime warranty against manufacturing defects. This warranty does not cover normal wear and tear, improper use, or damage during assembly.'
    },
    {
      icon: AlertCircle,
      title: '7. Limitation of Liability',
      content: 'Delux Furniture shall not be liable for any indirect, incidental, or consequential damages arising from your use of our products or services. Our total liability shall not exceed the amount you paid for the product.'
    },
    {
      icon: FileText,
      title: '8. Intellectual Property',
      content: 'All content on this website, including images, logos, text, and designs, is the property of Delux Furniture and protected by copyright laws. You may not reproduce or distribute our content without permission.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-amber-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-amber-500/20 backdrop-blur-sm rounded-full text-sm font-medium text-amber-200 border border-amber-400/30 mb-4">
            <FileText className="w-4 h-4" />
            Legal Agreement
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Please read these terms carefully before using our website and services.
          </p>
          <p className="text-sm text-gray-400 mt-4">
            Last Updated: January 1, 2024
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100 animate-fade-in-up">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Legal Agreement Between You and Delux Furniture</h2>
              <p className="text-gray-600 leading-relaxed">
                These Terms of Service constitute a legally binding agreement between you and Delux Furniture. 
                By accessing our website or making a purchase, you acknowledge that you have read, understood, 
                and agree to be bound by these terms.
              </p>
            </div>
          </div>
        </div>

        {/* Terms Sections */}
        <div className="space-y-4">
          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <div 
                key={index} 
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden group animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{section.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Important Notes */}
        <div className="mt-8 bg-amber-50 border-l-4 border-amber-500 rounded-r-2xl p-6 animate-fade-in-up">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Important Legal Notice</h3>
              <p className="text-sm text-gray-700">
                These terms are subject to change without prior notice. It is your responsibility to review these terms periodically. 
                Continued use of our website after changes constitutes acceptance of the modified terms.
              </p>
            </div>
          </div>
        </div>

        {/* Governing Law */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-fade-in-up">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Globe className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900">Governing Law</h3>
            </div>
            <p className="text-sm text-gray-600">
              These terms shall be governed by and construed in accordance with the laws of Ethiopia, 
              without regard to its conflict of law provisions.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-fade-in-up">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900">Contact Information</h3>
            </div>
            <p className="text-sm text-gray-600">
              For questions about these Terms of Service, please contact us at:
              <br />
              <span className="font-medium">legal@deluxfurniture.com</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
          <Link 
            href="/gallery" 
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300 hover:scale-105"
          >
            Continue Shopping
            <ChevronRight className="w-4 h-4" />
          </Link>
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-amber-500 hover:text-amber-600 transition-all duration-300"
          >
            Contact Support
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}

// Helper component
function Globe({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
}