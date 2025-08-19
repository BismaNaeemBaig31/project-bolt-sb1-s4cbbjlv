import React, { useState, useEffect } from 'react';
import { 
  RefreshCw,
  TrendingUp, 
  Heart, 
  Users, 
  MessageSquare, 
  DollarSign,
  Calendar,
  Eye,
  Download
} from 'lucide-react';
import { donationService } from '../../services/donationService';
import { volunteerService } from '../../services/volunteerService';
import { contactService } from '../../services/contactService';
import { useToast } from '../../hooks/useToast';
import LoadingSpinner from '../ui/LoadingSpinner';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalDonations: 0,
    totalAmount: 0,
    activeVolunteers: 0,
    pendingMessages: 0,
    monthlyGrowth: 0,
    recentDonations: [],
    recentVolunteers: [],
    recentMessages: []
  });

  const [loading, setLoading] = useState(true);
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [donations, volunteers, contacts] = await Promise.all([
        donationService.getDonations(),
        volunteerService.getVolunteers(),
        contactService.getContacts()
      ]);

      const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);
      const completedDonations = donations.filter(d => d.status === 'completed');
      const pendingMessages = contacts.filter(c => c.status === 'new').length;

      setStats({
        totalDonations: donations.length,
        totalAmount: totalAmount,
        activeVolunteers: volunteers.filter(v => v.status === 'approved').length,
        pendingMessages: pendingMessages,
        monthlyGrowth: 15.3, // This would be calculated based on historical data
        recentDonations: donations.slice(0, 3).map(d => ({
          id: d.id,
          donor: d.donor_name,
          amount: d.amount,
          date: new Date(d.created_at).toLocaleDateString(),
          category: d.category
        })),
        recentVolunteers: volunteers.slice(0, 3).map(v => ({
          id: v.id,
          name: v.name,
          type: v.volunteer_type,
          city: v.city,
          date: new Date(v.created_at).toLocaleDateString()
        })),
        recentMessages: contacts.slice(0, 3).map(c => ({
          id: c.id,
          name: c.name,
          subject: c.subject,
          type: c.inquiry_type,
          date: new Date(c.created_at).toLocaleDateString()
        }))
      });
    } catch (error: any) {
      showError(`Failed to load dashboard data: ${error.message}`);
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, color, change }: any) => (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          {change && (
            <p className="text-sm text-green-600 flex items-center mt-1">
              <TrendingUp className="w-4 h-4 mr-1" />
              +{change}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header with Refresh */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
          <p className="text-gray-600">Overview of your foundation's activities and performance</p>
        </div>
        <button 
          onClick={fetchDashboardData}
          disabled={loading}
          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          <div className="col-span-full flex justify-center py-8">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <>
        <StatCard
          title="Total Donations"
          value={stats.totalDonations.toLocaleString()}
          icon={Heart}
          color="bg-red-500"
          change={stats.monthlyGrowth}
        />
        <StatCard
          title="Total Amount"
          value={`PKR ${stats.totalAmount.toLocaleString()}`}
          icon={DollarSign}
          color="bg-green-500"
          change={12.5}
        />
        <StatCard
          title="Active Volunteers"
          value={stats.activeVolunteers}
          icon={Users}
          color="bg-blue-500"
          change={8.2}
        />
        <StatCard
          title="Pending Messages"
          value={stats.pendingMessages}
          icon={MessageSquare}
          color="bg-orange-500"
        />
          </>
        )}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Donations Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            {loading && (
              <div className="flex justify-center py-8">
                <LoadingSpinner size="lg" />
              </div>
            )}
            <h3 className="text-lg font-semibold text-gray-800">Monthly Donations</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              View Details
            </button>
          </div>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <TrendingUp className="w-12 h-12 mx-auto mb-2" />
              <p>Chart visualization would go here</p>
              <p className="text-sm">Integration with Chart.js or similar</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
          {loading ? (
            <div className="flex justify-center py-4">
              <LoadingSpinner size="md" />
            </div>
          ) : (
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <Heart className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">New donation received</p>
                <p className="text-xs text-gray-600">PKR 5,000 from Ahmed Ali</p>
              </div>
              <span className="text-xs text-gray-500">2 min ago</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <Users className="w-5 h-5 text-blue-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">New volunteer application</p>
                <p className="text-xs text-gray-600">Sarah Ahmed applied for teaching</p>
              </div>
              <span className="text-xs text-gray-500">1 hour ago</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
              <MessageSquare className="w-5 h-5 text-orange-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">New contact message</p>
                <p className="text-xs text-gray-600">Partnership inquiry received</p>
              </div>
              <span className="text-xs text-gray-500">3 hours ago</span>
            </div>
          </div>
          )}
        </div>
      </div>

      {/* Recent Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Donations */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            {loading && (
              <div className="flex justify-center py-4">
                <LoadingSpinner size="md" />
              </div>
            )}
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Recent Donations</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </button>
            </div>
          </div>
          {!loading && (
          <div className="p-6">
            <div className="space-y-4">
              {stats.recentDonations.map((donation) => (
                <div key={donation.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">{donation.donor}</p>
                    <p className="text-sm text-gray-600">{donation.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-green-600">PKR {donation.amount.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">{donation.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>

        {/* Recent Volunteers */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Recent Volunteers</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </button>
            </div>
          </div>
          {!loading && (
          <div className="p-6">
            <div className="space-y-4">
              {stats.recentVolunteers.map((volunteer) => (
                <div key={volunteer.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">{volunteer.name}</p>
                    <p className="text-sm text-gray-600">{volunteer.type} • {volunteer.city}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">{volunteer.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>

        {/* Recent Messages */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Recent Messages</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </button>
            </div>
          </div>
          {!loading && (
          <div className="p-6">
            <div className="space-y-4">
              {stats.recentMessages.map((message) => (
                <div key={message.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-800">{message.name}</p>
                    <p className="text-sm text-gray-600">{message.subject}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                      {message.type}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{message.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => showSuccess('Add new appeal feature coming soon!')}
            className="flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-200"
          >
            <Heart className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-blue-800">Add New Appeal</span>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200">
            <Users className="w-5 h-5 text-green-600" />
            <span className="font-medium text-green-800">Manage Volunteers</span>
          </button>
          <button
            onClick={() => window.open('/', '_blank')}
            className="flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors duration-200"
          >
            <Eye className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-purple-800">View Website</span>
          </button>
          <button
            onClick={() => showSuccess('Export reports feature coming soon!')}
            className="flex items-center space-x-3 p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors duration-200"
          >
            <Download className="w-5 h-5 text-orange-600" />
            <span className="font-medium text-orange-800">Export Reports</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;