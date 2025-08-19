# Rises Foundation Website

A complete frontend and backend website for Rises Foundation, a non-profit organization focused on education and community development.

## Features

### Frontend
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Hero Section**: Dynamic slider with donation widget
- **Appeals Section**: Interactive donation cards
- **Zakat Calculator**: Functional Islamic finance calculator
- **Contact Forms**: Validated forms with real-time feedback
- **Newsletter Subscription**: Email collection system
- **Volunteer Registration**: Complete application system

### Backend Integration
- **Supabase**: Real-time database and authentication
- **Form Handling**: All forms are fully functional
- **Data Validation**: Client and server-side validation
- **Email Notifications**: Toast notifications for user feedback
- **Payment Integration**: Ready for Stripe, JazzCash, EasyPaisa

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **Forms**: React Hook Form with Yup validation
- **UI Components**: Custom components with Lucide React icons
- **Notifications**: React Hot Toast
- **Build Tool**: Vite

## Setup Instructions

### 1. Environment Configuration

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 2. Supabase Database Setup

Create the following tables in your Supabase project:

#### Donations Table
```sql
CREATE TABLE donations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) NOT NULL DEFAULT 'PKR',
  donor_name VARCHAR(255) NOT NULL,
  donor_email VARCHAR(255) NOT NULL,
  donor_phone VARCHAR(20),
  category VARCHAR(100) NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Contacts Table
```sql
CREATE TABLE contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  inquiry_type VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Newsletter Table
```sql
CREATE TABLE newsletter (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Volunteers Table
```sql
CREATE TABLE volunteers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  city VARCHAR(100) NOT NULL,
  profession VARCHAR(100),
  volunteer_type VARCHAR(50) NOT NULL,
  skills TEXT,
  availability VARCHAR(50),
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Installation

```bash
npm install
```

### 4. Development

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

## Database Schema

The application uses the following main entities:

- **Donations**: Stores all donation transactions
- **Contacts**: Contact form submissions
- **Newsletter**: Email subscriptions
- **Volunteers**: Volunteer applications

## Payment Integration

The donation system is ready for integration with:

- **Stripe**: Credit/Debit cards
- **JazzCash**: Mobile payments (Pakistan)
- **EasyPaisa**: Mobile payments (Pakistan)
- **Bank Transfer**: Direct bank transfers

## Admin Features

All form submissions are stored in Supabase and can be accessed through:

1. **Supabase Dashboard**: Direct database access
2. **Custom Admin Panel**: Can be built using Supabase's real-time features
3. **API Integration**: RESTful API for external integrations

## Key Components

### DonationWidget
- Complete donation form with validation
- Multiple payment methods
- Currency support (PKR/USD)
- Quantity selector for recurring donations

### ZakatCalculator
- Islamic finance calculator
- Real-time calculations
- Nisab threshold validation
- Multiple asset types support

### Contact Forms
- Contact us form
- Volunteer application form
- Newsletter subscription
- All with proper validation and error handling

## Customization

The website is fully customizable:

1. **Branding**: Logo and colors can be easily changed
2. **Content**: All text content is in components
3. **Styling**: Tailwind CSS for easy customization
4. **Features**: Modular component structure

## Security Features

- **Input Validation**: Client and server-side validation
- **SQL Injection Protection**: Supabase handles this automatically
- **XSS Protection**: React's built-in protection
- **Environment Variables**: Sensitive data in environment variables

## Deployment

The application can be deployed to:

- **Netlify**: Static site deployment
- **Vercel**: Full-stack deployment
- **Supabase**: Database and backend services

## Support

For support and customization requests, please contact the development team.

## License

This project is licensed under the MIT License.