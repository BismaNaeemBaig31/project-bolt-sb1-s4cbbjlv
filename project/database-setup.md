# Supabase Database Setup for Rises Foundation

## Step 1: Create Supabase Account & Project

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project" 
3. Sign up with GitHub, Google, or email
4. Click "New Project"
5. Choose your organization
6. Fill in project details:
   - **Name**: `rises-foundation`
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your location
   - **Pricing Plan**: Start with Free tier
7. Click "Create new project"
8. Wait 2-3 minutes for setup to complete

## Step 2: Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL**: `https://your-project-ref.supabase.co`
   - **Anon Public Key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## Step 3: Create Database Tables

Go to **SQL Editor** in your Supabase dashboard and run these commands:

### 1. Donations Table
```sql
-- Create donations table
CREATE TABLE donations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) NOT NULL DEFAULT 'PKR',
  donor_name VARCHAR(255) NOT NULL,
  donor_email VARCHAR(255) NOT NULL,
  donor_phone VARCHAR(20),
  category VARCHAR(100) NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better performance
CREATE INDEX idx_donations_created_at ON donations(created_at DESC);
CREATE INDEX idx_donations_status ON donations(status);
CREATE INDEX idx_donations_donor_email ON donations(donor_email);
```

### 2. Contacts Table
```sql
-- Create contacts table
CREATE TABLE contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  inquiry_type VARCHAR(50) NOT NULL CHECK (inquiry_type IN ('general', 'donation', 'volunteer', 'partnership', 'media', 'complaint')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better performance
CREATE INDEX idx_contacts_created_at ON contacts(created_at DESC);
CREATE INDEX idx_contacts_inquiry_type ON contacts(inquiry_type);
```

### 3. Newsletter Table
```sql
-- Create newsletter table
CREATE TABLE newsletter (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better performance
CREATE INDEX idx_newsletter_email ON newsletter(email);
CREATE INDEX idx_newsletter_subscribed_at ON newsletter(subscribed_at DESC);
```

### 4. Volunteers Table
```sql
-- Create volunteers table
CREATE TABLE volunteers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  city VARCHAR(100) NOT NULL,
  profession VARCHAR(100),
  volunteer_type VARCHAR(50) NOT NULL CHECK (volunteer_type IN ('general', 'teaching', 'fundraising', 'professional')),
  skills TEXT,
  availability VARCHAR(50) CHECK (availability IN ('weekends', 'weekdays', 'flexible', 'events')),
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better performance
CREATE INDEX idx_volunteers_created_at ON volunteers(created_at DESC);
CREATE INDEX idx_volunteers_volunteer_type ON volunteers(volunteer_type);
CREATE INDEX idx_volunteers_city ON volunteers(city);
```

## Step 4: Set Up Row Level Security (RLS)

Run these commands to enable security:

```sql
-- Enable RLS on all tables
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter ENABLE ROW LEVEL SECURITY;
ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since this is a public website)
-- Donations: Allow insert only
CREATE POLICY "Allow public donations insert" ON donations
  FOR INSERT TO anon
  WITH CHECK (true);

-- Contacts: Allow insert only
CREATE POLICY "Allow public contacts insert" ON contacts
  FOR INSERT TO anon
  WITH CHECK (true);

-- Newsletter: Allow insert only
CREATE POLICY "Allow public newsletter insert" ON newsletter
  FOR INSERT TO anon
  WITH CHECK (true);

-- Volunteers: Allow insert only
CREATE POLICY "Allow public volunteers insert" ON volunteers
  FOR INSERT TO anon
  WITH CHECK (true);
```

## Step 5: Create Environment File

Create a `.env` file in your project root:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key-here
```

**Replace with your actual values from Step 2!**

## Step 6: Test Database Connection

After setting up your `.env` file, restart your development server:

```bash
npm run dev
```

Try submitting any form on the website to test the database connection.

## Step 7: View Your Data

To view submitted data:

1. Go to **Table Editor** in Supabase dashboard
2. Select any table (donations, contacts, newsletter, volunteers)
3. View all submissions in real-time

## Step 8: Set Up Email Notifications (Optional)

To get email notifications for new submissions:

1. Go to **Database** → **Webhooks** in Supabase
2. Create webhooks for each table
3. Use services like Zapier or custom endpoints

## Admin Queries

Here are some useful SQL queries for admin tasks:

### View Recent Donations
```sql
SELECT 
  donor_name,
  amount,
  currency,
  category,
  status,
  created_at
FROM donations 
ORDER BY created_at DESC 
LIMIT 50;
```

### View Contact Messages
```sql
SELECT 
  name,
  email,
  subject,
  inquiry_type,
  created_at
FROM contacts 
ORDER BY created_at DESC;
```

### Newsletter Subscribers Count
```sql
SELECT COUNT(*) as total_subscribers 
FROM newsletter;
```

### Volunteer Applications by Type
```sql
SELECT 
  volunteer_type,
  COUNT(*) as applications
FROM volunteers 
GROUP BY volunteer_type
ORDER BY applications DESC;
```

## Troubleshooting

### Common Issues:

1. **"Invalid API key"**: Check your `.env` file has correct credentials
2. **"Row Level Security"**: Make sure RLS policies are created
3. **"Connection failed"**: Verify your Supabase project is active
4. **"Insert failed"**: Check table structure matches the code

### Getting Help:

1. Check Supabase logs in **Logs** → **API**
2. Use browser developer tools to see network errors
3. Verify table structure in **Table Editor**

## Security Best Practices

1. **Never commit `.env` file** to version control
2. **Use environment variables** for all sensitive data
3. **Enable RLS** on all tables
4. **Regular backups** of your database
5. **Monitor usage** in Supabase dashboard

## Next Steps

After database setup:

1. ✅ Test all forms on your website
2. ✅ Verify data is being stored
3. ✅ Set up admin access for viewing submissions
4. ✅ Configure email notifications
5. ✅ Set up payment gateway integration
6. ✅ Deploy to production

Your Rises Foundation website is now fully functional with a complete backend system!