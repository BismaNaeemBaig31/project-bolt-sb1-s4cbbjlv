import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, ArrowRight, Clock, Tag, X } from 'lucide-react';
import { newsEventsService, NewsEvent } from '../services/newsEventsService';
import { useToast } from '../hooks/useToast';

const NewsEvents = () => {
  const [newsItems, setNewsItems] = useState<NewsEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAllNews, setShowAllNews] = useState(false);
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [selectedItem, setSelectedItem] = useState<NewsEvent | null>(null);
  const [showModal, setShowModal] = useState(false);
  const { showError } = useToast();

  useEffect(() => {
    const fetchNewsEvents = async () => {
      try {
        const data = await newsEventsService.getActive();
        setNewsItems(data);
      } catch (error: any) {
        showError('Failed to load news and events');
        console.error('Error fetching news/events:', error);
        
        // Fallback to sample data if database is not available
        const sampleNewsEvents: NewsEvent[] = [
          {
            id: '1',
            title: 'New Education Center Opens in Karachi',
            content: 'We are excited to announce the opening of our new education center in Karachi, providing quality education to over 200 children.',
            excerpt: 'New education center opens in Karachi, serving 200+ children',
            type: 'news',
            category: 'Education',
            image_url: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
            date: new Date().toISOString(),
            location: 'Karachi, Pakistan',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            title: 'Volunteer Program Success',
            content: 'Our volunteer program has successfully recruited 50 new volunteers who will support our educational initiatives.',
            excerpt: '50 new volunteers join our educational programs',
            type: 'news',
            category: 'Volunteers',
            image_url: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
            date: new Date().toISOString(),
            location: 'Pakistan',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '3',
            title: 'Donation Milestone Reached',
            content: 'We have reached our donation milestone of PKR 1 million, thanks to the generous support of our community.',
            excerpt: 'PKR 1 million donation milestone achieved',
            type: 'news',
            category: 'Donations',
            image_url: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
            date: new Date().toISOString(),
            location: 'Pakistan',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '4',
            title: 'Annual Education Conference',
            content: 'Join us for our annual education conference where we will discuss the future of education in Pakistan.',
            excerpt: 'Annual education conference announced',
            type: 'event',
            category: 'Conference',
            image_url: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
            date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
            location: 'Islamabad, Pakistan',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '5',
            title: 'Teacher Training Workshop',
            content: 'Free teacher training workshop for educators in rural areas to improve teaching methods.',
            excerpt: 'Free teacher training workshop announced',
            type: 'event',
            category: 'Workshop',
            image_url: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
            date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days from now
            location: 'Lahore, Pakistan',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '6',
            title: 'Community Health Initiative',
            content: 'New community health program launched to provide basic healthcare services to underserved areas.',
            excerpt: 'Community health program launched',
            type: 'news',
            category: 'Health',
            image_url: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
            date: new Date().toISOString(),
            location: 'Pakistan',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
        
        setNewsItems(sampleNewsEvents);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsEvents();
  }, []);

  const news = newsItems.filter(item => item.type === 'news');
  const events = newsItems.filter(item => item.type === 'event');

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const isUpcoming = (dateString: string) => {
    return new Date(dateString) > new Date();
  };

  const handleLearnMore = (item: NewsEvent) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  if (loading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-xl text-gray-600">Loading news and events...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">News & Events</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with our latest achievements, upcoming events, and community impact stories.
          </p>
          {(news.length > 1 || events.length > 1) && (
            <div className="flex justify-center space-x-8 text-sm text-gray-500 mt-2">
              {news.length > 1 && (
                <span>News: Showing {showAllNews ? news.length : 1} of {news.length}</span>
              )}
              {events.length > 1 && (
                <span>Events: Showing {showAllEvents ? events.length : 1} of {events.length}</span>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* News Section */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <span>Latest News</span>
              </h3>
              {news.length > 1 && (
                <button 
                  onClick={() => setShowAllNews(!showAllNews)}
                  className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1"
                >
                  <span>{showAllNews ? 'Show Less' : 'View All'}</span>
                  <ArrowRight className={`w-4 h-4 transition-transform duration-200 ${showAllNews ? 'rotate-180' : ''}`} />
                </button>
              )}
            </div>

            <div className="space-y-6">
              {news.slice(0, showAllNews ? news.length : 1).map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group cursor-pointer">
                  <div className="flex">
                    <img
                      src={item.image_url || 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1'}
                      alt={item.title}
                      className="w-32 h-32 object-cover flex-shrink-0"
                    />
                    <div className="p-6 flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                          <Tag className="w-3 h-3" />
                          <span>{item.category || 'General'}</span>
                        </span>
                        <span className="text-sm text-gray-500 flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{item.read_time || '3 min read'}</span>
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                        {item.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed mb-3">
                        {item.excerpt || item.content.substring(0, 150) + '...'}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">{formatDate(item.date)}</span>
                        <button 
                          onClick={() => handleLearnMore(item)}
                          className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Events Section */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-gray-800 flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span>Upcoming Events</span>
              </h3>
              {events.length > 1 && (
                <button 
                  onClick={() => setShowAllEvents(!showAllEvents)}
                  className="text-green-600 hover:text-green-700 font-medium flex items-center space-x-1"
                >
                  <span>{showAllEvents ? 'Show Less' : 'View All'}</span>
                  <ArrowRight className={`w-4 h-4 transition-transform duration-200 ${showAllEvents ? 'rotate-180' : ''}`} />
                </button>
              )}
            </div>

            <div className="space-y-6">
              {events.slice(0, showAllEvents ? events.length : 1).map((item) => (
                <div key={item.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group cursor-pointer">
                  <img
                    src={item.image_url || 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1'}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                        <Tag className="w-3 h-3" />
                        <span>{item.category || 'General'}</span>
                      </span>
                      {item.type === 'event' && isUpcoming(item.date) && (
                        <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                          Upcoming
                        </span>
                      )}
                    </div>
                    
                    <h4 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-green-600 transition-colors duration-200">
                      {item.title}
                    </h4>
                    
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {item.excerpt || item.content.substring(0, 200) + '...'}
                    </p>
                    
                    {item.type === 'event' && (
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(item.date)}</span>
                        </div>
                        {item.location && (
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{item.location}</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <button 
                      onClick={() => handleLearnMore(item)}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {newsItems.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No news or events to display at the moment</p>
          </div>
        )}

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Stay Connected</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest updates on our programs, events, and impact stories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:outline-none"
            />
            <button 
              onClick={() => {
                // Scroll to footer newsletter signup
                const footer = document.querySelector('footer');
                if (footer) {
                  const newsletterForm = footer.querySelector('form');
                  if (newsletterForm) {
                    newsletterForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // Focus on email input
                    const emailInput = newsletterForm.querySelector('input[type="email"]') as HTMLInputElement;
                    if (emailInput) {
                      setTimeout(() => emailInput.focus(), 500);
                    }
                  }
                }
              }}
              className="bg-white text-blue-600 hover:bg-gray-100 font-medium py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Modal for Learn More */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-bold text-gray-800">{selectedItem.title}</h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">{selectedItem.content}</p>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>{formatDate(selectedItem.date)}</span>
              {selectedItem.location && (
                <span>{selectedItem.location}</span>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button 
                onClick={closeModal}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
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

export default NewsEvents;