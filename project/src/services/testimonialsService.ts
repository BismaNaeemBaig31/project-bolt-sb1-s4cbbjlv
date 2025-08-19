import { supabase } from '../lib/supabase';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  image_url: string;
  content: string;
  rating: number;
  order_index: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TestimonialCreate {
  name: string;
  role: string;
  location: string;
  image_url: string;
  content: string;
  rating: number;
  order_index: number;
  is_active: boolean;
}

export interface TestimonialUpdate {
  name?: string;
  role?: string;
  location?: string;
  image_url?: string;
  content?: string;
  rating?: number;
  order_index?: number;
  is_active?: boolean;
}

export const testimonialsService = {
  async getAll(): Promise<Testimonial[]> {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('order_index', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  async getActive(): Promise<Testimonial[]> {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_active', true)
      .order('order_index', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  async getById(id: string): Promise<Testimonial> {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(testimonial: TestimonialCreate): Promise<Testimonial> {
    const { data, error } = await supabase
      .from('testimonials')
      .insert([{
        ...testimonial,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: TestimonialUpdate): Promise<Testimonial> {
    const { data, error } = await supabase
      .from('testimonials')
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
      .from('testimonials')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
}; 