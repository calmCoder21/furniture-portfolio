'use client'

import Link from 'next/link'
import { 
  Shield, 
  Eye, 
  Database, 
  Cookie, 
  Mail, 
  Lock, 
  Globe, 
  CheckCircle,
  ChevronRight,
  Users,
  Server,
  FileText
} from 'lucide-react'

export default function PrivacyPage() {
  const sections = [
    {
      icon: Database,
      title: 'Information We Collect',
      content: 'We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us. This may include your name, email address, phone number, shipping address, and payment information. We also automatically collect certain information about your device and how you interact with our website.'
    },
    {
      icon: Eye,
      title: 'How We Use Your Information',
      content: 'We use your information to process orders, communicate with you about your purchases, improve our products and services, personalize your experience, and comply with legal obligations. We never sell your personal information to third parties.'
    },
    {
      icon: Shield,
      title: 'Data Protection',
      content: 'We implement industry-standard security measures to protect your information, including encryption, secure servers, and regular security audits. While no method of transmission over the internet is 100% secure, we strive to protect your data using best practices.'
    },
    {
      icon: Cookie,
      title: 'Cookies & Tracking',
      content: 'We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie settings through your browser preferences.'
    },
    {
      icon: Globe,
      title: 'Third-Party Services',
      content: 'We may share your information with trusted third-party service providers who assist us in operating our website, processing payments, and delivering products. These parties are contractually obligated to protect your information.'
    },
    {
      icon: Users,
      title: 'Your Rights',
      content: 'You have the right to access, correct, or delete your personal information, opt out of marketing communications, and request a copy of your data. Contact us to exercise these rights.'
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
            <Shield className="w-4 h-4" />
            Privacy Guaranteed
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Your privacy matters to us. Learn how we collect, use, and protect your information.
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
              <Lock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Our Commitment to Privacy</h2>
              <p className="text-gray-600 leading-relaxed">
                At Delux Furniture, we are committed to protecting your privacy and ensuring the security of your personal information. 
                This policy outlines our practices regarding data collection, usage, and protection. By using our website, you agree to 
                the terms described below.
              </p>
            </div>
          </div>
        </div>

        {/* Information We Collect */}
        <div className="space-y-6">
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

        {/* Contact Information */}
        <div className="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-100 animate-fade-in-up">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-amber-600" />
              <div>
                <h3 className="font-bold text-gray-900">Questions About Privacy?</h3>
                <p className="text-sm text-gray-600">Contact our privacy team for any concerns</p>
              </div>
            </div>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300 hover:scale-105"
            >
              Contact Us
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Policy Update Notice */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            This privacy policy may be updated from time to time. We will notify you of any changes by posting the new policy on this page.
          </p>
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