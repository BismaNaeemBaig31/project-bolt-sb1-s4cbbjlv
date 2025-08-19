import React, { useState } from 'react';
import { User, Download, Heart, Calendar, TrendingUp, Award, LogOut, Settings, CreditCard, Target, Users } from 'lucide-react';
import { useAuth } from './auth/AuthContext';

interface Donation {
  id: string;
  amount: number;
  currency: string;
  category: string;
  date: string;
  status: string;
  receipt: string;
}

const DonorPortal = () => {
  const { user, logout } = useAuth();
  const [donations] = useState<Donation[]>([
    {
      id: '1',
      amount: 5000,
      currency: 'PKR',
      category: 'Sponsor an Orphan',
      date: '2024-01-15',
      status: 'Completed',
      receipt: 'RCP-2024-001'
    },
    {
      id: '2',
      amount: 10000,
      currency: 'PKR',
      category: 'Build a Classroom',
      date: '2024-01-01',
      status: 'Completed',
      receipt: 'RCP-2024-002'
    },
    {
      id: '3',
      amount: 3000,
      currency: 'PKR',
      category: 'Zakat Fund',
      date: '2023-12-20',
      status: 'Completed',
      receipt: 'RCP-2023-045'
    }
  ]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Access Denied</h2>
          <p className="text-gray-600 mb-6">Please log in to access your donor portal.</p>
          <button 
            onClick={() => window.close()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg"
          >
            Close Window
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-800">Donor Portal</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {user.name}</span>
              <button className="text-gray-600 hover:text-gray-800">
                <Settings className="w-5 h-5" />
              </button>
              <button 
                onClick={logout}
                className="text-gray-600 hover:text-gray-800 flex items-center space-x-1"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-bold">Welcome back, {user.name}!</h2>
              <p className="text-blue-100">Thank you for your continued support since {new Date(user.joinDate).getFullYear()}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Heart className="w-5 h-5" />
                <span className="text-sm text-blue-100">Total Donated</span>
              </div>
              <div className="text-2xl font-bold">PKR {user.totalDonated.toLocaleString()}</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <CreditCard className="w-5 h-5" />
                <span className="text-sm text-blue-100">Donations Made</span>
              </div>
              <div className="text-2xl font-bold">{user.donationCount}</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Target className="w-5 h-5" />
                <span className="text-sm text-blue-100">Impact Points</span>
              </div>
              <div className="text-2xl font-bold">{user.impactPoints}</div>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Award className="w-5 h-5" />
                <span className="text-sm text-blue-100">Donor Level</span>
              </div>
              <div className="text-2xl font-bold">{user.level}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Donation History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                  <Calendar className="w-6 h-6 text-blue-600" />
                  <span>Recent Donations</span>
                </h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {donations.map((donation) => (
                  <div key={donation.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-800">{donation.category}</h4>
                          <span className="text-lg font-bold text-green-600">
                            {donation.currency} {donation.amount.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>{new Date(donation.date).toLocaleDateString()}</span>
                          <div className="flex items-center space-x-4">
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                              {donation.status}
                            </span>
                            <button className="text-blue-600 hover:text-blue-700 flex items-center space-x-1">
                              <Download className="w-4 h-4" />
                              <span>Receipt</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Impact Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                <span>Your Impact</span>
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Students Supported</span>
                  <span className="font-bold text-gray-800">25</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Classrooms Built</span>
                  <span className="font-bold text-gray-800">2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Teachers Trained</span>
                  <span className="font-bold text-gray-800">8</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors">
                  Make New Donation
                </button>
                <button className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors">
                  Download Tax Certificate
                </button>
                <button className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors">
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorPortal;