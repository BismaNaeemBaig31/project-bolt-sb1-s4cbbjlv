import { supabase } from '../lib/supabase';
import type { Donation } from '../lib/supabase';

export interface DonationData {
  amount: number;
  currency: string;
  donor_name: string;
  donor_email: string;
  donor_phone?: string;
  category: string;
  payment_method: string;
}

export const donationService = {
  async createDonation(data: DonationData): Promise<Donation> {
    const { data: donation, error } = await supabase
      .from('donations')
      .insert([{
        ...data,
        status: 'pending'
      }])
      .select()
      .single();

    if (error) throw error;
    return donation;
  },

  async updateDonationStatus(id: string, status: 'completed' | 'failed') {
    const { error } = await supabase
      .from('donations')
      .update({ status })
      .eq('id', id);

    if (error) throw error;
  },

  async getDonations() {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async getDonationsByCategory(category: string) {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  }
};