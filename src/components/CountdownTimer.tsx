import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function CountdownTimer() {
  const getTargetTime = () => {
    const stored = localStorage.getItem('assaraab_timer_end');
    if (stored) {
      const end = parseInt(stored);
      if (end > Date.now()) return end;
    }
    const newEnd = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
    localStorage.setItem('assaraab_timer_end', newEnd.toString());
    return newEnd;
  };

  const [timeLeft, setTimeLeft] = useState(() => {
    const target = getTargetTime();
    return Math.max(0, Math.floor((target - Date.now()) / 1000));
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const target = getTargetTime();
      const remaining = Math.max(0, Math.floor((target - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining === 0) {
        localStorage.removeItem('assaraab_timer_end');
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-2xl p-4 mb-6 shadow-lg">
      <div className="flex items-center justify-center gap-2 mb-3">
        <Clock size={18} className="animate-pulse" />
        <span className="font-bold text-sm uppercase tracking-wider">⚡ অফার শেষ হওয়ার আগেই অর্ডার করুন!</span>
      </div>
      <div className="flex items-center justify-center gap-3">
        <div className="text-center">
          <div className="bg-white/20 rounded-xl px-4 py-2 min-w-[60px]">
            <span className="text-3xl font-black tabular-nums">{pad(hours)}</span>
          </div>
          <p className="text-xs mt-1 opacity-90">ঘণ্টা</p>
        </div>
        <span className="text-3xl font-black animate-pulse">:</span>
        <div className="text-center">
          <div className="bg-white/20 rounded-xl px-4 py-2 min-w-[60px]">
            <span className="text-3xl font-black tabular-nums">{pad(minutes)}</span>
          </div>
          <p className="text-xs mt-1 opacity-90">মিনিট</p>
        </div>
        <span className="text-3xl font-black animate-pulse">:</span>
        <div className="text-center">
          <div className="bg-white/20 rounded-xl px-4 py-2 min-w-[60px]">
            <span className="text-3xl font-black tabular-nums">{pad(seconds)}</span>
          </div>
          <p className="text-xs mt-1 opacity-90">সেকেন্ড</p>
        </div>
      </div>
      <p className="text-center text-xs mt-3 opacity-80">🔥 সীমিত সময়ের অফার - মাত্র <strong>২৬০ টাকায়</strong> পাচ্ছেন!</p>
    </div>
  );
}
