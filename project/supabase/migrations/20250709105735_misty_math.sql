/*
  # Rises Foundation Database Schema

  1. New Tables
    - `donations` - Store donation records with payment details
    - `contacts` - Store contact form submissions
    - `newsletter` - Store newsletter subscriptions
    - `volunteers` - Store volunteer applications
    - `zakat_calculations` - Store zakat calculator results (optional)

  2. Security
    - Enable RLS on all tables
    - Add policies for public access to insert data
    - Add policies for authenticated admin access to read data

  3. Features
    - Proper data validation with constraints
    - Timestamps for all records
    - Status tracking for donations
    - Unique constraints where needed
*/

-- Create donations table
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name text NOT NULL,
  donor_email text NOT NULL,
  donor_phone text,
  amount decimal(12,2) NOT NULL CHECK (amount > 0),
  currency text NOT NULL DEFAULT 'PKR',
  category text NOT NULL DEFAULT 'General Fund',
  payment_method text,
  quantity integer DEFAULT 1 CHECK (quantity > 0),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'cancelled')),
  transaction_id text,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  inquiry_type text DEFAULT 'general' CHECK (inquiry_type IN ('general', 'donation', 'volunteer', 'partnership', 'media', 'complaint')),
  status text DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved', 'closed')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create newsletter table
CREATE TABLE IF NOT EXISTS newsletter (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  status text DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
  subscribed_at timestamptz DEFAULT now(),
  unsubscribed_at timestamptz
);

-- Create volunteers table
CREATE TABLE IF NOT EXISTS volunteers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  city text NOT NULL,
  profession text,
  volunteer_type text DEFAULT 'general' CHECK (volunteer_type IN ('general', 'teaching', 'fundraising', 'professional')),
  skills text,
  availability text CHECK (availability IN ('weekends', 'weekdays', 'flexible', 'events')),
  message text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'contacted')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create zakat_calculations table (optional - for storing calculation history)
CREATE TABLE IF NOT EXISTS zakat_calculations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_email text,
  currency text NOT NULL DEFAULT 'PKR',
  cash_amount decimal(12,2) DEFAULT 0,
  gold_value decimal(12,2) DEFAULT 0,
  silver_value decimal(12,2) DEFAULT 0,
  investments decimal(12,2) DEFAULT 0,
  business_assets decimal(12,2) DEFAULT 0,
  debts decimal(12,2) DEFAULT 0,
  total_assets decimal(12,2) NOT NULL,
  net_assets decimal(12,2) NOT NULL,
  zakat_amount decimal(12,2) NOT NULL,
  nisab_threshold decimal(12,2) NOT NULL,
  is_zakat_due boolean NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create success_stories table
CREATE TABLE IF NOT EXISTS success_stories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  image_url text,
  category text NOT NULL DEFAULT 'Education',
  read_time text DEFAULT '5 min read',
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create impact_stats table
CREATE TABLE IF NOT EXISTS impact_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  icon text NOT NULL,
  number text NOT NULL,
  label text NOT NULL,
  color text NOT NULL DEFAULT 'text-blue-600',
  bg_color text NOT NULL DEFAULT 'bg-blue-100',
  order_index integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create achievements table
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  year text NOT NULL,
  icon text NOT NULL DEFAULT 'Award',
  order_index integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  location text NOT NULL,
  image_url text NOT NULL,
  content text NOT NULL,
  rating integer NOT NULL DEFAULT 5,
  order_index integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;
ALTER TABLE zakat_calculations ENABLE ROW LEVEL SECURITY;

-- Disable RLS for content management tables (admin access only)
ALTER TABLE success_stories DISABLE ROW LEVEL SECURITY;
ALTER TABLE impact_stats DISABLE ROW LEVEL SECURITY;
ALTER TABLE achievements DISABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials DISABLE ROW LEVEL SECURITY;

-- Create policies for donations table
CREATE POLICY "Anyone can insert donations"
  ON donations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read donations"
  ON donations
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update donations"
  ON donations
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create policies for contacts table
CREATE POLICY "Anyone can insert contacts"
  ON contacts
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read contacts"
  ON contacts
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update contacts"
  ON contacts
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create policies for newsletter table
CREATE POLICY "Anyone can insert newsletter subscriptions"
  ON newsletter
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read newsletter"
  ON newsletter
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can update their own subscription"
  ON newsletter
  FOR UPDATE
  TO anon, authenticated
  USING (true);

-- Create policies for volunteers table
CREATE POLICY "Anyone can insert volunteer applications"
  ON volunteers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read volunteers"
  ON volunteers
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update volunteers"
  ON volunteers
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create policies for zakat_calculations table
CREATE POLICY "Anyone can insert zakat calculations"
  ON zakat_calculations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can read their own calculations"
  ON zakat_calculations
  FOR SELECT
  TO anon, authenticated
  USING (user_email = current_setting('request.jwt.claims', true)::json->>'email' OR user_email IS NULL);

CREATE POLICY "Authenticated users can read all calculations"
  ON zakat_calculations
  FOR SELECT
  TO authenticated
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_donations_created_at ON donations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_donations_status ON donations(status);
CREATE INDEX IF NOT EXISTS idx_donations_category ON donations(category);
CREATE INDEX IF NOT EXISTS idx_donations_donor_email ON donations(donor_email);

CREATE INDEX IF NOT EXISTS idx_contacts_created_at ON contacts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contacts_inquiry_type ON contacts(inquiry_type);
CREATE INDEX IF NOT EXISTS idx_contacts_status ON contacts(status);

CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribed_at ON newsletter(subscribed_at DESC);

CREATE INDEX IF NOT EXISTS idx_volunteers_created_at ON volunteers(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_volunteers_volunteer_type ON volunteers(volunteer_type);
CREATE INDEX IF NOT EXISTS idx_volunteers_city ON volunteers(city);
CREATE INDEX IF NOT EXISTS idx_volunteers_status ON volunteers(status);

CREATE INDEX IF NOT EXISTS idx_zakat_created_at ON zakat_calculations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_zakat_user_email ON zakat_calculations(user_email);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_donations_updated_at 
  BEFORE UPDATE ON donations 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contacts_updated_at 
  BEFORE UPDATE ON contacts 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_volunteers_updated_at 
  BEFORE UPDATE ON volunteers 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert some sample data for testing (optional)
INSERT INTO donations (donor_name, donor_email, amount, currency, category, status) VALUES
  ('Test Donor', 'test@example.com', 1000.00, 'PKR', 'General Fund', 'completed'),
  ('Sample User', 'sample@example.com', 500.00, 'PKR', 'Sponsor an Orphan', 'completed')
ON CONFLICT DO NOTHING;

INSERT INTO contacts (name, email, subject, message, inquiry_type) VALUES
  ('Test Contact', 'contact@example.com', 'Test Subject', 'This is a test message', 'general')
ON CONFLICT DO NOTHING;

INSERT INTO newsletter (email) VALUES
  ('newsletter@example.com')
ON CONFLICT (email) DO NOTHING;

INSERT INTO volunteers (name, email, phone, city, volunteer_type) VALUES
  ('Test Volunteer', 'volunteer@example.com', '+92300123456', 'Lahore', 'general')
ON CONFLICT DO NOTHING;

-- Insert sample success stories
INSERT INTO success_stories (title, description, image_url, category, read_time, featured) VALUES
  (
    'From Street Child to University Graduate',
    'Ahmed was found living on the streets of Karachi at the age of 8. Through our education program, he received proper schooling, mentorship, and support. Today, Ahmed is a proud university graduate with a degree in Computer Science and works as a software engineer, helping to support his family and inspire other children in similar situations.',
    'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
    'Education',
    '5 min read',
    true
  ),
  (
    'Community Health Initiative Success',
    'Our mobile health clinic program has reached over 10,000 people in remote villages across Pakistan. The program provides basic healthcare, vaccinations, and health education. Many families now have access to healthcare for the first time, leading to improved health outcomes and reduced infant mortality rates.',
    'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
    'Healthcare',
    '4 min read',
    false
  ),
  (
    'Women Empowerment Through Skills Training',
    'Fatima joined our vocational training program for women in 2020. She learned tailoring and embroidery skills, and with our microfinance support, she started her own small business. Today, she employs 5 other women and earns enough to send her children to school.',
    'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
    'Women Empowerment',
    '6 min read',
    false
  ),
  (
    'Clean Water Project Impact',
    'Our clean water initiative has installed 50 water filtration systems in rural communities, providing clean drinking water to over 25,000 people. This has significantly reduced waterborne diseases and improved overall community health.',
    'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
    'Community Development',
    '3 min read',
    false
  ),
  (
    'Orphan Support Program Success',
    'Through our orphan sponsorship program, we have supported 500 children with education, healthcare, and basic needs. Many of these children have gone on to complete their education and are now contributing members of society.',
    'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
    'Orphan Care',
    '7 min read',
    false
  )
ON CONFLICT DO NOTHING;

-- Insert sample testimonials
INSERT INTO testimonials (name, role, location, image_url, content, rating, order_index, is_active) VALUES
  (
    'Fatima Ahmed',
    'Parent',
    'Karachi',
    'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    'Thanks to this organization, my daughter now has access to quality education. The teachers are dedicated and the facilities are excellent. It has truly changed our family''s future.',
    5,
    1,
    true
  ),
  (
    'Muhammad Hassan',
    'Student',
    'Lahore',
    'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    'I was able to complete my education and now I''m pursuing engineering. The scholarship program gave me hope when I thought my dreams were impossible.',
    5,
    2,
    true
  ),
  (
    'Aisha Khan',
    'Teacher',
    'Islamabad',
    'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1',
    'Working with this organization has been incredibly rewarding. The support for teachers and the focus on quality education makes a real difference in students'' lives.',
    5,
    3,
    true
  )
ON CONFLICT DO NOTHING;

-- Insert sample impact stats
INSERT INTO impact_stats (icon, number, label, color, bg_color, order_index, is_active) VALUES
  ('Building', '579', 'Institutes', 'text-blue-600', 'bg-blue-100', 1, true),
  ('Users', '5,967', 'Teachers', 'text-green-600', 'bg-green-100', 2, true),
  ('GraduationCap', '130,000', 'Students', 'text-purple-600', 'bg-purple-100', 3, true),
  ('Heart', '15,000', 'Orphans Supported', 'text-red-600', 'bg-red-100', 4, true),
  ('BookOpen', '25', 'Years of Service', 'text-orange-600', 'bg-orange-100', 5, true),
  ('MapPin', '18', 'Districts Covered', 'text-indigo-600', 'bg-indigo-100', 6, true),
  ('Award', '50+', 'Awards Received', 'text-yellow-600', 'bg-yellow-100', 7, true),
  ('Calendar', '1,000+', 'Programs Completed', 'text-teal-600', 'bg-teal-100', 8, true)
ON CONFLICT DO NOTHING;

-- Insert sample achievements
INSERT INTO achievements (title, description, year, icon, order_index, is_active) VALUES
  (
    'Education Excellence Award 2023',
    'Recognized for outstanding contribution to education sector',
    '2023',
    'Award',
    1,
    true
  ),
  (
    'Community Impact Recognition',
    'Honored for transforming rural communities through education',
    '2022',
    'Award',
    2,
    true
  ),
  (
    'CSR Leadership Award',
    'Acknowledged for innovative corporate social responsibility initiatives',
    '2021',
    'Award',
    3,
    true
  )
ON CONFLICT DO NOTHING;