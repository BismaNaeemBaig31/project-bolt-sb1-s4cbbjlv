import React from 'react';
import { Building, Users, GraduationCap, Heart, BookOpen, Award, MapPin, Calendar } from 'lucide-react';

const ImpactStats = () => {
  const scrollToHero = () => {
    const element = document.getElementById('hero');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToJoinUs = () => {
    const element = document.getElementById('join');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const stats = [
    {
      icon: Building,
      number: '579',
      label: 'Institutes',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: Users,
      number: '5,967',
      label: 'Teachers',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: GraduationCap,
      number: '130,000',
      label: 'Students',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      icon: Heart,
      number: '15,000',
      label: 'Orphans Supported',
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      icon: BookOpen,
      number: '25',
      label: 'Years of Service',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      icon: MapPin,
      number: '18',
      label: 'Districts Covered',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    },
    {
      icon: Award,
      number: '50+',
      label: 'Awards Received',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      icon: Calendar,
      number: '1,000+',
      label: 'Programs Completed',
      color: 'text-teal-600',
      bgColor: 'bg-teal-100'
    }
  ];

  const achievements = [
    {
      title: 'Education Excellence Award 2023',
      description: 'Recognized for outstanding contribution to education sector',
      year: '2023'
    },
    {
      title: 'Community Impact Recognition',
      description: 'Honored for transforming rural communities through education',
      year: '2022'
    },
    {
      title: 'CSR Leadership Award',
      description: 'Acknowledged for innovative corporate social responsibility initiatives',
      year: '2021'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Impact</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Over the years, we've made a significant difference in the lives of thousands of children and families across Pakistan. 
            Here's a glimpse of our journey and achievements.
          </p>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group hover:scale-105 transition-transform duration-200">
              <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${stat.bgColor} group-hover:shadow-lg transition-shadow duration-200 mb-4`}>
                <stat.icon className={`w-10 h-10 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.number}</div>
              <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Recent Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center justify-between mb-3">
                  <Award className="w-6 h-6 text-yellow-500" />
                  <span className="text-sm font-semibold text-blue-600">{achievement.year}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-800 mb-2">{achievement.title}</h4>
                <p className="text-gray-600 text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Join Our Mission</h3>
          <p className="text-xl mb-6 opacity-90 max-w-2xl mx-auto">
            Your contribution can help us reach even more children and communities in need. 
            Together, we can build a brighter future for Pakistan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                const element = document.getElementById('hero');
                if (element) {
                  const donationWidget = element.querySelector('.donation-widget');
                  if (donationWidget) {
                    donationWidget.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  } else {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Make a Donation
            </button>
            <button 
              onClick={() => {
                const element = document.getElementById('join');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              Become a Volunteer
            </button>
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-200"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-blue-600"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray="85, 100"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-600">85%</span>
              </div>
            </div>
            <h4 className="text-lg font-bold text-gray-800 mb-2">Education Goals</h4>
            <p className="text-gray-600 text-sm">Progress towards our 2024 education targets</p>
          </div>

          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-200"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-green-600"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray="72, 100"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-green-600">72%</span>
              </div>
            </div>
            <h4 className="text-lg font-bold text-gray-800 mb-2">Orphan Support</h4>
            <p className="text-gray-600 text-sm">Children receiving comprehensive support</p>
          </div>

          <div className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-200"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-purple-600"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray="90, 100"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-purple-600">90%</span>
              </div>
            </div>
            <h4 className="text-lg font-bold text-gray-800 mb-2">Community Reach</h4>
            <p className="text-gray-600 text-sm">Coverage of target communities nationwide</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;