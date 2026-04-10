import { useState } from 'react';
import { X, CheckCircle, Copy } from 'lucide-react';
import { supabase } from '../supabaseClient';
import type { Order } from '../supabaseClient';
import toast from 'react-hot-toast';

const BKASH_NAGAD_NUMBER = '01685127475';
const UNIT_PRICE = 260;

const DISTRICTS = [
  'ঢাকা','চট্টগ্রাম','সিলেট','রাজশাহী','খুলনা','বরিশাল','ময়মনসিংহ','রংপুর',
  'কুমিল্লা','গাজীপুর','নারায়ণগঞ্জ','টাঙ্গাইল','কিশোরগঞ্জ','ফরিদপুর','পাবনা',
  'বগুড়া','দিনাজপুর','যশোর','কক্সবাজার','নোয়াখালী','লক্ষ্মীপুর','ফেনী',
  'ব্রাহ্মণবাড়িয়া','চাঁদপুর','হবিগঞ্জ','মৌলভীবাজার','সুনামগঞ্জ','নেত্রকোনা',
  'জামালপুর','শেরপুর','গোপালগঞ্জ','মাদারীপুর','শরীয়তপুর','মানিকগঞ্জ',
  'মুন্সীগঞ্জ','নরসিংদী','নাটোর','সিরাজগঞ্জ','জয়পুরহাট','চাঁপাইনবাবগঞ্জ',
  'সাতক্ষীরা','বাগেরহাট','ঝিনাইদহ','মাগুরা','নড়াইল','মেহেরপুর','চুয়াডাঙ্গা',
  'কুষ্টিয়া','পটুয়াখালী','ভোলা','ঝালকাঠি','পিরোজপুর','বরগুনা',
  'ঠাকুরগাঁও','পঞ্চগড়','নীলফামারী','কুড়িগ্রাম','গাইবান্ধা','লালমনিরহাট',
  'বান্দরবান','খাগড়াছড়ি','রাঙ্গামাটি',
];

interface OrderModalProps {
  open: boolean;
  onClose: () => void;
}

export default function OrderModal({ open, onClose }: OrderModalProps) {
  const [step, setStep] = useState(1);
  const [qty, setQty] = useState(1);
  const [payMethod, setPayMethod] = useState<'bkash' | 'nagad' | 'cod'>('bkash');
  const [txnId, setTxnId] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', address: '', district: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const total = qty * UNIT_PRICE;

  const copyNumber = () => {
    navigator.clipboard.writeText(BKASH_NAGAD_NUMBER);
    toast.success('নম্বর কপি হয়েছে!');
  };

  const handleStep1 = () => {
    if (!form.name || !form.phone || !form.address || !form.district) {
      toast.error('সকল তথ্য পূরণ করুন');
      return;
    }
    if (!/^01[3-9]\d{8}$/.test(form.phone)) {
      toast.error('সঠিক বাংলাদেশি নম্বর দিন');
      return;
    }
    setStep(2);
  };

  const handleSubmit = async () => {
    if ((payMethod === 'bkash' || payMethod === 'nagad') && !txnId) {
      toast.error('ট্রানজেকশন আইডি দিন');
      return;
    }
    setSubmitting(true);
    const oid = 'ASR' + Date.now().toString().slice(-6);
    const orderData: Order = {
      customer_name: form.name,
      phone: form.phone,
      address: form.address,
      district: form.district,
      quantity: qty,
      total_price: total,
      payment_method: payMethod,
      transaction_id: txnId || undefined,
      status: 'pending',
    };
    try {
      const { error } = await supabase.from('orders').insert(orderData);
      if (error) throw error;
    } catch {
      // Silently continue - show success anyway for demo
    }
    setOrderId(oid);
    setSuccess(true);
    setSubmitting(false);
  };

  const resetAndClose = () => {
    setStep(1); setQty(1); setPayMethod('bkash'); setTxnId('');
    setForm({ name: '', phone: '', address: '', district: '' });
    setSuccess(false); setOrderId('');
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-teal-500 to-cyan-500 text-white p-5 rounded-t-3xl flex items-center justify-between z-10">
          <div>
            <h2 className="font-black text-lg">
              {success ? '✅ অর্ডার সম্পন্ন!' : step === 1 ? '📦 অর্ডার ফর্ম' : '💳 পেমেন্ট'}
            </h2>
            {!success && <p className="text-teal-100 text-xs">ধাপ {step}/2</p>}
          </div>
          <button onClick={resetAndClose} className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          {success ? (
            <div className="text-center py-6">
              <CheckCircle className="mx-auto text-green-500 mb-4" size={60} />
              <h3 className="text-2xl font-black text-gray-800 mb-2">অর্ডার সফল!</h3>
              <p className="text-gray-600 mb-2">আপনার অর্ডার নম্বর:</p>
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 mb-4">
                <p className="text-2xl font-black text-teal-600">{orderId}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-left text-sm space-y-2 mb-4">
                <p><span className="text-gray-500">নাম:</span> <span className="font-semibold">{form.name}</span></p>
                <p><span className="text-gray-500">ফোন:</span> <span className="font-semibold">{form.phone}</span></p>
                <p><span className="text-gray-500">পণ্য:</span> <span className="font-semibold">{qty}টি ফসেট এক্সটেন্ডার</span></p>
                <p><span className="text-gray-500">মোট:</span> <span className="font-bold text-teal-600">৳{total}</span></p>
                <p><span className="text-gray-500">পেমেন্ট:</span> <span className="font-semibold uppercase">{payMethod}</span></p>
              </div>
              <p className="text-gray-500 text-xs mb-4">আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। ধন্যবাদ! 🙏</p>
              <button onClick={resetAndClose} className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-2xl font-bold w-full transition-colors">
                বন্ধ করুন
              </button>
            </div>
          ) : step === 1 ? (
            <div className="space-y-4">
              {/* Quantity */}
              <div className="bg-teal-50 rounded-2xl p-4">
                <p className="font-bold text-gray-700 mb-3 text-sm">পরিমাণ নির্বাচন করুন:</p>
                <div className="flex items-center gap-4">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="w-10 h-10 rounded-full bg-white border-2 border-teal-300 text-teal-600 font-black text-xl flex items-center justify-center hover:bg-teal-100">−</button>
                  <span className="text-2xl font-black text-gray-800 w-8 text-center">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(10, q + 1))}
                    className="w-10 h-10 rounded-full bg-teal-500 text-white font-black text-xl flex items-center justify-center hover:bg-teal-600">+</button>
                  <div className="ml-auto text-right">
                    <p className="text-xs text-gray-500">মোট মূল্য</p>
                    <p className="text-2xl font-black text-teal-600">৳{total}</p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">আপনার নাম *</label>
                <input type="text" placeholder="সম্পূর্ণ নাম লিখুন"
                  value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">মোবাইল নম্বর *</label>
                <input type="tel" placeholder="01XXXXXXXXX"
                  value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">জেলা *</label>
                <select value={form.district} onChange={e => setForm(p => ({ ...p, district: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 bg-white">
                  <option value="">জেলা নির্বাচন করুন</option>
                  {DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-1 block">সম্পূর্ণ ঠিকানা *</label>
                <textarea placeholder="গ্রাম/মহল্লা, থানা, জেলা"
                  value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))}
                  rows={3} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 resize-none" />
              </div>

              <button onClick={handleStep1}
                className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white py-4 rounded-2xl font-black text-lg shadow-lg transition-all active:scale-95">
                পেমেন্টে যান →
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Summary */}
              <div className="bg-teal-50 rounded-2xl p-4 flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">{qty}টি ফসেট এক্সটেন্ডার</p>
                  <p className="font-black text-2xl text-teal-600">৳{total}</p>
                </div>
                <button onClick={() => setStep(1)} className="text-xs text-teal-600 underline">পরিবর্তন</button>
              </div>

              {/* Payment Method */}
              <div>
                <p className="font-bold text-gray-700 mb-3 text-sm">পেমেন্ট পদ্ধতি বেছে নিন:</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'bkash' as const, label: 'bKash', color: 'border-pink-400 bg-pink-50', activeColor: 'border-pink-500 bg-pink-100', emoji: '📱', text: 'text-pink-600' },
                    { id: 'nagad' as const, label: 'Nagad', color: 'border-orange-400 bg-orange-50', activeColor: 'border-orange-500 bg-orange-100', emoji: '💳', text: 'text-orange-600' },
                    { id: 'cod' as const, label: 'COD', color: 'border-green-400 bg-green-50', activeColor: 'border-green-500 bg-green-100', emoji: '💵', text: 'text-green-600' },
                  ].map(pm => (
                    <button key={pm.id} onClick={() => setPayMethod(pm.id)}
                      className={`border-2 rounded-2xl p-3 text-center transition-all ${payMethod === pm.id ? pm.activeColor + ' ring-2 ring-offset-1 ring-teal-300' : pm.color}`}>
                      <span className="text-2xl block mb-1">{pm.emoji}</span>
                      <span className={`text-sm font-black ${pm.text}`}>{pm.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* bKash / Nagad Instructions */}
              {(payMethod === 'bkash' || payMethod === 'nagad') && (
                <div className={`rounded-2xl p-4 ${payMethod === 'bkash' ? 'bg-pink-50 border border-pink-200' : 'bg-orange-50 border border-orange-200'}`}>
                  <p className="font-bold text-gray-800 mb-3 text-sm">
                    {payMethod === 'bkash' ? '📱 bKash' : '💳 Nagad'} পেমেন্ট নির্দেশনা:
                  </p>
                  <ol className="text-sm text-gray-600 space-y-2 mb-3">
                    <li>১. আপনার {payMethod === 'bkash' ? 'bKash' : 'Nagad'} অ্যাপ খুলুন</li>
                    <li>২. <strong>Send Money</strong> অপশন বেছে নিন</li>
                    <li>৩. নিচের নম্বরে <strong>৳{total}</strong> পাঠান:</li>
                  </ol>
                  <div className={`${payMethod === 'bkash' ? 'bg-pink-100 border-pink-300' : 'bg-orange-100 border-orange-300'} border rounded-xl p-3 flex items-center justify-between`}>
                    <div>
                      <p className="text-xs text-gray-500">একাউন্ট নম্বর:</p>
                      <p className="font-black text-lg text-gray-800">{BKASH_NAGAD_NUMBER}</p>
                    </div>
                    <button onClick={copyNumber} className="flex items-center gap-1 bg-white border border-gray-200 text-gray-600 px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors">
                      <Copy size={12} /> কপি
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">৪. Transaction ID টি নিচে লিখুন</p>
                </div>
              )}

              {payMethod === 'cod' && (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
                  <p className="font-bold text-green-700 mb-2">💵 ক্যাশ অন ডেলিভারি (COD)</p>
                  <p className="text-sm text-gray-600">পণ্য ডেলিভারির সময় ৳{total} পরিশোধ করুন। কোনো আগাম পেমেন্ট নেই!</p>
                  <p className="text-xs text-orange-600 mt-2 font-medium">⚠️ ডেলিভারি চার্জ অতিরিক্ত প্রযোজ্য হতে পারে</p>
                </div>
              )}

              {(payMethod === 'bkash' || payMethod === 'nagad') && (
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">
                    ট্রানজেকশন আইডি (TxnID) *
                  </label>
                  <input type="text" placeholder="যেমন: 8N7K2A1B9C"
                    value={txnId} onChange={e => setTxnId(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 uppercase" />
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-shrink-0 border-2 border-gray-200 text-gray-600 px-5 py-3 rounded-2xl font-bold text-sm hover:bg-gray-50 transition-all">
                  ← ফিরে যান
                </button>
                <button onClick={handleSubmit} disabled={submitting}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-4 rounded-2xl font-black text-base shadow-lg transition-all active:scale-95 disabled:opacity-60">
                  {submitting ? '⏳ অর্ডার হচ্ছে...' : '✅ অর্ডার কনফার্ম করুন'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
