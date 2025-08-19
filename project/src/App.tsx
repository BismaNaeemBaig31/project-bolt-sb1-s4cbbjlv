import React from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import DonationWidget from './components/DonationWidget';
import Appeals from './components/Appeals';
import ImpactStats from './components/ImpactStats';
import Testimonials from './components/Testimonials';
import SuccessStories from './components/SuccessStories';
import NewsEvents from './components/NewsEvents';
import JoinUs from './components/JoinUs';
import Contact from './components/Contact';
import PartnersAndCertifications from './components/PartnersAndCertifications';
import Footer from './components/Footer';
import AdminCRM from './components/admin/AdminCRM';
import { useAuth } from './components/auth/AuthContext';
import AuthModal from './components/auth/AuthModal';

function App() {
  const { user } = useAuth();
  
  // Check if we're on the admin route
  const isAdminRoute = window.location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    // Show login modal if not authenticated or not admin
    if (!user || user.role !== 'admin') {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Admin Access Required</h2>
              <p className="text-gray-600">Please login with admin credentials to access the CRM</p>
            </div>
            <AuthModal isOpen={true} onClose={() => window.location.href = '/'} initialMode="login" />
          </div>
        </div>
      );
    }
    
    return (
      <div className="min-h-screen">
        <Toaster />
        <AdminCRM />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Toaster />
      <Header />
      <div id="hero">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="lg:col-span-2">
            <Hero />
          </div>
          <div className="lg:col-span-1">
            <div className="donation-widget sticky top-24">
              <DonationWidget />
            </div>
          </div>
        </div>
      </div>
      <div id="appeals">
        <Appeals />
      </div>
      <div id="impact">
        <ImpactStats />
      </div>
      <Testimonials />
      <SuccessStories />
      <div id="media">
        <NewsEvents />
      </div>
      <div id="partners">
        <PartnersAndCertifications />
      </div>
      <div id="join">
        <JoinUs />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}

export default App;