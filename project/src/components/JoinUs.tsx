import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Users, Heart, HandHeart, Briefcase, Mail, Phone, MapPin, Send } from 'lucide-react';
import { volunteerService } from '../services/volunteerService';
import { useToast } from '../hooks/useToast';
import LoadingSpinner from './ui/LoadingSpinner';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone is required'),
  city: yup.string().required('City is required'),
  profession: yup.string(),
  volunteer_type: yup.string().required('Volunteer type is required'),
  skills: yup.string(),
  availability: yup.string(),
  message: yup.string(),
});

interface VolunteerFormData {
  name: string;
  email: string;
  phone: string;
  city: string;
  profession?: string;
  volunteer_type: string;
  skills?: string;
  availability?: string;
  message?: string;
}

const JoinUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showSuccess, showError } = useToast();

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<VolunteerFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      volunteer_type: 'general'
    }
  });

  const watchedVolunteerType = watch('volunteer_type');

  const volunteerTypes = [
    {
      id: 'general',
      title: 'General Volunteer',
      description: 'Help with various activities and events',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      id: 'teaching',
      title: 'Teaching Support',
      description: 'Assist with educational programs and tutoring',
      icon: Heart,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      id: 'fundraising',
      title: 'Fundraising',
      description: 'Help organize fundraising events and campaigns',
      icon: HandHeart,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      id: 'professional',
      title: 'Professional Services',
      description: 'Offer your professional expertise',
      icon: Briefcase,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const onSubmit = async (data: VolunteerFormData) => {
    setIsSubmitting(true);
    try {
      await volunteerService.submitApplication(data);
      showSuccess('Thank you for your interest! We will contact you soon.');
      reset();
    } catch (error) {
      showError('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="join" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Join Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be part of our journey to transform lives through education. Whether you want to volunteer, 
            donate, or partner with us, there are many ways to make a difference.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Volunteer Types */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8">Ways to Get Involved</h3>
            
            <div className="space-y-6 mb-8">
              {volunteerTypes.map((type) => (
                <div 
                  key={type.id}
                  className={`p-6 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                    watchedVolunteerType === type.id 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                  onClick={() => setValue('volunteer_type', type.id)}
                >
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-full ${type.bgColor}`}>
                      <type.icon className={`w-6 h-6 ${type.color}`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-800 mb-2">{type.title}</h4>
                      <p className="text-gray-600">{type.description}</p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      watchedVolunteerType === type.id 
                        ? 'border-blue-600 bg-blue-600' 
                        : 'border-gray-300'
                    }`}>
                      {watchedVolunteerType === type.id && (
                        <div className="w-full h-full rounded-full bg-white scale-50"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h4 className="text-lg font-bold text-gray-800 mb-4">Get in Touch</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">+92 (0) 42 111 747 747</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">volunteer@risesfoundation.org</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">Head Office, Lahore, Pakistan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Application Form */}
          <div id="volunteer-form" className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Volunteer Application</h3>
            
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit(onSubmit)(e);
              }} 
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    {...register('name')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    {...register('phone')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+92 300 1234567"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    {...register('city')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your city"
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profession
                </label>
                <input
                  type="text"
                  {...register('profession')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your profession"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Skills & Expertise
                </label>
                <textarea
                  {...register('skills')}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us about your skills and areas of expertise"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Availability
                </label>
                <select
                  {...register('availability')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select your availability</option>
                  <option value="weekends">Weekends only</option>
                  <option value="weekdays">Weekdays</option>
                  <option value="flexible">Flexible</option>
                  <option value="events">Events only</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  {...register('message')}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us why you want to volunteer with Rises Foundation"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <LoadingSpinner size="md" color="text-white" />
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Submit Application</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Make a Difference?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of volunteers who are already making a positive impact in their communities. 
            Together, we can create lasting change through education.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                const form = document.getElementById('volunteer-form');
                if (form) {
                  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }}
              className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Become a Volunteer
            </button>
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
              className="border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              Make a Donation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinUs;