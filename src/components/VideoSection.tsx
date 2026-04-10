import { Play } from 'lucide-react';

interface VideoSectionProps {
  videoUrl?: string | null;
}

export default function VideoSection({ videoUrl }: VideoSectionProps) {
  return (
    <section id="video" className="py-16 bg-gradient-to-br from-gray-900 to-teal-900 text-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="bg-teal-500/20 text-teal-300 text-xs font-bold px-4 py-1.5 rounded-full border border-teal-500/30">ভিডিও</span>
          <h2 className="text-2xl md:text-3xl font-black mt-3 mb-2">দেখুন কীভাবে কাজ করে</h2>
          <p className="text-gray-300 text-sm">পণ্যটি কীভাবে ইন্সটল করবেন এবং ব্যবহার করবেন দেখুন</p>
        </div>

        {videoUrl ? (
          <div className="relative rounded-3xl overflow-hidden aspect-video bg-black shadow-2xl">
            <video src={videoUrl} controls className="w-full h-full" />
          </div>
        ) : (
          <div className="relative rounded-3xl overflow-hidden aspect-video bg-gray-800 flex items-center justify-center border-2 border-dashed border-teal-500/40">
            <img
              src="/images/faucet-hero.jpg"
              alt="Product Video Placeholder"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <div className="relative z-10 text-center px-4">
              <div className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <Play size={32} className="ml-1" />
              </div>
              <p className="text-white font-bold text-lg">ভিডিও দেখুন</p>
              <p className="text-gray-300 text-sm mt-1">ভিডিও সেটিংস শুধুমাত্র অ্যাডমিন প্যানেল থেকে পরিবর্তন করুন</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
