import Link from 'next/link'
import { getFurnitureWithImages } from '@/services/gallery'

export default async function LandingPage() {
  const allFurniture = await getFurnitureWithImages()
  const featuredFurniture = allFurniture?.slice(0, 4)

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section - Cinematic Experience */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=2070" 
            alt="Modern Living Room" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
        </div>
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-amber-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-amber-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl animate-fade-in-up">
          <div className="inline-block mb-4 px-4 py-1 bg-amber-500/20 backdrop-blur-sm rounded-full text-sm font-medium tracking-wide text-amber-200 border border-amber-400/30">
            ✨ Welcome to Delux Furniture
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight text-white">
            Furniture for the{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-500 to-amber-300 bg-clip-text text-transparent animate-gradient">
              Modern Era
            </span>
          </h1>
          <p className="text-base md:text-xl lg:text-2xl mb-8 text-gray-200 font-light max-w-2xl mx-auto leading-relaxed">
            Crafting elegance and comfort for your home. Discover our curated collection 
            of handcrafted pieces designed to last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/gallery" 
              className="group relative px-8 py-4 rounded-full font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500"></span>
              <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative text-white">🛋️ Shop Collection</span>
            </Link>
            <Link 
              href="/about" 
              className="group relative px-8 py-4 rounded-full font-bold text-lg overflow-hidden transition-all duration-300 hover:scale-105 border-2 border-white/30 backdrop-blur-sm bg-white/10"
            >
              <span className="relative text-white group-hover:text-white z-10">✨ Our Story</span>
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/70 rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* 2. Brands Section - Trust Indicators */}
      <section className="py-12 bg-gradient-to-r from-amber-50 via-white to-amber-50 border-y border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm uppercase tracking-wider text-gray-500 mb-6">Trusted by customers from leading brands</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-60">
            <div className="text-2xl font-bold text-gray-400">WEST ELM</div>
            <div className="text-2xl font-bold text-gray-400">CB2</div>
            <div className="text-2xl font-bold text-gray-400">IKEA</div>
            <div className="text-2xl font-bold text-gray-400">JOY BIRD</div>
            <div className="text-2xl font-bold text-gray-400">ARTICLE</div>
          </div>
        </div>
      </section>

      {/* 3. Value Propositions - Modern Cards with Colors */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900">Why Choose Us?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Experience the difference of premium craftsmanship and exceptional service</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative bg-white rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-4 border-amber-400">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4 inline-block p-4 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  🪑
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Premium Quality</h3>
                <p className="text-gray-600 leading-relaxed">Sourced from sustainable forests and built by master craftsmen with decades of experience.</p>
              </div>
            </div>
            <div className="group relative bg-white rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-4 border-amber-400">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4 inline-block p-4 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  🚚
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">White Glove Delivery</h3>
                <p className="text-gray-600 leading-relaxed">Free delivery & setup in your room of choice. No extra fees, no hassle.</p>
              </div>
            </div>
            <div className="group relative bg-white rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-b-4 border-amber-400">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="text-5xl mb-4 inline-block p-4 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  🛡️
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">Lifetime Warranty</h3>
                <p className="text-gray-600 leading-relaxed">We stand by our work. If it breaks, we fix it—no questions asked, ever.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Arrivals - Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 rounded-full text-amber-700 text-sm font-semibold mb-4">
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
                Fresh Collection
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">New Arrivals</h2>
              <p className="text-gray-500 text-lg">Freshly crafted pieces just added to our studio.</p>
            </div>
            <Link 
              href="/gallery" 
              className="group flex items-center gap-2 text-amber-600 font-semibold hover:gap-3 transition-all duration-300 bg-amber-50 px-4 py-2 rounded-full hover:bg-amber-100"
            >
              View All Items 
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredFurniture?.map((item: any, index: number) => (
              <Link 
                href={`/gallery/${item.id}`} 
                key={item.id} 
                className="group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={item.furniture_images?.[0]?.image_url || '/placeholder.jpg'}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="absolute bottom-4 left-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="bg-white/95 backdrop-blur px-3 py-1.5 rounded-full text-sm font-bold shadow-lg text-gray-900">
                      ${item.price}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="bg-amber-500 text-white px-4 py-2 rounded-full text-sm font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                      Quick View →
                    </span>
                  </div>
                </div>
                
                <div className="mt-4 space-y-1">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-amber-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{item.description}</p>
                  
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                    <span className="text-xs text-gray-400 ml-1">(24 reviews)</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Categories Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900">Shop by Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Find exactly what you're looking for in our curated collections</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Living Room', icon: '🛋️', color: 'from-amber-500 to-orange-500' },
              { name: 'Bedroom', icon: '🛏️', color: 'from-blue-500 to-cyan-500' },
              { name: 'Dining', icon: '🍽️', color: 'from-green-500 to-emerald-500' },
              { name: 'Office', icon: '💼', color: 'from-purple-500 to-pink-500' }
            ].map((category, i) => (
              <Link key={i} href={`/gallery?category=${category.name.toLowerCase()}`} className="group">
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className={`text-5xl mb-3 inline-block p-4 bg-gradient-to-br ${category.color} rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mt-3">{category.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">Shop Now →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-gray-900">What Our Customers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Join thousands of satisfied customers who love their furniture</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Johnson', role: 'Homeowner', text: 'Absolutely love my new sofa! The quality is exceptional and delivery was seamless. Highly recommend!', rating: 5 },
              { name: 'Michael Chen', role: 'Interior Designer', text: 'I consistently recommend Delux Furniture to my clients. The craftsmanship and design are unparalleled.', rating: 5 },
              { name: 'Emma Williams', role: 'Happy Customer', text: 'Best investment I made for my home. The lifetime warranty gives me peace of mind.', rating: 5 }
            ].map((testimonial, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter & CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Get 15% Off Your First Order</h2>
          <p className="text-amber-100 mb-8 text-lg">Subscribe to our newsletter and receive exclusive offers, design tips, and new arrivals.</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-8 py-3 bg-white text-amber-600 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105">
              Subscribe
            </button>
          </div>
          <p className="text-amber-200 text-sm mt-4">No spam, unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  )
}