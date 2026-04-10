import { ShoppingCart, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import CountdownTimer from './CountdownTimer';

interface ProductData {
  brand: string;
  title: string;
  subtitle: string;
  description: string;
  regularPrice: string;
  offerPrice: string;
  savingText: string;
  imageUrl: string;
}

interface HeroSectionProps {
  product: ProductData;
  onOrderClick: () => void;
}

export default function HeroSection({ product, onOrderClick }: HeroSectionProps) {
  return (
    <section id="product" className="pt-20 bg-gradient-to-br from-teal-50 via-white to-cyan-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Badge */}
        <div className="flex justify-center mb-4">
          <span className="bg-red-100 text-red-600 text-xs font-bold px-4 py-1.5 rounded-full border border-red-200 animate-pulse">
            🔥 সীমিত অফার - স্টক শেষ হওয়ার আগেই নিন!
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Product Image */}
          <div className="relative order-1 lg:order-1">
            <div className="relative bg-gradient-to-br from-teal-100 to-cyan-100 rounded-3xl p-8 shadow-2xl">
              <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-black px-3 py-1.5 rounded-full rotate-12 shadow-lg">
                -28% OFF
              </div>
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full max-w-sm mx-auto rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-4 left-4 bg-white rounded-xl px-3 py-2 shadow-lg">
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-xs text-gray-600 mt-0.5">৪.৯ রেটিং • ১২৮+ রিভিউ</p>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-3 -left-3 bg-teal-500 text-white rounded-2xl px-3 py-2 shadow-lg text-xs font-bold">
              ✅ ১০০% অরিজিনাল
            </div>
          </div>

          {/* Product Info */}
          <div className="order-2 lg:order-2">
            <div className="mb-2">
              <span className="text-teal-600 font-semibold text-sm">{product.brand}</span>
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-gray-800 leading-tight mb-3">
              {product.title}
              <span className="block text-teal-600 text-xl md:text-2xl mt-1">{product.subtitle}</span>
            </h1>
            <p className="text-gray-600 text-sm md:text-base mb-4 leading-relaxed">
              {product.description}
            </p>

            {/* Price */}
            <div className="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl p-4 mb-5 text-white">
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-teal-100 text-sm line-through">নিয়মিত মূল্য: {product.regularPrice}</p>
                  <p className="text-4xl font-black">{product.offerPrice}</p>
                  <p className="text-teal-100 text-sm">অফার মূল্য (সীমিত সময়)</p>
                </div>
                <div className="ml-auto text-center">
                  <div className="bg-white/20 rounded-xl p-3">
                    <p className="text-2xl font-black">{product.savingText}</p>
                    <p className="text-xs text-teal-100">সাশ্রয়</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Countdown */}
            <CountdownTimer />

            {/* Features mini */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="text-center bg-white rounded-xl p-3 shadow-sm border border-teal-100">
                <RotateCcw className="mx-auto text-teal-500 mb-1" size={20} />
                <p className="text-xs text-gray-600 font-medium">360° ঘূর্ণন</p>
              </div>
              <div className="text-center bg-white rounded-xl p-3 shadow-sm border border-teal-100">
                <Shield className="mx-auto text-teal-500 mb-1" size={20} />
                <p className="text-xs text-gray-600 font-medium">Carbon Filter</p>
              </div>
              <div className="text-center bg-white rounded-xl p-3 shadow-sm border border-teal-100">
                <Truck className="mx-auto text-teal-500 mb-1" size={20} />
                <p className="text-xs text-gray-600 font-medium">সারা বাংলাদেশ</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onOrderClick}
                className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 rounded-2xl font-black text-lg shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                এখনই অর্ডার করুন
              </button>
              <a
                href="tel:01685127475"
                className="flex-1 border-2 border-teal-500 text-teal-600 hover:bg-teal-50 py-4 rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-2"
              >
                📞 কল করুন
              </a>
            </div>

            <p className="text-center text-xs text-gray-500 mt-3">
              🔒 নিরাপদ পেমেন্ট • ✈️ সারা বাংলাদেশে ডেলিভারি • 💯 গ্যারান্টি
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
