import React from 'react';
import { useState, useEffect } from 'react';
import { ArrowRight, Users, BookOpen, Heart, TrendingUp, Award, Play } from 'lucide-react';
import { useMultipleContent } from '../hooks/useContent';



const Hero = () => {
  const contentKeys = [
    'hero_title',
    'hero_subtitle', 
    'hero_image',
    'hero_stat_students',
    'hero_stat_schools',
    'hero_stat_years',
    'hero_button_donate',
    'hero_button_learn'
  ];
  
  const { getValue, loading } = useMultipleContent(contentKeys);

  const scrollToDonation = () => {
    const element = document.getElementById('hero');
    if (element) {
      const donationWidget = element.querySelector('.donation-widget');
      if (donationWidget) {
        donationWidget.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const scrollToAppeals = () => {
    const element = document.getElementById('appeals');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 overflow-hidden min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </section>
    );
  }

  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 overflow-hidden min-h-screen">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
                <Award className="w-4 h-4 mr-2" />
                <span>25+ Years of Impact</span>
              </div>
              
              <h1 
                className="text-5xl lg:text-6xl font-bold leading-tight"
                dangerouslySetInnerHTML={{ 
                  __html: getValue('hero_title', 'Empowering Communities Through Education') 
                }}
              />
              
              <p 
                className="text-xl text-blue-100 leading-relaxed max-w-2xl"
                dangerouslySetInnerHTML={{ 
                  __html: getValue('hero_subtitle', 'Join us in transforming lives through quality education, sustainable development, and community empowerment across Pakistan. Together, we can build a brighter future.') 
                }}
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-8">
              <div className="text-center group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 group-hover:bg-white/20 transition-all duration-300">
                  <div className="text-3xl lg:text-4xl font-bold text-yellow-400 mb-1">{getValue('hero_stat_students', '130K+')}</div>
                  <div className="text-blue-200 text-sm lg:text-base">Students Educated</div>
                </div>
              </div>
              <div className="text-center group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 group-hover:bg-white/20 transition-all duration-300">
                  <div className="text-3xl lg:text-4xl font-bold text-yellow-400 mb-1">{getValue('hero_stat_schools', '579')}</div>
                  <div className="text-blue-200 text-sm lg:text-base">Schools Built</div>
                </div>
              </div>
              <div className="text-center group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 group-hover:bg-white/20 transition-all duration-300">
                  <div className="text-3xl lg:text-4xl font-bold text-yellow-400 mb-1">{getValue('hero_stat_years', '25+')}</div>
                  <div className="text-blue-200 text-sm lg:text-base">Years Impact</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={scrollToDonation}
                className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <Heart className="w-6 h-6 group-hover:animate-pulse" />
                <span>{getValue('hero_button_donate', 'Donate Now')}</span>
              </button>
              
              <button 
                onClick={scrollToAppeals}
                className="group border-2 border-white text-white hover:bg-white hover:text-blue-900 font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>{getValue('hero_button_learn', 'Learn More')}</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2 text-blue-200">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Verified NGO</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Tax Exempt</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Transparent</span>
              </div>
            </div>
          </div>

          {/* Right Content - Enhanced Image Section */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img
                src={getValue('hero_image', 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1')}
                alt="Students in classroom"
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              
              {/* Progress indicator overlay */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="relative w-12 h-12">
                    <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-gray-200"
                        stroke="currentColor"
                        strokeWidth="3"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-green-500"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeDasharray="85, 100"
                        strokeLinecap="round"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-bold text-green-600">85%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-800">2024 Goal</div>
                    <div className="text-xs text-gray-600">Achievement</div>
                  </div>
                </div>
              </div>
              
              {/* Floating Impact Card */}
              <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 rounded-lg p-2">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">15,000+</div>
                    <div className="text-sm text-gray-600">Orphans Supported</div>
                  </div>
                </div>
              </div>
              
              {/* Monthly Impact Indicator */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-bold text-gray-800">Growing Impact</span>
                </div>
                <div className="text-xs text-gray-600 mt-1">Monthly Progress</div>
              </div>

              {/* Video Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full p-6 transform hover:scale-110 transition-all duration-300">
                  <Play className="w-12 h-12 text-white ml-1" />
                </button>
              </div>
            </div>

            {/* Floating Achievement Badges */}
            <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 rounded-full p-3 shadow-lg animate-bounce">
              <Award className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <div className="text-sm text-blue-200">Discover Our Impact</div>
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;