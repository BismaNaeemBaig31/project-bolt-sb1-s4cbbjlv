import React, { useState } from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube, Send, Heart } from 'lucide-react';
import { newsletterService } from '../services/newsletterService';
import { useToast } from '../hooks/useToast';
import LoadingSpinner from './ui/LoadingSpinner';
import logo from '../assets/download-removebg-preview.png';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showSuccess, showError } = useToast();

  const quickLinks = [
    'About Us',
    'Our Mission',
    'Partners & Certifications',
    'Orphan Support',
    'School Building Construction',
    'Teacher Training',
    'Alumni and Volunteer Engagement'
  ];

  const programmes = [
    'Build a Classroom',
    'Sponsor an Orphan',
    'Partners & Certifications',
    'Zakat Calculator',
    'Emergency Relief',
    'Teacher Development',
    'Community Outreach'
  ];

  const legalLinks = [
    'Privacy Policy',
    'Terms of Service',
    'Financial Reports',
    'Transparency',
    'Contact Rises Foundation'
  ];

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      showError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    try {
      await newsletterService.subscribe(email.trim());
      showSuccess('Thank you for subscribing to our newsletter!');
      setEmail('');
    } catch (error: any) {
      if (error.message === 'Email already subscribed') {
        showError('This email is already subscribed to our newsletter');
      } else {
        showError('Failed to subscribe. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Organization Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <img 
                src={logo} 
                alt="Rises Foundation" 
                className="h-14 w-auto brightness-0 invert" 
                style={{ filter: 'brightness(0) invert(1)' }}
              />
              <div>
                <span className="text-2xl font-bold text-white">RISES</span>
                <span className="text-xl text-gray-300 ml-1">Foundation</span>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Rises Foundation is dedicated to providing quality education to needy children across Pakistan, 
              making a lasting impact on their lives and communities. Together, we rise to build a brighter future.
            </p>
            
            {/* Newsletter Signup */}
            <div>
              <h4 className="text-lg font-bold text-white mb-3">Stay Connected</h4>
              <form onSubmit={handleNewsletterSubmit} className="flex space-x-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isSubmitting ? <LoadingSpinner size="sm" color="text-white" /> : <Send className="w-5 h-5" />}
                </button>
              </form>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-lg font-bold text-white mb-3">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="bg-gray-800 hover:bg-blue-600 p-3 rounded-lg transition-colors duration-200">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-blue-600 p-3 rounded-lg transition-colors duration-200">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-blue-600 p-3 rounded-lg transition-colors duration-200">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-blue-600 p-3 rounded-lg transition-colors duration-200">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-200 text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Programmes</h3>
            <ul className="space-y-2">
              {programmes.map((programme, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-200 text-sm">
                    {programme}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-blue-400 mt-1" />
                <div>
                  <p className="text-gray-300 text-sm">+92 (0) 42 111 747 747</p>
                  <p className="text-gray-300 text-sm">+92 334 747 5 525</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-blue-400 mt-1" />
                <div>
                  <p className="text-gray-300 text-sm">info@risesfoundation.org</p>
                  <p className="text-gray-300 text-sm">support@risesfoundation.org</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-1" />
                <div>
                  <p className="text-gray-300 text-sm">Head Office</p>
                  <p className="text-gray-300 text-sm">123 Main Street, Gulberg III</p>
                  <p className="text-gray-300 text-sm">Lahore, Punjab, Pakistan</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-6">
              <h4 className="text-sm font-bold text-white mb-2">Certifications</h4>
              <div className="flex space-x-2">
                <div className="bg-gray-800 px-2 py-1 rounded text-xs">Tax Exempt</div>
                <div className="bg-gray-800 px-2 py-1 rounded text-xs">Verified NGO</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm flex items-center space-x-2">
              <span>© 2024 Rises Foundation. All rights reserved.</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>Made with love for humanity</span>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end space-x-6">
              {legalLinks.map((link, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 pt-6 border-t border-gray-800 text-center">
            <p className="text-gray-400 text-sm">
              Rises Foundation is a registered non-profit organization dedicated to education and social welfare. 
              Registration No: NGO-2024-PK-001 | Tax Exemption Certificate: U/S 2(36)(c)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;