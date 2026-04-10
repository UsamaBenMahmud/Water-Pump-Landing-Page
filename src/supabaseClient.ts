import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Order = {
  id?: string;
  created_at?: string;
  customer_name: string;
  phone: string;
  address: string;
  district: string;
  quantity: number;
  total_price: number;
  payment_method: 'bkash' | 'nagad' | 'cod';
  transaction_id?: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  notes?: string;
};

export type Review = {
  id?: string;
  created_at?: string;
  name: string;
  rating: number;
  comment: string;
  approved: boolean;
};
