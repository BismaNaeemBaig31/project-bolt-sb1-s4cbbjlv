import { supabase } from '../lib/supabase';

export interface WebsiteContent {
  id: string;
  section_key: string;
  content_type: 'text' | 'image' | 'url' | 'json';
  text_content?: string;
  image_url?: string;
  link_url?: string;
  json_content?: any;
  is_active: boolean;
  last_updated_by?: string;
  created_at: string;
  updated_at: string;
}

// Utility function to strip HTML tags
const stripHtmlTags = (html: string): string => {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
};

export const contentService = {
  async getContentByKey(sectionKey: string): Promise<WebsiteContent | null> {
    const { data, error } = await supabase
      .from('website_content')
      .select('*')
      .eq('section_key', sectionKey)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  async getContentByKeys(sectionKeys: string[]): Promise<WebsiteContent[]> {
    const { data, error } = await supabase
      .from('website_content')
      .select('*')
      .in('section_key', sectionKeys);

    if (error) throw error;
    return data || [];
  },

  async getAllContent(): Promise<WebsiteContent[]> {
    const { data, error } = await supabase
      .from('website_content')
      .select('*')
      .order('section_key');

    if (error) throw error;
    return data || [];
  },

  async updateContent(sectionKey: string, updates: Partial<WebsiteContent>): Promise<WebsiteContent> {
    // Don't strip HTML tags for rich text content - let ReactQuill handle formatting
    // Only strip HTML for simple text fields if needed
    
    // First check if the content exists
    const existingContent = await this.getContentByKey(sectionKey);
    
    if (existingContent) {
      // Update existing content
      const { data, error } = await supabase
        .from('website_content')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('section_key', sectionKey)
        .select()
        .single();

      if (error) throw error;
      return data;
    } else {
      // Create new content
    const { data, error } = await supabase
      .from('website_content')
        .insert([{
        section_key: sectionKey,
        ...updates,
        updated_at: new Date().toISOString()
        }])
      .select()
      .single();

    if (error) throw error;
    return data;
    }
  },

  async createContent(content: Omit<WebsiteContent, 'id' | 'created_at' | 'updated_at'>): Promise<WebsiteContent> {
    const { data, error } = await supabase
      .from('website_content')
      .insert([content])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteContent(sectionKey: string): Promise<void> {
    const { error } = await supabase
      .from('website_content')
      .delete()
      .eq('section_key', sectionKey);

    if (error) throw error;
  },

  async toggleContentStatus(sectionKey: string, isActive: boolean): Promise<void> {
    const { error } = await supabase
      .from('website_content')
      .update({ is_active: isActive })
      .eq('section_key', sectionKey);

    if (error) throw error;
  }
};