import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { X, Package, Users, Star, CheckCircle, XCircle, Truck, BarChart2, RefreshCw, Eye, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';

const ADMIN_EMAIL = 'omahmud59@gmail.com';
const ADMIN_PASSWORD = 'osama#50820';

interface Order {
  id: string;
  created_at: string;
  customer_name: string;
  phone: string;
  address: string;
  district: string;
  quantity: number;
  total_price: number;
  payment_method: string;
  transaction_id?: string;
  status: string;
  notes?: string;
}

interface Review {
  id: string;
  created_at: string;
  name: string;
  rating: number;
  comment: string;
  approved: boolean;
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

interface AdminPanelProps {
  onClose: () => void;
  productData: ProductData;
  onProductSave: (product: ProductData) => void;
  videoUrl?: string | null;
  onVideoSave: (url: string | null) => void;
}

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};
const STATUS_LABELS: Record<string, string> = {
  pending: 'পেন্ডিং',
  confirmed: 'কনফার্ম',
  shipped: 'শিপড',
  delivered: 'ডেলিভারড',
  cancelled: 'বাতিল',
};

interface AdminPanelProps {
  onClose: () => void;
}

// Demo data for when Supabase is not connected
const DEMO_ORDERS: Order[] = [
  { id: '1', created_at: new Date().toISOString(), customer_name: 'রহিমা বেগম', phone: '01711111111', address: 'মিরপুর, ঢাকা', district: 'ঢাকা', quantity: 2, total_price: 520, payment_method: 'bkash', transaction_id: 'TXN123456', status: 'pending' },
  { id: '2', created_at: new Date(Date.now() - 86400000).toISOString(), customer_name: 'করিম সাহেব', phone: '01822222222', address: 'চট্টগ্রাম শহর', district: 'চট্টগ্রাম', quantity: 1, total_price: 260, payment_method: 'cod', status: 'confirmed' },
  { id: '3', created_at: new Date(Date.now() - 172800000).toISOString(), customer_name: 'নাজমা আক্তার', phone: '01933333333', address: 'সিলেট সদর', district: 'সিলেট', quantity: 3, total_price: 780, payment_method: 'nagad', transaction_id: 'NGD987654', status: 'delivered' },
];

export default function AdminPanel({ onClose, productData, onProductSave, videoUrl, onVideoSave }: AdminPanelProps) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<'orders' | 'reviews' | 'stats' | 'product'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [productForm, setProductForm] = useState<ProductData>(productData);
  const [videoForm, setVideoForm] = useState(videoUrl || '');

  useEffect(() => {
    setProductForm(productData);
    setVideoForm(videoUrl || '');
  }, [productData, videoUrl]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProductForm(prev => ({ ...prev, imageUrl: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const saveProduct = () => {
    onProductSave(productForm);
    toast.success('প্রোডাক্ট তথ্য সংরক্ষণ হয়েছে');
  };

  const saveVideo = () => {
    const url = videoForm.trim();
    onVideoSave(url || null);
    toast.success(url ? 'ভিডিও URL সংরক্ষণ হয়েছে' : 'ভিডিও রিসেট হয়েছে');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.email === ADMIN_EMAIL && loginForm.password === ADMIN_PASSWORD) {
      setLoggedIn(true);
      setLoginError('');
      loadData();
    } else {
      setLoginError('ইমেইল বা পাসওয়ার্ড ভুল!');
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (ordersError) throw ordersError;
      setOrders(ordersData || DEMO_ORDERS);

      const { data: reviewsData, error: reviewsError } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (reviewsError) throw reviewsError;
      setReviews(reviewsData || []);
    } catch {
      // Use demo data when Supabase not configured
      setOrders(DEMO_ORDERS);
      setReviews([]);
      toast('ডেমো ডেটা দেখানো হচ্ছে (Supabase সংযুক্ত নেই)', { icon: 'ℹ️' });
    }
    setLoading(false);
  };

  useEffect(() => {
    if (loggedIn) loadData();
  }, [loggedIn]);

  const updateOrderStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase.from('orders').update({ status }).eq('id', id);
      if (error) throw error;
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
      toast.success('অর্ডার স্ট্যাটাস আপডেট হয়েছে');
    } catch {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
      toast.success('স্ট্যাটাস আপডেট হয়েছে (ডেমো)');
    }
  };

  const toggleReview = async (id: string, approved: boolean) => {
    try {
      const { error } = await supabase.from('reviews').update({ approved }).eq('id', id);
      if (error) throw error;
      setReviews(prev => prev.map(r => r.id === id ? { ...r, approved } : r));
      toast.success(approved ? 'রিভিউ অনুমোদিত' : 'রিভিউ লুকানো হয়েছে');
    } catch {
      toast.error('আপডেট ব্যর্থ হয়েছে');
    }
  };

  const filteredOrders = filterStatus === 'all' ? orders : orders.filter(o => o.status === filterStatus);

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    revenue: orders.filter(o => o.status !== 'cancelled').reduce((a, o) => a + o.total_price, 0),
  };

  if (!loggedIn) {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Package className="text-teal-600" size={28} />
            </div>
            <h2 className="text-xl font-black text-gray-800">Admin Login</h2>
            <p className="text-gray-500 text-sm">Assaraab Admin Panel</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="email" placeholder="ইমেইল"
              value={loginForm.email} onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400" />
            <input type="password" placeholder="পাসওয়ার্ড"
              value={loginForm.password} onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400" />
            {loginError && <p className="text-red-500 text-sm">{loginError}</p>}
            <button type="submit" className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-2xl font-bold transition-colors">
              লগইন করুন
            </button>
            <button type="button" onClick={onClose} className="w-full border border-gray-200 text-gray-600 py-3 rounded-2xl font-medium text-sm hover:bg-gray-50 transition-colors">
              বাতিল
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[200] bg-gray-50 overflow-y-auto">
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-gray-900 to-teal-900 text-white px-4 py-4 sticky top-0 z-10 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
              <Package size={16} />
            </div>
            <div>
              <h1 className="font-black text-lg">Assaraab Admin</h1>
              <p className="text-teal-300 text-xs">{ADMIN_EMAIL}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={loadData} className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors">
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>
            <button onClick={onClose} className="bg-red-500 hover:bg-red-600 p-2 rounded-lg transition-colors">
              <X size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'মোট অর্ডার', value: stats.total, icon: Package, color: 'bg-blue-500' },
            { label: 'পেন্ডিং', value: stats.pending, icon: Users, color: 'bg-yellow-500' },
            { label: 'ডেলিভারড', value: stats.delivered, icon: Truck, color: 'bg-green-500' },
            { label: 'মোট আয় (৳)', value: stats.revenue.toLocaleString(), icon: BarChart2, color: 'bg-teal-500' },
          ].map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className={`${s.color} w-10 h-10 rounded-xl flex items-center justify-center mb-3`}>
                <s.icon size={18} className="text-white" />
              </div>
              <p className="text-2xl font-black text-gray-800">{s.value}</p>
              <p className="text-gray-500 text-xs">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 bg-white rounded-2xl p-1 shadow-sm border border-gray-100 w-fit">
          {[
            { id: 'orders' as const, label: '📦 অর্ডার', count: orders.length },
            { id: 'reviews' as const, label: '⭐ রিভিউ', count: reviews.length },
            { id: 'product' as const, label: '🛠️ প্রোডাক্ট', count: null },
            { id: 'stats' as const, label: '📊 রিপোর্ট', count: null },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${tab === t.id ? 'bg-teal-500 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50'}`}>
              {t.label} {t.count !== null && <span className="ml-1 bg-white/30 px-1.5 py-0.5 rounded-full text-xs">{t.count}</span>}
            </button>
          ))}
        </div>

        {/* Orders Tab */}
        {tab === 'orders' && (
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(s => (
                <button key={s} onClick={() => setFilterStatus(s)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${filterStatus === s ? 'bg-teal-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-teal-300'}`}>
                  {s === 'all' ? 'সব' : STATUS_LABELS[s]}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredOrders.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center text-gray-500">কোনো অর্ডার নেই</div>
              ) : filteredOrders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-4 flex items-center justify-between cursor-pointer" onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center">
                        <Package size={18} className="text-teal-600" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800 text-sm">{order.customer_name}</p>
                        <p className="text-xs text-gray-500">{order.phone} • {order.district}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold px-2 py-1 rounded-lg ${STATUS_COLORS[order.status]}`}>{STATUS_LABELS[order.status]}</span>
                      <span className="font-black text-teal-600 text-sm">৳{order.total_price}</span>
                      <ChevronDown size={16} className={`text-gray-400 transition-transform ${expandedOrder === order.id ? 'rotate-180' : ''}`} />
                    </div>
                  </div>

                  {expandedOrder === order.id && (
                    <div className="px-4 pb-4 border-t border-gray-50">
                      <div className="grid md:grid-cols-2 gap-4 mt-3">
                        <div className="bg-gray-50 rounded-xl p-3 space-y-2 text-sm">
                          <p><span className="text-gray-500">পণ্য:</span> <span className="font-semibold">{order.quantity}টি ফসেট এক্সটেন্ডার</span></p>
                          <p><span className="text-gray-500">মোট:</span> <span className="font-bold text-teal-600">৳{order.total_price}</span></p>
                          <p><span className="text-gray-500">পেমেন্ট:</span> <span className="font-semibold uppercase">{order.payment_method}</span></p>
                          {order.transaction_id && <p><span className="text-gray-500">TxnID:</span> <span className="font-mono text-xs">{order.transaction_id}</span></p>}
                          <p><span className="text-gray-500">তারিখ:</span> <span>{new Date(order.created_at).toLocaleDateString('bn-BD')}</span></p>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-3 text-sm">
                          <p className="text-gray-500 mb-1">ঠিকানা:</p>
                          <p className="font-semibold">{order.address}, {order.district}</p>

                          <div className="mt-3">
                            <p className="text-gray-500 mb-2 text-xs">স্ট্যাটাস পরিবর্তন:</p>
                            <div className="flex flex-wrap gap-1">
                              {['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(s => (
                                <button key={s} onClick={() => updateOrderStatus(order.id, s)}
                                  className={`text-xs px-2 py-1 rounded-lg font-bold transition-all border ${order.status === s ? STATUS_COLORS[s] + ' border-transparent' : 'border-gray-200 text-gray-500 hover:border-teal-300'}`}>
                                  {STATUS_LABELS[s]}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {tab === 'reviews' && (
          <div className="space-y-3">
            {reviews.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center">
                <Star className="mx-auto text-gray-300 mb-3" size={40} />
                <p className="text-gray-500">এখনো কোনো রিভিউ নেই</p>
              </div>
            ) : reviews.map(review => (
              <div key={review.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-gray-800 text-sm">{review.name}</p>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={10} className={s <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'} />
                        ))}
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${review.approved ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {review.approved ? 'অনুমোদিত' : 'পেন্ডিং'}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">{review.comment}</p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(review.created_at).toLocaleDateString('bn-BD')}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button onClick={() => toggleReview(review.id, !review.approved)}
                      className={`p-2 rounded-xl transition-colors ${review.approved ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-green-50 text-green-500 hover:bg-green-100'}`}>
                      {review.approved ? <XCircle size={16} /> : <CheckCircle size={16} />}
                    </button>
                    <button className="p-2 rounded-xl bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors">
                      <Eye size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Tab */}
        {tab === 'product' && (
          <div className="grid gap-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4">প্রোডাক্ট কন্টেন্ট আপডেট করুন</h3>
              <div className="grid gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">ব্র্যান্ড</label>
                  <input
                    type="text"
                    value={productForm.brand}
                    onChange={e => setProductForm(prev => ({ ...prev, brand: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">টাইটেল</label>
                  <input
                    type="text"
                    value={productForm.title}
                    onChange={e => setProductForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">সাবটাইটেল</label>
                  <input
                    type="text"
                    value={productForm.subtitle}
                    onChange={e => setProductForm(prev => ({ ...prev, subtitle: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">বর্ণনা</label>
                  <textarea
                    value={productForm.description}
                    onChange={e => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={4}
                    className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 resize-none"
                  />
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1 block">রেগুলার মূল্য</label>
                    <input
                      type="text"
                      value={productForm.regularPrice}
                      onChange={e => setProductForm(prev => ({ ...prev, regularPrice: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1 block">অফার মূল্য</label>
                    <input
                      type="text"
                      value={productForm.offerPrice}
                      onChange={e => setProductForm(prev => ({ ...prev, offerPrice: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-1 block">সাশ্রয়</label>
                    <input
                      type="text"
                      value={productForm.savingText}
                      onChange={e => setProductForm(prev => ({ ...prev, savingText: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">প্রোডাক্ট ইমেজ URL</label>
                  <input
                    type="text"
                    value={productForm.imageUrl}
                    onChange={e => setProductForm(prev => ({ ...prev, imageUrl: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-1 block">অথবা ইমেজ আপলোড করুন</label>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full text-sm text-gray-700" />
                </div>
                {productForm.imageUrl && (
                  <div className="rounded-3xl overflow-hidden border border-gray-200 bg-gray-50">
                    <img src={productForm.imageUrl} alt="Product preview" className="w-full object-cover" />
                  </div>
                )}
              </div>
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button onClick={saveProduct} className="bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-2xl font-bold transition-colors">
                  প্রোডাক্ট সংরক্ষণ করুন
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4">ভিডিও সেটিংস</h3>
              <p className="text-gray-500 text-sm mb-3">ভিডিও URL দিন (MP4/WebM)। এই ভিডিওটি প্রধান পাতায় দেখাবে।</p>
              <input
                type="text"
                value={videoForm}
                onChange={e => setVideoForm(e.target.value)}
                placeholder="https://..."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100"
              />
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <button onClick={saveVideo} className="bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-2xl font-bold transition-colors">
                  ভিডিও সংরক্ষণ করুন
                </button>
                <button onClick={() => { setVideoForm(''); onVideoSave(null); toast.success('ভিডিও রিসেট হয়েছে'); }} className="border border-gray-200 text-gray-700 py-3 rounded-2xl font-medium hover:bg-gray-50 transition-colors">
                  ভিডিও রিসেট করুন
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Stats Tab */}
        {tab === 'stats' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><BarChart2 size={18} className="text-teal-500" /> পেমেন্ট পদ্ধতি</h3>
              {['bkash', 'nagad', 'cod'].map(pm => {
                const count = orders.filter(o => o.payment_method === pm).length;
                const pct = orders.length ? Math.round((count / orders.length) * 100) : 0;
                return (
                  <div key={pm} className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium uppercase">{pm}</span>
                      <span className="text-gray-500">{count} ({pct}%)</span>
                    </div>
                    <div className="bg-gray-100 rounded-full h-2">
                      <div className="bg-teal-500 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Truck size={18} className="text-teal-500" /> অর্ডার স্ট্যাটাস</h3>
              {['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(s => {
                const count = orders.filter(o => o.status === s).length;
                const pct = orders.length ? Math.round((count / orders.length) * 100) : 0;
                return (
                  <div key={s} className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className={`font-medium px-2 py-0.5 rounded-lg text-xs ${STATUS_COLORS[s]}`}>{STATUS_LABELS[s]}</span>
                      <span className="text-gray-500">{count} ({pct}%)</span>
                    </div>
                    <div className="bg-gray-100 rounded-full h-2">
                      <div className="bg-teal-500 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
