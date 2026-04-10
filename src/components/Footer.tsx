import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-teal-500">
                <img src="/images/assaraab-logo.jpg" alt="Assaraab" className="w-full h-full object-cover" />
              </div>
              <span className="text-xl font-black text-teal-400">As-saraab</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              বাংলাদেশের বিশ্বস্ত অনলাইন শপ। সেরা মানের হোম প্রোডাক্ট সাশ্রয়ী মূল্যে।
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white mb-3">দ্রুত লিংক</h3>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-teal-400 transition-colors">পণ্য</button></li>
              <li><button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-teal-400 transition-colors">বৈশিষ্ট্য</button></li>
              <li><button onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-teal-400 transition-colors">রিভিউ</button></li>
              <li><button onClick={() => document.getElementById('video')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-teal-400 transition-colors">ভিডিও</button></li>
              <li><button onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-teal-400 transition-colors">FAQ</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-3">যোগাযোগ</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-teal-400 flex-shrink-0" />
                <a href="tel:01685127475" className="hover:text-teal-400">০১৬৮৫১২৭৪৭৫</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-teal-400 flex-shrink-0" />
                <span>assaraab@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-teal-400 flex-shrink-0 mt-0.5" />
                <span>বাংলাদেশ</span>
              </li>
            </ul>
            <div className="mt-3 flex gap-2">
              <span className="bg-pink-600/20 text-pink-400 border border-pink-600/30 text-xs px-2 py-1 rounded-lg">bKash</span>
              <span className="bg-orange-600/20 text-orange-400 border border-orange-600/30 text-xs px-2 py-1 rounded-lg">Nagad</span>
              <span className="bg-green-600/20 text-green-400 border border-green-600/30 text-xs px-2 py-1 rounded-lg">COD</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-xs text-gray-500">
            © 2026 As-Saraab। All rights reserved. Developed by <a href="mailto:omahmud59@gmail.com" className="hover:text-teal-400">Usama Ben Mahmud</a>
          </p>
          <p className="text-xs text-gray-600 mt-1">
            ট্রেড লাইসেন্স নম্বর প্রযোজ্য | নিরাপদ পেমেন্ট গ্যারান্টি
          </p>
        </div>
      </div>
    </footer>
  );
}
