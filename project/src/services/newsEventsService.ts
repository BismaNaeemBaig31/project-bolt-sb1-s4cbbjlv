import { supabase } from '../lib/supabase';

export interface NewsEvent {
  id: string;
  title: string;
  content: string;
  image_url?: string;
  type: 'news' | 'event';
  date: string;
  location?: string;
  excerpt?: string;
  category?: string;
  read_time?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const newsEventsService = {
  async getAll(): Promise<NewsEvent[]> {
    const { data, error } = await supabase
      .from('news_events')
      .select('*')
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getActive(): Promise<NewsEvent[]> {
    const { data, error } = await supabase
      .from('news_events')
      .select('*')
      .eq('is_active', true)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getByType(type: 'news' | 'event'): Promise<NewsEvent[]> {
    const { data, error } = await supabase
      .from('news_events')
      .select('*')
      .eq('type', type)
      .eq('is_active', true)
      .order('date', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getById(id: string): Promise<NewsEvent | null> {
    const { data, error } = await supabase
      .from('news_events')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async create(item: Omit<NewsEvent, 'id' | 'created_at' | 'updated_at'>): Promise<NewsEvent> {
    const { data, error } = await supabase
      .from('news_events')
      .insert([item])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async update(id: string, updates: Partial<NewsEvent>): Promise<NewsEvent> {
    const { data, error } = await supabase
      .from('news_events')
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
      .from('news_events')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  async toggleStatus(id: string, isActive: boolean): Promise<void> {
    const { error } = await supabase
      .from('news_events')
      .update({ is_active: isActive })
      .eq('id', id);

    if (error) throw error;
  }
};