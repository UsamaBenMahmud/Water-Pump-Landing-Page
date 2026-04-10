import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'পণ্যটি কি সব ধরনের কলে লাগানো যাবে?',
    a: 'হ্যাঁ, Houseeker 360° ফসেট এক্সটেন্ডার প্রায় সব স্ট্যান্ডার্ড কিচেন ও বাথরুমের কলে লাগানো যায়। ইউনিভার্সাল ডিজাইন হওয়ায় বেশিরভাগ ফসেটের সাথে কম্প্যাটিবল।',
  },
  {
    q: 'কার্বন ফিল্টার কতদিন ব্যবহার করা যাবে?',
    a: 'সাধারণ ব্যবহারে একটি কটন শীট ২-৪ সপ্তাহ পর্যন্ত ব্যবহার করা যায়। প্যাকেজে ১০টি কটন শীট আসে, যা প্রায় ৩-৬ মাস চলবে।',
  },
  {
    q: 'ডেলিভারি কত দিনে পাব?',
    a: 'ঢাকার মধ্যে ১-২ দিন এবং ঢাকার বাইরে ৩-৫ কার্যদিবসের মধ্যে ডেলিভারি দেওয়া হয়।',
  },
  {
    q: 'bKash/Nagad এ পেমেন্ট করলে কি নিশ্চিত হবে?',
    a: 'হ্যাঁ, পেমেন্ট করার পর Transaction ID দিয়ে অর্ডার সম্পন্ন করুন। আমরা ২৪ ঘণ্টার মধ্যে কনফার্ম করব। অথবা ০১৬৮৫১২৭৪৭৫ নম্বরে কল করুন।',
  },
  {
    q: 'পণ্য ফেরত দেওয়া যাবে কি?',
    a: 'পণ্য পেয়ে সমস্যা থাকলে ৩ দিনের মধ্যে আমাদের সাথে যোগাযোগ করুন। ত্রুটিপূর্ণ পণ্য বিনামূল্যে পরিবর্তন করে দেওয়া হবে।',
  },
  {
    q: 'COD (ক্যাশ অন ডেলিভারি) কি পাওয়া যায়?',
    a: 'হ্যাঁ! COD অপশনে অর্ডার করলে পণ্য হাতে পাওয়ার পর টাকা দিতে পারবেন। তবে অর্ডার কনফার্মের জন্য কল করা হবে।',
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="bg-teal-100 text-teal-600 text-xs font-bold px-4 py-1.5 rounded-full">সাধারণ প্রশ্নোত্তর</span>
          <h2 className="text-2xl md:text-3xl font-black text-gray-800 mt-3 mb-2">আপনার প্রশ্নের উত্তর</h2>
          <p className="text-gray-500 text-sm">আরও জানতে কল করুন: ০১৬৮৫১২৭৪৭৫</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className={`border rounded-2xl overflow-hidden transition-all ${open === i ? 'border-teal-300 shadow-md' : 'border-gray-100'}`}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-teal-50 transition-colors"
              >
                <span className="font-semibold text-gray-800 text-sm pr-4">{faq.q}</span>
                <ChevronDown size={18} className={`text-teal-500 flex-shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-gray-600 text-sm leading-relaxed border-t border-teal-100 pt-3">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-3xl p-6 text-white text-center">
          <p className="font-bold text-lg mb-1">আরও প্রশ্ন আছে?</p>
          <p className="text-teal-100 text-sm mb-4">আমাদের সাথে যোগাযোগ করুন</p>
          <a href="tel:01685127475" className="inline-block bg-white text-teal-600 px-6 py-3 rounded-2xl font-black hover:bg-teal-50 transition-colors">
            📞 ০১৬৮৫১২৭৪৭৫ এ কল করুন
          </a>
        </div>
      </div>
    </section>
  );
}
