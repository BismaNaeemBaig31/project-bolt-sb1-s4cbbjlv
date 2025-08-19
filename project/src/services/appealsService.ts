import { supabase } from '../lib/supabase';

export interface AppealData {
  id: string;
  title: string;
  description: string;
  image_url?: string;
  target_amount: number;
  current_raised: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const appealsService = {
  async getAppeals(): Promise<AppealData[]> {
    const { data, error } = await supabase
      .from('appeals')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getActiveAppeals(): Promise<AppealData[]> {
    const { data, error } = await supabase
      .from('appeals')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getAppealById(id: string): Promise<AppealData | null> {
    const { data, error } = await supabase
      .from('appeals')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async createAppeal(appeal: Omit<AppealData, 'id' | 'created_at' | 'updated_at'>): Promise<AppealData> {
    const { data, error } = await supabase
      .from('appeals')
      .insert([appeal])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateAppeal(id: string, updates: Partial<AppealData>): Promise<AppealData> {
    const { data, error } = await supabase
      .from('appeals')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteAppeal(id: string): Promise<void> {
    const { error } = await supabase
      .from('appeals')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async toggleAppealStatus(id: string, isActive: boolean): Promise<void> {
    const { error } = await supabase
      .from('appeals')
      .update({ is_active: isActive })
      .eq('id', id);

    if (error) throw error;
  },

  async updateRaisedAmount(id: string, amount: number): Promise<void> {
    const { error } = await supabase
      .from('appeals')
      .update({ current_raised: amount })
      .eq('id', id);

    if (error) throw error;
  }
};