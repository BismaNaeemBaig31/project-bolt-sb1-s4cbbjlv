# Admin Dashboard Setup Guide

## Option 1: Using Supabase Dashboard (Recommended for Start)

### Accessing Your Data
1. Go to your Supabase project dashboard
2. Navigate to **Table Editor**
3. Select any table to view data:
   - `donations` - All donation transactions
   - `contacts` - Contact form submissions  
   - `newsletter` - Email subscribers
   - `volunteers` - Volunteer applications

### Creating Custom Views
1. Go to **SQL Editor**
2. Create views for common queries:

```sql
-- Create a donations summary view
CREATE VIEW donations_summary AS
SELECT 
  DATE(created_at) as date,
  COUNT(*) as total_donations,
  SUM(amount) as total_amount,
  currency
FROM donations 
WHERE status = 'completed'
GROUP BY DATE(created_at), currency
ORDER BY date DESC;

-- Create a monthly stats view
CREATE VIEW monthly_stats AS
SELECT 
  DATE_TRUNC('month', created_at) as month,
  COUNT(*) as donations_count,
  SUM(amount) as total_amount,
  currency
FROM donations 
WHERE status = 'completed'
GROUP BY DATE_TRUNC('month', created_at), currency
ORDER BY month DESC;
```

### Setting Up Alerts
1. Go to **Database** → **Webhooks**
2. Create webhooks for new submissions
3. Use services like Zapier to send email notifications

## Option 2: Custom Admin Panel (Advanced)

### Create Admin Authentication
```sql
-- Create admin users table
CREATE TABLE admin_users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Create policy for admin access
CREATE POLICY "Admin users can read own data" ON admin_users
  FOR SELECT USING (auth.uid() = id);
```

### Admin Dashboard Component (React)
```tsx
// src/components/admin/AdminDashboard.tsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

interface DashboardStats {
  totalDonations: number;
  totalAmount: number;
  totalContacts: number;
  totalSubscribers: number;
  totalVolunteers: number;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch donations
      const { data: donations } = await supabase
        .from('donations')
        .select('amount')
        .eq('status', 'completed');

      // Fetch contacts
      const { data: contacts } = await supabase
        .from('contacts')
        .select('id');

      // Fetch newsletter
      const { data: newsletter } = await supabase
        .from('newsletter')
        .select('id');

      // Fetch volunteers
      const { data: volunteers } = await supabase
        .from('volunteers')
        .select('id');

      setStats({
        totalDonations: donations?.length || 0,
        totalAmount: donations?.reduce((sum, d) => sum + d.amount, 0) || 0,
        totalContacts: contacts?.length || 0,
        totalSubscribers: newsletter?.length || 0,
        totalVolunteers: volunteers?.length || 0,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Total Donations</h3>
          <p className="text-3xl font-bold text-blue-600">{stats?.totalDonations}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Total Amount</h3>
          <p className="text-3xl font-bold text-green-600">
            PKR {stats?.totalAmount.toLocaleString()}
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Contact Messages</h3>
          <p className="text-3xl font-bold text-purple-600">{stats?.totalContacts}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Newsletter Subscribers</h3>
          <p className="text-3xl font-bold text-orange-600">{stats?.totalSubscribers}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Volunteer Applications</h3>
          <p className="text-3xl font-bold text-red-600">{stats?.totalVolunteers}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
```

## Option 3: Third-Party Admin Tools

### Retool (Recommended)
1. Sign up at [retool.com](https://retool.com)
2. Connect to your Supabase database
3. Build custom admin interfaces
4. Create charts and reports

### Grafana (For Analytics)
1. Set up Grafana dashboard
2. Connect to Supabase PostgreSQL
3. Create visualization dashboards
4. Set up alerts and monitoring

## Email Notifications Setup

### Using Supabase Edge Functions
```typescript
// supabase/functions/notify-admin/index.ts
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

serve(async (req) => {
  const { table, record } = await req.json()
  
  // Send email notification based on table
  switch (table) {
    case 'donations':
      await sendDonationNotification(record)
      break
    case 'contacts':
      await sendContactNotification(record)
      break
    case 'volunteers':
      await sendVolunteerNotification(record)
      break
  }
  
  return new Response('OK')
})
```

### Using Zapier (No Code Solution)
1. Create Zapier account
2. Set up webhook triggers from Supabase
3. Connect to Gmail/Outlook for notifications
4. Create automated workflows

## Data Export & Backup

### Automated Backups
```sql
-- Create backup function
CREATE OR REPLACE FUNCTION backup_data()
RETURNS void AS $$
BEGIN
  -- This would typically be handled by Supabase automatically
  -- But you can create custom backup procedures
  RAISE NOTICE 'Backup completed at %', NOW();
END;
$$ LANGUAGE plpgsql;
```

### Manual Export
1. Go to **Table Editor** in Supabase
2. Select table and click **Export**
3. Choose CSV or JSON format
4. Download for Excel/Google Sheets

## Security & Access Control

### Admin User Management
```sql
-- Create admin roles
CREATE TABLE admin_roles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES admin_users(id),
  role VARCHAR(50) NOT NULL,
  permissions JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sample permissions structure
INSERT INTO admin_roles (user_id, role, permissions) VALUES
(
  'admin-user-id',
  'super_admin',
  '{"donations": ["read", "write", "delete"], "contacts": ["read", "write"], "reports": ["read", "export"]}'
);
```

### API Key Management
1. Create separate API keys for admin functions
2. Use service role key for admin operations
3. Implement proper authentication middleware

## Monitoring & Analytics

### Key Metrics to Track
- Daily/Monthly donation totals
- Conversion rates from website visits
- Popular donation categories
- Geographic distribution of donors
- Volunteer application trends
- Newsletter growth rate

### Setting Up Alerts
1. **Low Donation Alerts**: When daily donations drop below threshold
2. **High Volume Alerts**: When contact forms spike (potential issues)
3. **System Health**: Database performance and uptime
4. **Security Alerts**: Unusual access patterns

## Best Practices

### Data Management
1. **Regular Backups**: Automated daily backups
2. **Data Validation**: Ensure data integrity
3. **Privacy Compliance**: GDPR/privacy law compliance
4. **Access Logs**: Track who accesses what data

### Performance Optimization
1. **Database Indexing**: Proper indexes on frequently queried columns
2. **Query Optimization**: Efficient SQL queries
3. **Caching**: Cache frequently accessed data
4. **Monitoring**: Track query performance

### Security
1. **Role-Based Access**: Different permission levels
2. **Audit Trails**: Log all admin actions
3. **Secure Authentication**: Strong password policies
4. **Regular Updates**: Keep all systems updated

This admin setup will give you complete control over your Rises Foundation website data and operations!