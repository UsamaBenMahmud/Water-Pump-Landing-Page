import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Phone } from 'lucide-react';

interface NavbarProps {
  onOrderClick: () => void;
}

export default function Navbar({ onOrderClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'}`}>
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-teal-500">
              <img src="/images/assaraab-logo.jpg" alt="Assaraab" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-xl font-black text-teal-600 tracking-wider">As-Saraab</span>
              <p className="text-xs text-gray-500 -mt-1">Stay with Sunnah,Stay with Halal</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <button onClick={() => scrollTo('product')} className="hover:text-teal-600 transition-colors">পণ্য</button>
            <button onClick={() => scrollTo('features')} className="hover:text-teal-600 transition-colors">বৈশিষ্ট্য</button>
            <button onClick={() => scrollTo('reviews')} className="hover:text-teal-600 transition-colors">রিভিউ</button>
            <button onClick={() => scrollTo('video')} className="hover:text-teal-600 transition-colors">ভিডিও</button>
            <button onClick={() => scrollTo('faq')} className="hover:text-teal-600 transition-colors">FAQ</button>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a href="tel:01685127475" className="hidden md:flex items-center gap-1 text-sm text-teal-600 font-medium hover:text-teal-700">
              <Phone size={14} />
              01685127475
            </a>
            <button
              onClick={onOrderClick}
              className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <ShoppingCart size={14} />
              <span className="hidden sm:inline">অর্ডার করুন</span>
              <span className="sm:hidden">অর্ডার</span>
            </button>
            <button className="md:hidden text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-3 pb-3 border-t border-gray-100 pt-3 flex flex-col gap-3">
            <button onClick={() => scrollTo('product')} className="text-left text-gray-700 hover:text-teal-600 py-1">পণ্য</button>
            <button onClick={() => scrollTo('features')} className="text-left text-gray-700 hover:text-teal-600 py-1">বৈশিষ্ট্য</button>
            <button onClick={() => scrollTo('reviews')} className="text-left text-gray-700 hover:text-teal-600 py-1">রিভিউ</button>
            <button onClick={() => scrollTo('video')} className="text-left text-gray-700 hover:text-teal-600 py-1">ভিডিও</button>
            <button onClick={() => scrollTo('faq')} className="text-left text-gray-700 hover:text-teal-600 py-1">FAQ</button>
            <a href="tel:01685127475" className="flex items-center gap-2 text-teal-600 font-medium">
              <Phone size={14} /> 01685127475
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
