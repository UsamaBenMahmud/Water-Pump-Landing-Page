import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import VideoSection from './components/VideoSection';
import ReviewsSection from './components/ReviewsSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import AdminPanel from './components/AdminPanel';
import { ShoppingCart, ChevronUp } from 'lucide-react';

// Secret admin trigger - press "a" "d" "m" in sequence
function useAdminTrigger(callback: () => void) {
  useEffect(() => {
    let seq = '';
    const handler = (e: KeyboardEvent) => {
      seq += e.key.toLowerCase();
      if (seq.length > 5) seq = seq.slice(-5);
      if (seq.includes('admin')) {
        callback();
        seq = '';
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [callback]);
}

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

const defaultProduct: ProductData = {
  brand: 'Houseeker Brand',
  title: '360° রোটেটিং ফসেট এক্সটেন্ডার',
  subtitle: '+ Carbon Water Purifier',
  description: 'রান্নাঘর ও বাথরুমের কলে লাগান সেরা মানের ৩৬০° ঘূর্ণনযোগ্য ফসেট এক্সটেন্ডার। অ্যাক্টিভেটেড কার্বন ফিল্টার দিয়ে পান বিশুদ্ধ পানি! 🚰',
  regularPrice: '৳৩৬০',
  offerPrice: '৳২৬০',
  savingText: '১০০৳',
  imageUrl: '/images/product_pic_01.jpg',
};

export default function App() {
  const [orderOpen, setOrderOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [adminClickCount, setAdminClickCount] = useState(0);
  const [productData, setProductData] = useState<ProductData>(defaultProduct);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    try {
      const storedProduct = localStorage.getItem('assaraab-product');
      if (storedProduct) setProductData(JSON.parse(storedProduct));
    } catch {
      // ignore invalid stored data
    }

    const storedVideoUrl = localStorage.getItem('assaraab-video-url');
    if (storedVideoUrl) setVideoUrl(storedVideoUrl);
  }, []);

  const handleProductSave = (updatedProduct: ProductData) => {
    setProductData(updatedProduct);
    localStorage.setItem('assaraab-product', JSON.stringify(updatedProduct));
  };

  const handleVideoSave = (url: string | null) => {
    setVideoUrl(url);
    if (url) {
      localStorage.setItem('assaraab-video-url', url);
    } else {
      localStorage.removeItem('assaraab-video-url');
    }
  };

  useAdminTrigger(() => setAdminOpen(true));

  // Hidden admin access: click on footer copyright 5 times
  const handleFooterClick = () => {
    const next = adminClickCount + 1;
    setAdminClickCount(next);
    if (next >= 5) {
      setAdminOpen(true);
      setAdminClickCount(0);
    }
  };

  return (
    <div className="min-h-screen font-['Inter',sans-serif]" style={{ fontFamily: "'Hind Siliguri', 'Inter', sans-serif" }}>
      <Toaster position="top-center" toastOptions={{
        style: { borderRadius: '12px', fontSize: '14px', fontFamily: "'Hind Siliguri', sans-serif" },
        success: { iconTheme: { primary: '#14b8a6', secondary: '#fff' } },
      }} />

      <Navbar onOrderClick={() => setOrderOpen(true)} />
      <HeroSection product={productData} onOrderClick={() => setOrderOpen(true)} />
      <FeaturesSection />
      <VideoSection videoUrl={videoUrl} />

      {/* Trust Badges */}
      <section className="py-10 bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { emoji: '🚚', title: 'দ্রুত ডেলিভারি', desc: 'সারা বাংলাদেশে' },
              { emoji: '✅', title: '১০০% অরিজিনাল', desc: 'মানের গ্যারান্টি' },
              { emoji: '🔒', title: 'নিরাপদ পেমেন্ট', desc: 'bKash, Nagad, COD' },
              { emoji: '📞', title: '২৪/৭ সাপোর্ট', desc: '01685127475' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-3xl mb-2">{item.emoji}</span>
                <p className="font-bold text-sm">{item.title}</p>
                <p className="text-teal-200 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection />
      <FAQSection />

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-br from-orange-500 to-red-500 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-black mb-3">এখনই সুযোগ নিন!</h2>
          <p className="text-orange-100 mb-2 text-lg">মাত্র <span className="line-through opacity-60">৳৩৬০</span> → <span className="font-black text-2xl text-white">৳২৬০</span></p>
          <p className="text-orange-200 text-sm mb-6">সীমিত সময়ের অফার • স্টক শেষ হওয়ার আগেই অর্ডার করুন 🔥</p>
          <button
            onClick={() => setOrderOpen(true)}
            className="bg-white text-orange-500 hover:bg-orange-50 px-10 py-4 rounded-2xl font-black text-xl shadow-2xl hover:shadow-3xl active:scale-95 transition-all inline-flex items-center gap-3"
          >
            <ShoppingCart size={24} />
            এখনই অর্ডার করুন
          </button>
          <p className="mt-4 text-orange-200 text-xs">📞 কল করুন: ০১৬৮৫১২৭৪৭৫</p>
        </div>
      </section>

      <div onClick={handleFooterClick}>
        <Footer />
      </div>

      {/* Sticky Order Button (Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-gray-200 p-3 shadow-2xl">
        <button
          onClick={() => setOrderOpen(true)}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-2xl font-black text-base shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <ShoppingCart size={18} />
          এখনই অর্ডার করুন • ৳২৬০
        </button>
      </div>

      {/* Scroll to top */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-20 md:bottom-6 right-4 z-40 bg-teal-500 hover:bg-teal-600 text-white rounded-full p-3 shadow-lg transition-all hover:shadow-xl active:scale-95"
        >
          <ChevronUp size={20} />
        </button>
      )}

      <OrderModal open={orderOpen} onClose={() => setOrderOpen(false)} />
      {adminOpen && (
        <AdminPanel
          onClose={() => setAdminOpen(false)}
          productData={productData}
          onProductSave={handleProductSave}
          videoUrl={videoUrl}
          onVideoSave={handleVideoSave}
        />
      )}
    </div>
  );
}
