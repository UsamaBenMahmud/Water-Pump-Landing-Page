import { Droplets, RotateCcw, Filter, Package, Wrench, Leaf } from 'lucide-react';

const features = [
  {
    icon: RotateCcw,
    title: '৩৬০° ঘূর্ণনযোগ্য',
    desc: 'যেকোনো দিকে ঘুরিয়ে পানি ব্যবহার করুন। রান্নাঘর পরিষ্কার করা এখন আরও সহজ।',
    color: 'bg-teal-50 text-teal-600',
    border: 'border-teal-200',
  },
  {
    icon: Filter,
    title: 'Activated Carbon Filter',
    desc: 'অ্যাক্টিভেটেড কার্বন ফিল্টার পানির ক্ষতিকর উপাদান দূর করে বিশুদ্ধ পানি দেয়।',
    color: 'bg-cyan-50 text-cyan-600',
    border: 'border-cyan-200',
  },
  {
    icon: Droplets,
    title: 'বুস্টার প্রযুক্তি',
    desc: 'পানির চাপ বাড়িয়ে দেয়। কম চাপেও ভালো প্রবাহ নিশ্চিত করে।',
    color: 'bg-blue-50 text-blue-600',
    border: 'border-blue-200',
  },
  {
    icon: Wrench,
    title: 'সহজ ইন্সটলেশন',
    desc: 'কোনো প্লাম্বার ছাড়াই মাত্র কয়েক সেকেন্ডে নিজেই লাগাতে পারবেন।',
    color: 'bg-orange-50 text-orange-500',
    border: 'border-orange-200',
  },
  {
    icon: Leaf,
    title: 'পরিবেশবান্ধব',
    desc: 'উন্নত মানের সিলিকন এবং প্লাস্টিক উপকরণ দিয়ে তৈরি। দীর্ঘস্থায়ী এবং টেকসই।',
    color: 'bg-green-50 text-green-600',
    border: 'border-green-200',
  },
  {
    icon: Package,
    title: 'প্যাকেজ কন্টেন্ট',
    desc: '১টি ফসেট ফিল্টার + ১০টি কটন শীট। সব কিছু প্যাকেজে অন্তর্ভুক্ত।',
    color: 'bg-purple-50 text-purple-600',
    border: 'border-purple-200',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="bg-teal-100 text-teal-600 text-xs font-bold px-4 py-1.5 rounded-full">বৈশিষ্ট্যসমূহ</span>
          <h2 className="text-2xl md:text-3xl font-black text-gray-800 mt-3 mb-2">
            কেন <span className="text-teal-600">Houseeker ফসেট</span> বেছে নেবেন?
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm">
            আধুনিক প্রযুক্তি এবং সর্বোচ্চ মানের উপকরণ দিয়ে তৈরি এই ফসেট এক্সটেন্ডার আপনার রান্নাঘরকে করবে আরও স্মার্ট।
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className={`border ${f.border} rounded-2xl p-6 hover:shadow-lg transition-all group hover:-translate-y-1`}>
              <div className={`${f.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <f.icon size={22} />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Specs Table */}
        <div className="mt-12 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-3xl p-6 md:p-8">
          <h3 className="text-xl font-black text-gray-800 mb-6 text-center">📋 পণ্যের বিবরণ</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              ['উপকরণ', 'প্লাস্টিক + সিলিকন'],
              ['রঙ', 'ছবিতে দেখানো অনুযায়ী'],
              ['ফিল্টার টাইপ', 'অ্যাক্টিভেটেড কার্বন'],
              ['রোটেশন', '৩৬০ ডিগ্রি'],
              ['প্যাকেজ', '১ পিস ফসেট + ১০ পিস কটন শীট'],
              ['ব্যবহার', 'রান্নাঘর / বাথরুম'],
            ].map(([label, value], i) => (
              <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-3">
                <span className="text-teal-500 mt-0.5">✓</span>
                <div>
                  <span className="font-semibold text-gray-700 text-sm">{label}: </span>
                  <span className="text-gray-600 text-sm">{value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
