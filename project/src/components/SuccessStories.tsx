import React, { useState } from 'react';
import { ArrowRight, Play, Award, BookOpen, Heart, X } from 'lucide-react';

interface Story {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  readTime: string;
  icon: any;
  featured: boolean;
}

const SuccessStories = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [showModal, setShowModal] = useState(false);
  
  const stories = [
    {
      id: 1,
      title: 'From Orphan to Doctor',
      description: 'Meet Dr. Sarah Ahmed, who went from being an orphan to becoming a successful doctor, thanks to Rises Foundation\'s comprehensive support and mentorship program.',
      image: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      category: 'Success Story',
      readTime: '5 min read',
      icon: Award,
      featured: true
    },
    {
      id: 2,
      title: 'Building Dreams, One Classroom at a Time',
      description: 'How the village of Khanewal transformed their future through education and community support, creating opportunities for over 500 children.',
      image: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      category: 'Community Impact',
      readTime: '4 min read',
      icon: BookOpen,
      featured: false
    },
    {
      id: 3,
      title: 'The Teacher Who Changed Everything',
      description: 'Learn about Ms. Ayesha Khan, whose dedication to education has inspired hundreds of students and transformed teaching methods in rural schools.',
      image: 'https://images.pexels.com/photos/5427673/pexels-photo-5427673.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      category: 'Teacher Spotlight',
      readTime: '3 min read',
      icon: Heart,
      featured: false
    },
    {
      id: 4,
      title: 'Breaking Barriers: Girls Education Success',
      description: 'The inspiring journey of how Rises Foundation increased girls\' enrollment by 300% in rural areas through innovative programs and community engagement.',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      category: 'Program Success',
      readTime: '6 min read',
      icon: Award,
      featured: false
    },
    {
      id: 5,
      title: 'Technology in Rural Classrooms',
      description: 'How digital learning tools and computer labs brought modern education to remote villages, preparing students for the digital age.',
      image: 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      category: 'Innovation',
      readTime: '4 min read',
      icon: BookOpen,
      featured: false
    },
    {
      id: 6,
      title: 'Alumni Giving Back',
      description: 'Former students who are now successful professionals return to support the next generation through mentorship and donations.',
      image: 'https://images.pexels.com/photos/5427922/pexels-photo-5427922.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&dpr=1',
      category: 'Alumni Network',
      readTime: '5 min read',
      icon: Heart,
      featured: false
    }
  ];

  const featuredStory = stories.find(story => story.featured);
  const regularStories = stories.filter(story => !story.featured);

  const handleReadMore = (story: Story) => {
    setSelectedStory(story);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedStory(null);
  };

  return (
    <section id="success-stories" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Success Stories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real stories of transformation and hope from the communities we serve. 
            These stories showcase the lasting impact of education and community support.
          </p>
          {regularStories.length > 3 && (
            <p className="text-sm text-gray-500 mt-2">
              Showing {showAll ? regularStories.length : 3} of {regularStories.length} stories
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Featured Story */}
          {featuredStory && (
            <div className="lg:col-span-1">
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img
                    src={featuredStory.image}
                    alt={featuredStory.title}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="bg-white rounded-full p-4">
                      <Play className="w-8 h-8 text-blue-600" />
                    </div>
                  </div>
                  <div className="absolute top-6 left-6">
                    <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-2">
                      <featuredStory.icon className="w-4 h-4" />
                      <span>{featuredStory.category}</span>
                    </span>
                  </div>
                  <div className="absolute top-6 right-6">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
                    {featuredStory.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {featuredStory.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{featuredStory.readTime}</span>
                    <button 
                      onClick={() => handleReadMore(featuredStory)}
                      className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                    >
                      <span>Read Full Story</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Story Grid */}
          <div className="space-y-6">
            {regularStories.slice(0, showAll ? regularStories.length : 3).map((story) => (
              <div key={story.id} className="group cursor-pointer bg-gray-50 rounded-2xl p-6 hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="flex space-x-4">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                        <story.icon className="w-3 h-3" />
                        <span>{story.category}</span>
                      </span>
                      <span className="text-xs text-gray-500">{story.readTime}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
                      {story.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                      {story.description}
                    </p>
                    <button 
                      onClick={() => handleReadMore(story)}
                      className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Stories Grid - Only show when View All is clicked */}
        {showAll && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                        {regularStories.slice(3).map((story, index) => (
              <div 
                key={story.id} 
                className="group cursor-pointer transition-all duration-500"
                style={{
                  transitionDelay: `${index * 100}ms`
                }}
              >
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white rounded-full p-3">
                    <Play className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                    <story.icon className="w-3 h-3" />
                    <span>{story.category}</span>
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
                  {story.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {story.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{story.readTime}</span>
                  <button 
                    onClick={() => handleReadMore(story)}
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          </div>
        )}

        {regularStories.length > 3 && (
          <div className="text-center">
            <button 
              onClick={() => {
                setShowAll(!showAll);
                // Smooth scroll to show newly revealed stories
                if (!showAll) {
                  setTimeout(() => {
                    const successStoriesSection = document.getElementById('success-stories');
                    if (successStoriesSection) {
                      successStoriesSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                  }, 100);
                }
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-colors duration-200 flex items-center justify-center mx-auto space-x-2"
            >
              <span>{showAll ? 'Show Less' : 'View All Success Stories'}</span>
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

      {/* Modal for Success Story */}
      {showModal && selectedStory && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-full overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-3xl font-bold text-gray-800">{selectedStory.title}</h3>
              <button onClick={closeModal} className="text-gray-600 hover:text-gray-800">
                <X className="w-6 h-6" />
              </button>
            </div>
            <img
              src={selectedStory.image}
              alt={selectedStory.title}
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <p className="text-gray-600 leading-relaxed text-lg mb-6">{selectedStory.description}</p>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>{selectedStory.readTime}</span>
              <span>{selectedStory.category}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SuccessStories;