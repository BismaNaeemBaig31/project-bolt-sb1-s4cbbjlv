import { supabase } from '../lib/supabase';

export interface SuccessStory {
  id: string;
  title: string;
  description: string;
  image_url?: string;
  category: string;
  read_time: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface SuccessStoryCreate {
  title: string;
  description: string;
  image_url?: string;
  category: string;
  read_time: string;
  featured: boolean;
}

export interface SuccessStoryUpdate {
  title?: string;
  description?: string;
  image_url?: string;
  category?: string;
  read_time?: string;
  featured?: boolean;
}

export const successStoriesService = {
  async getAll(): Promise<SuccessStory[]> {
    const { data, error } = await supabase
      .from('success_stories')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async getById(id: string): Promise<SuccessStory> {
    const { data, error } = await supabase
      .from('success_stories')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(story: SuccessStoryCreate): Promise<SuccessStory> {
    const { data, error } = await supabase
      .from('success_stories')
      .insert([{
        ...story,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: SuccessStoryUpdate): Promise<SuccessStory> {
    const { data, error } = await supabase
      .from('success_stories')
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
      .from('success_stories')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  },

  async getFeatured(): Promise<SuccessStory[]> {
    const { data, error } = await supabase
      .from('success_stories')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  async getByCategory(category: string): Promise<SuccessStory[]> {
    const { data, error } = await supabase
      .from('success_stories')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  }
}; 