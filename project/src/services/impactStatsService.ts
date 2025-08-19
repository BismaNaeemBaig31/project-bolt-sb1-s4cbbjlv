import { supabase } from '../lib/supabase';

export interface ImpactStat {
  id: string;
  icon: string;
  number: string;
  label: string;
  color: string;
  bg_color: string;
  order_index: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: string;
  icon: string;
  order_index: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ImpactStatCreate {
  icon: string;
  number: string;
  label: string;
  color: string;
  bg_color: string;
  order_index: number;
  is_active: boolean;
}

export interface AchievementCreate {
  title: string;
  description: string;
  year: string;
  icon: string;
  order_index: number;
  is_active: boolean;
}

export interface ImpactStatUpdate {
  icon?: string;
  number?: string;
  label?: string;
  color?: string;
  bg_color?: string;
  order_index?: number;
  is_active?: boolean;
}

export interface AchievementUpdate {
  title?: string;
  description?: string;
  year?: string;
  icon?: string;
  order_index?: number;
  is_active?: boolean;
}

export const impactStatsService = {
  // Impact Stats Methods
  async getAllStats(): Promise<ImpactStat[]> {
    const { data, error } = await supabase
      .from('impact_stats')
      .select('*')
      .order('order_index', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  async getActiveStats(): Promise<ImpactStat[]> {
    const { data, error } = await supabase
      .from('impact_stats')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  async createStat(stat: ImpactStatCreate): Promise<ImpactStat> {
    const { data, error } = await supabase
      .from('impact_stats')
      .insert([{
        ...stat,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateStat(id: string, updates: ImpactStatUpdate): Promise<ImpactStat> {
    const { data, error } = await supabase
      .from('impact_stats')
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

  async deleteStat(id: string): Promise<void> {
    const { error } = await supabase
      .from('impact_stats')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  // Achievements Methods
  async getAllAchievements(): Promise<Achievement[]> {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .order('order_index', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  async getActiveAchievements(): Promise<Achievement[]> {
    const { data, error } = await supabase
      .from('achievements')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  async createAchievement(achievement: AchievementCreate): Promise<Achievement> {
    const { data, error } = await supabase
      .from('achievements')
      .insert([{
        ...achievement,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateAchievement(id: string, updates: AchievementUpdate): Promise<Achievement> {
    const { data, error } = await supabase
      .from('achievements')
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

  async deleteAchievement(id: string): Promise<void> {
    const { error } = await supabase
      .from('achievements')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
}; 