import { supabase } from '../lib/supabase';
import type { Newsletter } from '../lib/supabase';

export const newsletterService = {
  async subscribe(email: string): Promise<Newsletter> {
    // Check if email already exists
    const { data: existing } = await supabase
      .from('newsletter')
      .select('email')
      .eq('email', email)
      .single();

    if (existing) {
      throw new Error('Email already subscribed');
    }

    const { data: subscription, error } = await supabase
      .from('newsletter')
      .insert([{ email }])
      .select()
      .single();

    if (error) throw error;
    return subscription;
  },

  async getSubscriptions() {
    const { data, error } = await supabase
      .from('newsletter')
      .select('*')
      .order('subscribed_at', { ascending: false });

    if (error) throw error;
    return data;
  }
};