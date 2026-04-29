// src/app/gallery/[id]/page.tsx

'use client'

import { getFurnitureById, getFurnitureWithImages } from '@/services/gallery'
import { notFound, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState, useRef } from 'react'
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Truck, 
  Shield, 
  RefreshCw, 
  Star, 
  Minus, 
  Plus,
  Check,
  ZoomIn,
  X
} from 'lucide-react'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function ProductDetailsPage({ params }: PageProps) {
  const router = useRouter()
  const [product, setProduct] = useState<any>(null)
  const [relatedProducts, setRelatedProducts] = useState<any[]>([])
  const [selectedImage, setSelectedImage] = useState<string>('')
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isHovering, setIsHovering] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const imageContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchProduct = async () => {
      const { id } = await params
      const productData = await getFurnitureById(id)
      
      if (!productData) {
        notFound()
        return
      }
      
      setProduct(productData)
      if (productData.furniture_images?.[0]?.image_url) {
        setSelectedImage(productData.furniture_images[0].image_url)
      }
      
      const allProducts = await getFurnitureWithImages()
      const related = allProducts
        ?.filter((item: any) => item.id !== id)
        .slice(0, 4) || []
      setRelatedProducts(related)
      setLoading(false)
    }
    
    fetchProduct()
  }, [params])

  const handleQuantityChange = (type: 'increase' | 'decrease') => {
    if (type === 'increase') {
      setQuantity(prev => Math.min(prev + 1, 10))
    } else {
      setQuantity(prev => Math.max(prev - 1, 1))
    }
  }

  const handleContactClick = () => {
    router.push(`/contact?product=${encodeURIComponent(product?.title)}`)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return
    
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect()
    const x = ((e.clientX - left) / width) * 100
    const y = ((e.clientY - top) / height) * 100
    
    // Constrain values between 0 and 100
    const constrainedX = Math.min(Math.max(x, 0), 100)
    const constrainedY = Math.min(Math.max(y, 0), 100)
    
    setMousePosition({ x: constrainedX, y: constrainedY })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading product details...</p>
        </div>
      </div>
    )
  }

  if (!product) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link 
          href="/gallery" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors group mb-6"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Gallery
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Image Gallery Section */}
          <div className="space-y-4">
            {/* Main Image with Zoom Effect */}
            <div className="relative">
              <div 
                ref={imageContainerRef}
                className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-lg cursor-crosshair"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                onMouseMove={handleMouseMove}
              >
                <img
                  src={selectedImage}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-200"
                  style={{
                    transform: isHovering ? 'scale(2)' : 'scale(1)',
                    transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`
                  }}
                />
                
                {/* Zoom Hint Overlay */}
                {!isHovering && (
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-all duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                    <div className="bg-black/50 backdrop-blur rounded-full p-2">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                )}
              </div>
              
              {/* Zoom Button */}
              <button
                onClick={() => setIsZoomModalOpen(true)}
                className="absolute bottom-4 right-4 bg-white/90 backdrop-blur rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
              >
                <ZoomIn className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Thumbnail Gallery */}
            {product.furniture_images?.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.furniture_images.map((img: any) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(img.image_url)}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === img.image_url 
                        ? 'border-amber-500 shadow-lg scale-95' 
                        : 'border-transparent hover:border-amber-300'
                    }`}
                  >
                    <img
                      src={img.image_url}
                      alt={`${product.title} view`}
                      className="w-full h-full object-cover"
                    />
                    {selectedImage === img.image_url && (
                      <div className="absolute inset-0 bg-amber-500/20 flex items-center justify-center">
                        <Check className="w-6 h-6 text-amber-600" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details Section */}
          <div className="space-y-6">
            {/* Title and Price */}
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {product.title}
                  </h1>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">(128 reviews)</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all hover:scale-110"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                  </button>
                  <button className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all hover:scale-110">
                    <Share2 className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  ${Number(product.price).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Short Description */}
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
              <p className="text-amber-800 text-sm leading-relaxed">
                ✨ Free shipping on orders over $500 • In stock and ready to ship
              </p>
            </div>

            {/* Description */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm uppercase tracking-wider text-gray-400 font-semibold mb-3">
                Description
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {product.description || "No description available for this item."}
              </p>
            </div>

            {/* Key Features */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm uppercase tracking-wider text-gray-400 font-semibold mb-4">
                Key Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Premium quality materials',
                  'Handcrafted with care',
                  'Eco-friendly production',
                  'Easy assembly required'
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="border-t border-gray-200 pt-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => handleQuantityChange('decrease')}
                    className="p-2 hover:bg-gray-100 transition-colors px-4"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-semibold">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange('increase')}
                    className="p-2 hover:bg-gray-100 transition-colors px-4"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-500">
                  ${(product.price * quantity).toLocaleString()} total
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <button 
                onClick={handleContactClick}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 rounded-xl font-bold hover:from-amber-600 hover:to-orange-600 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Contact for Details
              </button>
              <button className="w-full border-2 border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:border-amber-500 hover:text-amber-600 transition-all duration-300">
                Add to Wishlist
              </button>
            </div>

            {/* Shipping & Returns Info */}
            <div className="border-t border-gray-200 pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Free Shipping</p>
                    <p className="text-xs text-gray-500">On orders $500+</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-xs font-semibold text-gray-900">2 Year Warranty</p>
                    <p className="text-xs text-gray-500">Full coverage</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <RefreshCw className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-xs font-semibold text-gray-900">30 Day Returns</p>
                    <p className="text-xs text-gray-500">Easy returns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                You Might Also Like
              </h2>
              <p className="text-gray-600">Discover more pieces that complement your style</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item: any) => (
                <Link
                  href={`/gallery/${item.id}`}
                  key={item.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    {item.furniture_images?.[0]?.image_url && (
                      <img
                        src={item.furniture_images[0].image_url}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-lg font-bold text-amber-600 mt-2">
                      ${item.price}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Image Zoom Modal */}
      {isZoomModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setIsZoomModalOpen(false)}
        >
          <button
            onClick={() => setIsZoomModalOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-amber-400 transition-colors z-10"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative max-w-[90vw] max-h-[90vh] overflow-auto">
            <img
              src={selectedImage}
              alt={product.title}
              className="w-auto h-auto max-w-full max-h-full object-contain cursor-zoom-out"
              onClick={() => setIsZoomModalOpen(false)}
            />
          </div>
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur text-white px-4 py-2 rounded-full text-sm">
            Click anywhere to close
          </div>
        </div>
      )}
    </div>
  )
}