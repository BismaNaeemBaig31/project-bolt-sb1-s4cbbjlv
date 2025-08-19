import React from 'react';
import { useState, useEffect } from 'react';
import { ExternalLink, Award, Users, Shield, CheckCircle, Globe, Building2, GraduationCap } from 'lucide-react';
import { partnersCertificationsService, PartnerCertification } from '../services/partnersCertificationsService';
import { useToast } from '../hooks/useToast';

const PartnersAndCertifications = () => {
  const [partners, setPartners] = useState<PartnerCertification[]>([]);
  const [certifications, setCertifications] = useState<PartnerCertification[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAllPartners, setShowAllPartners] = useState(false);
  const [showAllCertifications, setShowAllCertifications] = useState(false);
  const { showError } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [partnersData, certificationsData] = await Promise.all([
          partnersCertificationsService.getByType('partner'),
          partnersCertificationsService.getByType('certification')
        ]);
        setPartners(partnersData);
        setCertifications(certificationsData);
      } catch (error: any) {
        showError('Failed to load partners and certifications');
        console.error('Error fetching partners/certifications:', error);
        
        // Fallback to sample data if database is not available
        const samplePartners: PartnerCertification[] = [
          {
            id: '1',
            name: 'UNICEF',
            type: 'partner',
            description: 'United Nations Children\'s Fund - Global partner for child welfare',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: 'https://unicef.org',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            name: 'Education First',
            type: 'partner',
            description: 'Global education initiative partner',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: 'https://educationfirst.org',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '3',
            name: 'World Bank',
            type: 'partner',
            description: 'International financial institution partner',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: 'https://worldbank.org',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '4',
            name: 'Pakistani Government',
            type: 'partner',
            description: 'Official government partnership for education',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: 'https://gov.pk',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '5',
            name: 'Local NGOs',
            type: 'partner',
            description: 'Network of local non-governmental organizations',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: '#',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '6',
            name: 'Corporate Sponsors',
            type: 'partner',
            description: 'Business partners supporting education initiatives',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: '#',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '7',
            name: 'International Universities',
            type: 'partner',
            description: 'Academic partnerships for research and development',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: '#',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
        
        const sampleCertifications: PartnerCertification[] = [
          {
            id: '1',
            name: 'ISO 9001:2015',
            type: 'certification',
            description: 'Quality Management System certification',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: 'https://iso.org',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            name: 'ISO 14001:2015',
            type: 'certification',
            description: 'Environmental Management System certification',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: 'https://iso.org',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '3',
            name: 'ISO 45001:2018',
            type: 'certification',
            description: 'Occupational Health and Safety Management',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: 'https://iso.org',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '4',
            name: 'Pakistan Standards',
            type: 'certification',
            description: 'National quality standards compliance',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: 'https://psqca.com.pk',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '5',
            name: 'Education Quality Assurance',
            type: 'certification',
            description: 'Ministry of Education quality standards',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: 'https://moe.gov.pk',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '6',
            name: 'Financial Transparency',
            type: 'certification',
            description: 'Financial accountability and transparency standards',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: '#',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '7',
            name: 'Data Protection',
            type: 'certification',
            description: 'Personal data protection and privacy compliance',
            logo_url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1',
            website_url: '#',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
        
        setPartners(samplePartners);
        setCertifications(sampleCertifications);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleExternalLink = (url: string, name: string) => {
    if (url.startsWith('http')) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      alert(`Visit ${name} at: ${url}\n\nThis would typically open their official website.`);
    }
  };

  if (loading) {
    return (
      <section id="partners" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-xl text-gray-600">Loading partners and certifications...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="partners" className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Partners & Certifications</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We work with trusted partners and maintain the highest standards through recognized certifications 
            to ensure quality, transparency, and accountability in all our operations.
          </p>
          {(partners.length > 3 || certifications.length > 3) && (
            <div className="flex justify-center space-x-8 text-sm text-gray-500 mt-2">
              {partners.length > 3 && (
                <span>Partners: Showing {showAllPartners ? partners.length : 3} of {partners.length}</span>
              )}
              {certifications.length > 3 && (
                <span>Certifications: Showing {showAllCertifications ? certifications.length : 3} of {certifications.length}</span>
              )}
            </div>
          )}
        </div>

        {/* Partners Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800">Our Partners</h3>
            </div>
            {partners.length > 3 && (
              <button 
                onClick={() => setShowAllPartners(!showAllPartners)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2"
              >
                <span>{showAllPartners ? 'Show Less' : 'View All'}</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-200 ${showAllPartners ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.slice(0, showAllPartners ? partners.length : 3).map((partner) => (
              <div key={partner.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative">
                  <img
                    src={partner.logo_url || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1'}
                    alt={partner.name}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Partner
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                    {partner.name}
                  </h4>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {partner.description || 'Partner organization working with us to achieve our mission.'}
                  </p>
                  
                  <button
                    onClick={() => handleExternalLink(partner.website_url || '#', partner.name)}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Visit Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {partners.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No partners to display at the moment</p>
            </div>
          )}
        </div>

        {/* Certifications Section */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800">Our Certifications</h3>
            </div>
            {certifications.length > 3 && (
              <button 
                onClick={() => setShowAllCertifications(!showAllCertifications)}
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2"
              >
                <span>{showAllCertifications ? 'Show Less' : 'View All'}</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-200 ${showAllCertifications ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.slice(0, showAllCertifications ? certifications.length : 3).map((cert) => (
              <div key={cert.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="relative">
                  <img
                    src={cert.logo_url || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&dpr=1'}
                    alt={cert.name}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Certification
                    </span>
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                      <Shield className="w-5 h-5 text-green-600" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-600 transition-colors duration-200">
                    {cert.name}
                  </h4>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {cert.description || 'Official certification demonstrating our compliance and quality standards.'}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Issued by:</span>
                      <span className="font-medium text-gray-700">{cert.issuer || 'Certifying Authority'}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Valid until:</span>
                      <span className={`font-medium ${!cert.valid_until || cert.valid_until === 'Permanent' ? 'text-green-600' : 'text-gray-700'}`}>
                        {cert.valid_until ? new Date(cert.valid_until).toLocaleDateString() : 'Permanent'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Verified & Active</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {certifications.length === 0 && (
            <div className="text-center py-12">
              <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No certifications to display at the moment</p>
            </div>
          )}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Trusted & Verified</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Our partnerships and certifications demonstrate our commitment to excellence, 
            transparency, and accountability in serving communities across Pakistan.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold">{partners.length}+</div>
              <div className="text-sm text-blue-100">Active Partners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{certifications.length}+</div>
              <div className="text-sm text-blue-100">Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">25+</div>
              <div className="text-sm text-blue-100">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-sm text-blue-100">Transparency</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersAndCertifications;