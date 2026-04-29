'use client'

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { 
  Leaf, 
  Sparkles, 
  Heart, 
  Award, 
  Clock, 
  Users,
  Quote,
  ChevronRight,
  Play
} from 'lucide-react';

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);

  const stats = [
    { label: 'Happy Customers', value: '10,000+', icon: Users },
    { label: 'Years of Craftsmanship', value: '25+', icon: Clock },
    { label: 'Awards Won', value: '15', icon: Award },
    { label: 'Trees Planted', value: '50,000+', icon: Leaf }
  ];

  const values = [
    {
      title: 'Sustainability',
      description: 'We use FSC-certified timber and eco-friendly finishes. For every tree used in production, we commit to planting two more in its place.',
      icon: Leaf,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Timeless Design',
      description: 'Our design philosophy is "Simplicity is the ultimate sophistication." We avoid fleeting trends in favor of enduring silhouettes.',
      icon: Sparkles,
      color: 'from-amber-500 to-orange-500'
    },
    {
      title: 'Customer First',
      description: 'From the first sketch to the final delivery, your experience is our priority. Our white-glove service ensures your furniture arrives perfectly.',
      icon: Heart,
      color: 'from-rose-500 to-pink-500'
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      
      {/* Hero Section with Parallax Effect */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2070" 
            alt="Luxury furniture showroom" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
        </div>
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-amber-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl animate-fade-in-up">
          <div className="inline-block mb-4 px-4 py-1 bg-amber-500/20 backdrop-blur-sm rounded-full text-sm font-medium tracking-wide text-amber-200 border border-amber-400/30">
            ✨ Our Story
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
            Crafting Dreams Into
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent block mt-2">
              Reality Since 2024
            </span>
          </h1>
          <p className="text-base md:text-xl text-gray-200 font-light max-w-3xl mx-auto leading-relaxed">
            At Delux Furniture, we believe that a home is more than just a place to live—it is a sanctuary 
            of self-expression. We are dedicated to crafting pieces that bridge the gap between art and utility.
          </p>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/70 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-64 h-64 bg-amber-400 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index} 
                  className="text-center transform hover:scale-105 transition-transform duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-block p-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-sm uppercase tracking-wide">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Craftsmanship Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 rounded-full text-amber-700 text-sm font-semibold">
              <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
              The Art of Craftsmanship
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Where Passion Meets Precision
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              Every piece in our collection begins with a single block of sustainably sourced wood. 
              Our master craftsmen combine age-old joinery techniques with modern precision to 
              ensure that every curve, joint, and finish is flawless.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We don't believe in "fast furniture." We believe in heirlooms. When you bring a Delux 
              piece into your home, you are bringing in a story that will be told for generations.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-sm text-gray-700">Handcrafted Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-sm text-gray-700">Sustainable Materials</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-sm text-gray-700">Lifetime Warranty</span>
              </div>
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1631396326838-de37e5f8bcbc?auto=format&fit=crop&q=80&w=2070" 
                alt="Master carpenter carefully shaping wood with traditional tools in a furniture workshop" 
                className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur text-white px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Master craftsmanship at work
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 rounded-full text-amber-400 text-sm font-semibold mb-4">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
              Our Core Values
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What Defines Us
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              These principles guide every decision we make and every piece we create
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div 
                  key={index} 
                  className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team/Testimonial Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 rounded-full text-amber-700 text-sm font-semibold">
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
                Testimonials
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                What Our Customers Say
              </h2>
              <div className="relative">
                <Quote className="w-12 h-12 text-amber-400 opacity-50 absolute -top-4 -left-4" />
                <p className="text-xl text-gray-700 leading-relaxed relative z-10 pl-8">
                  "The quality of Delux Furniture exceeded all my expectations. The attention to detail 
                  and craftsmanship is truly remarkable. It's not just furniture; it's art for your home."
                </p>
              </div>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  JD
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Jessica Davis</p>
                  <p className="text-sm text-gray-500">Interior Designer</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <img 
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800" 
                    alt="Happy customer with furniture" 
                    className="w-full h-40 object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <img 
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800" 
                    alt="Modern living room setup" 
                    className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <img 
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800" 
                    alt="Elegant bedroom furniture" 
                    className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <img 
                    src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&q=80&w=800" 
                    alt="Dining table setup" 
                    className="w-full h-40 object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-amber-100 text-lg mb-8 leading-relaxed">
            Explore our curated collection and find the piece that speaks to your home's unique character.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/gallery" 
              className="group inline-flex items-center gap-2 bg-white text-amber-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Browse Gallery
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/contact" 
              className="group inline-flex items-center gap-2 border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-all duration-300"
            >
              Contact Us
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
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
        @keyframes scroll {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(8px); opacity: 0; }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s ease-out infinite alternate;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

// Helper component for checkmark
function Check({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}