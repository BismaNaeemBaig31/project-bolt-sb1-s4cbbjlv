import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Donation {
  id: string;
  amount: number;
  currency: string;
  donor_name: string;
  donor_email: string;
  donor_phone?: string;
  category: string;
  payment_method: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  inquiry_type: string;
  created_at: string;
}

export interface Newsletter {
  id: string;
  email: string;
  subscribed_at: string;
}

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  profession?: string;
  volunteer_type: string;
  skills?: string;
  availability?: string;
  message?: string;
  created_at: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  joinDate: string;
  totalDonated: number;
  donationCount: number;
  impactPoints: number;
  level: string;
  role: 'admin' | 'donor' | 'editor';
}