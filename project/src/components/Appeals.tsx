import React, { useState, useEffect } from 'react';
import { Heart, Building, School, Users, BookOpen, Home, X } from 'lucide-react';
import { appealsService, AppealData } from '../services/appealsService';
import { useToast } from '../hooks/useToast';

const Appeals = () => {
  const [appeals, setAppeals] = useState<AppealData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [selectedAppeal, setSelectedAppeal] = useState<AppealData | null>(null);
  const [showModal, setShowModal] = useState(false);
  const { showError } = useToast();

  useEffect(() => {
    const fetchAppeals = async () => {
      try {
        const data = await appealsService.getActiveAppeals();
        setAppeals(data);
      } catch (error: any) {
        showError('Failed to load appeals');
        console.error('Error fetching appeals:', error);
        
        // Fallback to sample data if database is not available
        const sampleAppeals: AppealData[] = [
          {
            id: '1',
            title: 'Education Fund',
            description: 'Provide education supplies and uniforms for underprivileged children',
            target_amount: 1000000,
            current_raised: 750000,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            title: 'School Building Project',
            description: 'Help us build a new school for 200 children in rural areas',
            target_amount: 5000000,
            current_raised: 2500000,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '3',
            title: 'Emergency Relief Fund',
            description: 'Provide immediate assistance to families affected by natural disasters',
            target_amount: 2000000,
            current_raised: 1200000,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '4',
            title: 'Teacher Training Program',
            description: 'Train teachers in modern educational methods and technology',
            target_amount: 800000,
            current_raised: 400000,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '5',
            title: 'Library Development',
            description: 'Build and stock libraries in rural schools',
            target_amount: 1500000,
            current_raised: 900000,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '6',
            title: 'Student Scholarship Fund',
            description: 'Provide scholarships for bright students from low-income families',
            target_amount: 3000000,
            current_raised: 1800000,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
        setAppeals(sampleAppeals);
      } finally {
        setLoading(false);
      }
    };

    fetchAppeals();
  }, []);

  const scrollToHero = () => {
    const element = document.getElementById('hero');
    if (element) {
      const donationWidget = element.querySelector('.donation-widget');
      if (donationWidget) {
        donationWidget.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLearnMore = (appeal: AppealData) => {
    setSelectedAppeal(appeal);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedAppeal(null);
  };

  const getIconForCategory = (category?: string) => {
    switch (category?.toLowerCase()) {
      case 'classroom':
      case 'education':
        return Building;
      case 'school':
        return School;
      case 'orphan':
      case 'sponsorship':
        return Users;
      case 'zakat':
        return Heart;
      case 'training':
        return BookOpen;
      case 'emergency':
      case 'relief':
        return Home;
      default:
        return Heart;
    }
  };

  if (loading) {
    return (
      <section id="appeals" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-xl text-gray-600">Loading appeals...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="appeals" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Appeals</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our various appeals to make a meaningful impact in the lives of those who need it most. 
            Every contribution brings hope and transforms lives.
          </p>
          {appeals.length > 3 && (
            <p className="text-sm text-gray-500 mt-2">
              Showing {showAll ? appeals.length : 3} of {appeals.length} appeals
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {appeals.slice(0, showAll ? appeals.length : 3).map((appeal, index) => (
            <div 
              key={appeal.id} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
              style={{
                transitionDelay: showAll ? `${index * 100}ms` : '0ms'
              }}
            >
              <div className="relative">
                <img
                  src={appeal.image_url || 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1'}
                  alt={appeal.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md">
                  {React.createElement(getIconForCategory(appeal.category), { className: "w-6 h-6 text-blue-600" })}
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <div className="text-white text-sm">
                    <div className="flex justify-between mb-1">
                      <span>Raised: PKR {appeal.current_raised.toLocaleString()}</span>
                      <span>Target: PKR {appeal.target_amount.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-white/30 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min((appeal.current_raised / appeal.target_amount) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{appeal.title}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {appeal.description.length > 100 
                    ? `${appeal.description.substring(0, 100)}...` 
                    : appeal.description
                  }
                </p>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={scrollToHero}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
                  >
                    DONATE
                  </button>
                  <button 
                    onClick={() => handleLearnMore(appeal)}
                    className="px-4 py-3 border border-blue-600 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {appeals.length === 0 && (
          <div className="text-center py-12">
            <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No active appeals at the moment</p>
          </div>
        )}

        {appeals.length > 3 && (
          <div className="text-center mt-12">
            <button 
              onClick={() => {
                setShowAll(!showAll);
                // Smooth scroll to show newly revealed cards
                if (!showAll) {
                  setTimeout(() => {
                    const appealsSection = document.getElementById('appeals');
                    if (appealsSection) {
                      appealsSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }, 100);
                }
              }}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 flex items-center justify-center mx-auto space-x-2"
            >
              <span>{showAll ? 'Show Less' : 'View All Appeals'}</span>
              <svg 
                className={`w-5 h-5 transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {showModal && selectedAppeal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full max-h-full overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">{selectedAppeal.title}</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Appeal Image */}
            <div className="relative mb-6">
              <img
                src={selectedAppeal.image_url || 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1'}
                alt={selectedAppeal.title}
                className="w-full h-48 object-cover rounded-lg"
              />
              <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md">
                {React.createElement(getIconForCategory(selectedAppeal.category), { className: "w-6 h-6 text-blue-600" })}
              </div>
            </div>
            
            {/* Full Description */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">About This Appeal</h4>
              <p className="text-gray-600 leading-relaxed text-base">{selectedAppeal.description}</p>
            </div>
            
            {/* Progress Information */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">Progress</h4>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-700 font-medium">Raised: PKR {selectedAppeal.current_raised.toLocaleString()}</span>
                <span className="text-gray-700 font-medium">Target: PKR {selectedAppeal.target_amount.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                <div 
                  className="bg-green-500 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min((selectedAppeal.current_raised / selectedAppeal.target_amount) * 100, 100)}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600">
                {Math.round((selectedAppeal.current_raised / selectedAppeal.target_amount) * 100)}% of target reached
              </p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button 
                onClick={scrollToHero}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
              >
                DONATE NOW
              </button>
              <button 
                onClick={closeModal}
                className="px-6 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Appeals;