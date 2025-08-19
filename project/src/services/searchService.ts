import { supabase } from '../lib/supabase';

export interface SearchResult {
  id: string;
  type: 'donation' | 'volunteer' | 'contact' | 'content' | 'appeal' | 'partner' | 'news' | 'testimonial';
  title: string;
  description: string;
  url: string;
  timestamp: string;
}

export const searchService = {
  async searchAll(query: string): Promise<SearchResult[]> {
    if (!query.trim()) return [];

    const results: SearchResult[] = [];

    try {
      // Search donations
      const { data: donations } = await supabase
        .from('donations')
        .select('id, donor_name, amount, created_at')
        .or(`donor_name.ilike.%${query}%,donor_email.ilike.%${query}%`)
        .limit(5);

      if (donations) {
        donations.forEach(donation => {
          results.push({
            id: donation.id,
            type: 'donation',
            title: `Donation by ${donation.donor_name}`,
            description: `Amount: PKR ${donation.amount}`,
            url: `/admin/donations`,
            timestamp: donation.created_at
          });
        });
      }

      // Search volunteers
      const { data: volunteers } = await supabase
        .from('volunteers')
        .select('id, name, email, created_at')
        .or(`name.ilike.%${query}%,email.ilike.%${query}%`)
        .limit(5);

      if (volunteers) {
        volunteers.forEach(volunteer => {
          results.push({
            id: volunteer.id,
            type: 'volunteer',
            title: `Volunteer: ${volunteer.name}`,
            description: volunteer.email,
            url: `/admin/volunteers`,
            timestamp: volunteer.created_at
          });
        });
      }

      // Search contacts
      const { data: contacts } = await supabase
        .from('contacts')
        .select('id, name, email, subject, created_at')
        .or(`name.ilike.%${query}%,email.ilike.%${query}%,subject.ilike.%${query}%`)
        .limit(5);

      if (contacts) {
        contacts.forEach(contact => {
          results.push({
            id: contact.id,
            type: 'contact',
            title: `Contact from ${contact.name}`,
            description: contact.subject,
            url: `/admin/forms`,
            timestamp: contact.created_at
          });
        });
      }

      // Search appeals
      const { data: appeals } = await supabase
        .from('appeals')
        .select('id, title, description, created_at')
        .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
        .limit(5);

      if (appeals) {
        appeals.forEach(appeal => {
          results.push({
            id: appeal.id,
            type: 'appeal',
            title: appeal.title,
            description: appeal.description.substring(0, 100) + '...',
            url: `/admin/content`,
            timestamp: appeal.created_at
          });
        });
      }

      // Search testimonials
      const { data: testimonials } = await supabase
        .from('testimonials')
        .select('id, name, content, created_at')
        .or(`name.ilike.%${query}%,content.ilike.%${query}%`)
        .limit(5);

      if (testimonials) {
        testimonials.forEach(testimonial => {
          results.push({
            id: testimonial.id,
            type: 'testimonial',
            title: `Testimonial by ${testimonial.name}`,
            description: testimonial.content.substring(0, 100) + '...',
            url: `/admin/content`,
            timestamp: testimonial.created_at
          });
        });
      }

    } catch (error) {
      console.error('Search error:', error);
    }

    // Sort by timestamp (newest first)
    return results.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  async searchByType(type: string, query: string): Promise<SearchResult[]> {
    if (!query.trim()) return [];

    try {
      switch (type) {
        case 'donations':
          const { data: donations } = await supabase
            .from('donations')
            .select('id, donor_name, amount, created_at')
            .or(`donor_name.ilike.%${query}%,donor_email.ilike.%${query}%`)
            .limit(10);

          return donations?.map(donation => ({
            id: donation.id,
            type: 'donation',
            title: `Donation by ${donation.donor_name}`,
            description: `Amount: PKR ${donation.amount}`,
            url: `/admin/donations`,
            timestamp: donation.created_at
          })) || [];

        case 'volunteers':
          const { data: volunteers } = await supabase
            .from('volunteers')
            .select('id, name, email, created_at')
            .or(`name.ilike.%${query}%,email.ilike.%${query}%`)
            .limit(10);

          return volunteers?.map(volunteer => ({
            id: volunteer.id,
            type: 'volunteer',
            title: `Volunteer: ${volunteer.name}`,
            description: volunteer.email,
            url: `/admin/volunteers`,
            timestamp: volunteer.created_at
          })) || [];

        case 'contacts':
          const { data: contacts } = await supabase
            .from('contacts')
            .select('id, name, email, subject, created_at')
            .or(`name.ilike.%${query}%,email.ilike.%${query}%,subject.ilike.%${query}%`)
            .limit(10);

          return contacts?.map(contact => ({
            id: contact.id,
            type: 'contact',
            title: `Contact from ${contact.name}`,
            description: contact.subject,
            url: `/admin/forms`,
            timestamp: contact.created_at
          })) || [];

        default:
          return [];
      }
    } catch (error) {
      console.error('Search error:', error);
      return [];
    }
  }
}; 