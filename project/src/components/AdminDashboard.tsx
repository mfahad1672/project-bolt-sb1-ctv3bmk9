import React, { useState } from 'react';
import { Users, DollarSign, FileText, BarChart3, MessageSquare, Settings, Crown, TrendingUp } from 'lucide-react';
import { AdminStats, ContactMessage } from '../types';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'messages' | 'settings'>('overview');

  // Mock admin data
  const adminStats: AdminStats = {
    totalUsers: 1247,
    premiumUsers: 89,
    totalRevenue: 4567.89,
    monthlySignups: 156,
    totalInvoices: 3421,
    totalReports: 892
  };

  const mockMessages: ContactMessage[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Payment Issue',
      message: 'Having trouble with my subscription payment...',
      status: 'new',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      subject: 'Feature Request',
      message: 'Would love to see more template options...',
      status: 'in-progress',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 flex items-center">
            <Crown className="mr-3 text-yellow-500" size={32} />
            Admin Dashboard
          </h1>
          <p className="text-gray-600 mt-1">Manage your InvoiceGen Pro platform</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <Icon className="inline mr-2" size={20} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm">Total Users</p>
                      <p className="text-2xl font-bold">{adminStats.totalUsers.toLocaleString()}</p>
                    </div>
                    <Users size={32} className="text-blue-200" />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-100 text-sm">Premium Users</p>
                      <p className="text-2xl font-bold">{adminStats.premiumUsers}</p>
                    </div>
                    <Crown size={32} className="text-green-200" />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-100 text-sm">Total Revenue</p>
                      <p className="text-2xl font-bold">${adminStats.totalRevenue.toLocaleString()}</p>
                    </div>
                    <DollarSign size={32} className="text-purple-200" />
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-xl text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-100 text-sm">Monthly Signups</p>
                      <p className="text-2xl font-bold">{adminStats.monthlySignups}</p>
                    </div>
                    <TrendingUp size={32} className="text-orange-200" />
                  </div>
                </div>
              </div>

              {/* Activity Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <FileText className="mr-2 text-blue-500" size={20} />
                    Invoice Activity
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Generated</span>
                      <span className="font-semibold">{adminStats.totalInvoices.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">This Month</span>
                      <span className="font-semibold">234</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Average per User</span>
                      <span className="font-semibold">2.7</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <BarChart3 className="mr-2 text-green-500" size={20} />
                    Report Activity
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Generated</span>
                      <span className="font-semibold">{adminStats.totalReports.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">This Month</span>
                      <span className="font-semibold">67</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Premium Only</span>
                      <span className="font-semibold">89%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">Contact Messages</h3>
                <div className="flex space-x-2">
                  <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                    {mockMessages.filter(m => m.status === 'new').length} New
                  </span>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                    {mockMessages.filter(m => m.status === 'in-progress').length} In Progress
                  </span>
                </div>
              </div>

              {mockMessages.map((message) => (
                <div key={message.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors duration-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-medium text-gray-800">{message.name}</h4>
                        <span className="text-sm text-gray-500">{message.email}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          message.status === 'new' ? 'bg-red-100 text-red-800' :
                          message.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {message.status}
                        </span>
                      </div>
                      <h5 className="font-medium text-gray-700 mb-1">{message.subject}</h5>
                      <p className="text-gray-600 text-sm">{message.message}</p>
                      <p className="text-xs text-gray-400 mt-2">
                        {new Date(message.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                        Reply
                      </button>
                      <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700">
                        Resolve
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stripe Publishable Key
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder="pk_live_..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Webhook Endpoint
                    </label>
                    <input
                      type="url"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder="https://your-domain.com/webhook"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Platform Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-800">Free File Size Limit</h4>
                      <p className="text-sm text-gray-600">Maximum file size for free users</p>
                    </div>
                    <select className="p-2 border border-gray-300 rounded">
                      <option>5 MB</option>
                      <option>10 MB</option>
                      <option>15 MB</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-800">Free Page Limit</h4>
                      <p className="text-sm text-gray-600">Maximum pages per month for free users</p>
                    </div>
                    <select className="p-2 border border-gray-300 rounded">
                      <option>3 pages</option>
                      <option>5 pages</option>
                      <option>10 pages</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;