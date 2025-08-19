import { supabase } from '../lib/supabase';
import type { Contact } from '../lib/supabase';

export interface ContactData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  inquiry_type: string;
}

export interface ContactUpdateData {
  status?: string;
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  inquiry_type?: string;
}

export const contactService = {
  async submitContact(data: ContactData): Promise<Contact> {
    console.log('ContactService: Attempting to submit contact data:', data);
    
    const { data: contact, error } = await supabase
      .from('contacts')
      .insert([data])
      .select()
      .single();

    if (error) {
      console.error('ContactService: Supabase error:', error);
      throw error;
    }
    
    console.log('ContactService: Successfully submitted contact:', contact);
    return contact;
  },

  async getContacts() {
    const { data, error } = await supabase
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async updateContact(id: string, updates: ContactUpdateData) {
    const { data, error } = await supabase
      .from('contacts')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteContact(id: string) {
    const { error } = await supabase
      .from('contacts')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }
};