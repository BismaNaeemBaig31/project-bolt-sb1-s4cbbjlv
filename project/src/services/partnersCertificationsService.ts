import { supabase } from '../lib/supabase';

export interface PartnerCertification {
  id: string;
  name: string;
  type: 'partner' | 'certification';
  logo_url?: string;
  description?: string;
  website_url?: string;
  issuer?: string;
  valid_until?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const partnersCertificationsService = {
  async getAll(): Promise<PartnerCertification[]> {
    const { data, error } = await supabase
      .from('partners_certifications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getActive(): Promise<PartnerCertification[]> {
    const { data, error } = await supabase
      .from('partners_certifications')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getByType(type: 'partner' | 'certification'): Promise<PartnerCertification[]> {
    const { data, error } = await supabase
      .from('partners_certifications')
      .select('*')
      .eq('type', type)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getById(id: string): Promise<PartnerCertification | null> {
    const { data, error } = await supabase
      .from('partners_certifications')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async create(item: Omit<PartnerCertification, 'id' | 'created_at' | 'updated_at'>): Promise<PartnerCertification> {
    const { data, error } = await supabase
      .from('partners_certifications')
      .insert([item])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: Partial<PartnerCertification>): Promise<PartnerCertification> {
    const { data, error } = await supabase
      .from('partners_certifications')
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

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('partners_certifications')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async toggleStatus(id: string, isActive: boolean): Promise<void> {
    const { error } = await supabase
      .from('partners_certifications')
      .update({ is_active: isActive })
      .eq('id', id);

    if (error) throw error;
  }
};