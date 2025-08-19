import React, { useState } from 'react';
import { Menu, X, Phone, Mail, User, Calculator } from 'lucide-react';
import ZakatCalculator from './ZakatCalculator';
import { useAuth } from './auth/AuthContext';
import logo from '../assets/download-removebg-preview.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showZakatCalculator, setShowZakatCalculator] = useState(false);
  const { user, logout } = useAuth();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleDonateClick = () => {
    scrollToSection('hero');
  };

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-blue-800 text-white text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+92 (0) 42 111 747 747</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>info@risesfoundation.org</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowZakatCalculator(true)}
              className="flex items-center space-x-1 bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm font-medium"
            >
              <Calculator className="w-4 h-4" />
              <span>Zakat Calculator</span>
            </button>
            {user && user.role === 'admin' && (
              <div className="flex items-center space-x-2">
                <a 
                  href="/admin"
                  className="flex items-center space-x-1 bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded text-sm font-medium"
                >
                  <User className="w-4 h-4" />
                  <span>Admin CRM</span>
                </a>
                <button 
                  onClick={logout}
                  className="text-white hover:text-gray-200 text-sm"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <img src={logo} alt="Rises Foundation" className="h-16 w-auto mr-3" />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-blue-600">RISES</span>
                  <span className="text-sm text-gray-600 -mt-1">Foundation</span>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('hero')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">About</button>
              <button onClick={() => scrollToSection('appeals')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">Appeals</button>
              <button onClick={() => scrollToSection('impact')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">Impact</button>
              <button onClick={() => scrollToSection('media')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">Media</button>
              <button onClick={() => scrollToSection('partners')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">Partners & Certifications</button>
              <button onClick={() => scrollToSection('join')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">Volunteer</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200">Contact</button>
            </nav>

            {/* Donate Now Button */}
            <div className="hidden md:block">
              <button 
                onClick={handleDonateClick}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-200"
              >
                Donate Now
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button onClick={() => scrollToSection('hero')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600">About</button>
              <button onClick={() => scrollToSection('appeals')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600">Appeals</button>
              <button onClick={() => scrollToSection('impact')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600">Impact</button>
              <button onClick={() => scrollToSection('media')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600">Media</button>
              <button onClick={() => scrollToSection('partners')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600">Partners & Certifications</button>
              <button onClick={() => scrollToSection('join')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600">Volunteer</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 text-gray-700 hover:text-blue-600">Contact</button>
              <button 
                onClick={handleDonateClick}
                className="w-full text-left px-3 py-2 bg-orange-500 text-white rounded mt-2 hover:bg-orange-600 transition-colors duration-200"
              >
                Donate Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Zakat Calculator Modal */}
      {showZakatCalculator && (
        <ZakatCalculator 
          isOpen={showZakatCalculator} 
          onClose={() => setShowZakatCalculator(false)} 
        />
      )}
    </>
  );
};

export default Header;