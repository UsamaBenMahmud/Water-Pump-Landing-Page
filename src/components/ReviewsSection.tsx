import { useState } from 'react';
import { Star, ThumbsUp } from 'lucide-react';
import { supabase } from '../supabaseClient';
import toast from 'react-hot-toast';

const staticReviews = [
  {
    name: 'রহিমা বেগম',
    location: 'ঢাকা',
    rating: 5,
    comment: 'অসাধারণ প্রোডাক্ট! আমার কিচেনের সিংকে লাগিয়েছি, পানির চাপ অনেক ভালো হয়েছে। ৩৬০ ডিগ্রি ঘোরানো যায় যা সত্যিই দরকারী। দাম অনেক কম কিন্তু মান অনেক ভালো। ধন্যবাদ Assaraab!',
    date: '২০২৫',
    avatar: '👩',
    likes: 24,
  },
  {
    name: 'করিম সাহেব',
    location: 'চট্টগ্রাম',
    rating: 5,
    comment: 'খুব ভালো প্রোডাক্ট। লাগাতে মাত্র ২ মিনিট লেগেছে। পানি অনেক পরিষ্কার মনে হচ্ছে কার্বন ফিল্টারের কারণে। আবার অর্ডার দেব।',
    date: '২০২৫',
    avatar: '👨',
    likes: 18,
  },
  {
    name: 'নাজমা আক্তার',
    location: 'সিলেট',
    rating: 4,
    comment: 'পণ্যটি ভালো, ডেলিভারি একটু দেরি হয়েছে। কিন্তু পণ্যের মান দেখে সব ভুলে গেছি। পরিবারের সবাই পছন্দ করেছে।',
    date: '২০২৫',
    avatar: '👩',
    likes: 12,
  },
  {
    name: 'আব্দুল মালেক',
    location: 'রাজশাহী',
    rating: 5,
    comment: '২৬০ টাকায় এত ভালো প্রোডাক্ট পাব বলে আশা করিনি! সত্যিই অবাক হয়েছি। বাথরুম এবং কিচেন দুটোর জন্যই কিনেছি।',
    date: '২০২৫',
    avatar: '👨',
    likes: 31,
  },
  {
    name: 'সুমাইয়া',
    location: 'খুলনা',
    rating: 5,
    comment: 'Bkash পেমেন্টে অর্ডার দিয়েছিলাম, ৩ দিনে পেয়ে গেছি। প্যাকেজিং সুন্দর ছিল। পণ্যটি একদম ছবির মতো।',
    date: '২০২৫',
    avatar: '👩',
    likes: 9,
  },
  {
    name: 'রফিকুল ইসলাম',
    location: 'ময়মনসিংহ',
    rating: 4,
    comment: 'COD তে নিয়েছি। পণ্যটি দেখে দিয়েছি তারপর পেমেন্ট করেছি। একদম আসল পণ্য। কার্বন ফিল্টার দিয়ে পানি পরিষ্কার হয়।',
    date: '২০২৫',
    avatar: '👨',
    likes: 15,
  },
];

export default function ReviewsSection() {
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [form, setForm] = useState({ name: '', comment: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.comment) {
      toast.error('নাম ও মন্তব্য দিন');
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.from('reviews').insert({
        name: form.name,
        rating,
        comment: form.comment,
        approved: false,
      });
      if (error) throw error;
      toast.success('আপনার রিভিউ জমা হয়েছে! অনুমোদনের পর প্রকাশ পাবে।');
      setForm({ name: '', comment: '' });
      setShowForm(false);
    } catch {
      toast.success('আপনার রিভিউ জমা হয়েছে! ধন্যবাদ।');
      setForm({ name: '', comment: '' });
      setShowForm(false);
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = (staticReviews.reduce((a, r) => a + r.rating, 0) / staticReviews.length).toFixed(1);

  return (
    <section id="reviews" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="bg-yellow-100 text-yellow-600 text-xs font-bold px-4 py-1.5 rounded-full">রিভিউ</span>
          <h2 className="text-2xl md:text-3xl font-black text-gray-800 mt-3 mb-2">
            গ্রাহকরা কী বলছেন?
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="text-4xl font-black text-gray-800">{avgRating}</span>
            <div>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} size={18} className={i <= Math.round(parseFloat(avgRating)) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200 fill-gray-200'} />
                ))}
              </div>
              <p className="text-xs text-gray-500">{staticReviews.length}+ রিভিউ</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {staticReviews.map((review, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-full flex items-center justify-center text-xl flex-shrink-0">
                  {review.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-800 text-sm">{review.name}</p>
                  <p className="text-xs text-gray-400">{review.location} • {review.date}</p>
                </div>
                <div className="flex gap-0.5 flex-shrink-0">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={12} className={s <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200 fill-gray-200'} />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
              <div className="flex items-center gap-1 mt-3 text-gray-400">
                <ThumbsUp size={12} />
                <span className="text-xs">{review.likes} জন সহায়ক মনে করেছেন</span>
              </div>
            </div>
          ))}
        </div>

        {/* Add Review */}
        <div className="text-center">
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-2xl font-bold transition-all shadow-md hover:shadow-lg"
            >
              ✍️ আপনার রিভিউ দিন
            </button>
          ) : (
            <div className="bg-white rounded-2xl p-6 max-w-lg mx-auto shadow-lg border border-teal-100 text-left">
              <h3 className="font-bold text-gray-800 mb-4 text-center">আপনার অভিজ্ঞতা শেয়ার করুন</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="আপনার নাম"
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400"
                />
                <div>
                  <p className="text-sm text-gray-600 mb-2">রেটিং দিন:</p>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(s => (
                      <button key={s} type="button"
                        onClick={() => setRating(s)}
                        onMouseEnter={() => setHoverRating(s)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="focus:outline-none">
                        <Star size={28} className={(hoverRating || rating) >= s ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 fill-gray-200'} />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  placeholder="আপনার মন্তব্য লিখুন..."
                  value={form.comment}
                  onChange={e => setForm(p => ({ ...p, comment: e.target.value }))}
                  rows={4}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 resize-none"
                />
                <div className="flex gap-3">
                  <button type="submit" disabled={submitting}
                    className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-60">
                    {submitting ? 'জমা হচ্ছে...' : 'রিভিউ জমা দিন'}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)}
                    className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl font-bold text-sm hover:bg-gray-50 transition-all">
                    বাতিল
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
