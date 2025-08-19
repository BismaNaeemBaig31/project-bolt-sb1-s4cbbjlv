import { supabase } from '../lib/supabase';

export interface ZakatCalculation {
  id: string;
  user_email?: string;
  currency: string;
  cash_amount: number;
  gold_value: number;
  silver_value: number;
  investments: number;
  business_assets: number;
  debts: number;
  total_assets: number;
  net_assets: number;
  zakat_amount: number;
  nisab_threshold: number;
  is_zakat_due: boolean;
  created_at: string;
}

export const zakatService = {
  async saveCalculation(calculation: Omit<ZakatCalculation, 'id' | 'created_at'>): Promise<ZakatCalculation> {
    const { data, error } = await supabase
      .from('zakat_calculations')
      .insert([calculation])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getCalculations(): Promise<ZakatCalculation[]> {
    const { data, error } = await supabase
      .from('zakat_calculations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getCalculationsByEmail(email: string): Promise<ZakatCalculation[]> {
    const { data, error } = await supabase
      .from('zakat_calculations')
      .select('*')
      .eq('user_email', email)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async deleteCalculation(id: string): Promise<void> {
    const { error } = await supabase
      .from('zakat_calculations')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};