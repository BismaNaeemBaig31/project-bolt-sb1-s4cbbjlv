import { supabase } from '../lib/supabase';
import type { Volunteer } from '../lib/supabase';

export interface VolunteerData {
  name: string;
  email: string;
  phone: string;
  city: string;
  profession?: string;
  volunteer_type: string;
  skills?: string;
  availability?: string;
  message?: string;
}

export interface VolunteerUpdateData {
  status?: string;
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  profession?: string;
  volunteer_type?: string;
  skills?: string;
  availability?: string;
  message?: string;
}

export const volunteerService = {
  async submitApplication(data: VolunteerData): Promise<Volunteer> {
    const { data: volunteer, error } = await supabase
      .from('volunteers')
      .insert([data])
      .select()
      .single();

    if (error) throw error;
    return volunteer;
  },

  async getVolunteers() {
    const { data, error } = await supabase
      .from('volunteers')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async updateVolunteer(id: string, updates: VolunteerUpdateData) {
    const { data, error } = await supabase
      .from('volunteers')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async deleteVolunteer(id: string) {
    const { error } = await supabase
      .from('volunteers')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }
};