import React, { useState, useEffect } from 'react';
import { Shield, Users, DollarSign, FileText, BarChart3, MessageSquare, Settings, Crown, TrendingUp, LogOut, AlertTriangle } from 'lucide-react';
import { AdminStats, ContactMessage } from './types';
import { getCurrentUser, logout, isAdmin } from './utils/auth';
import AuthModal from './components/AuthModal';

const AdminApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'messages' | 'settings' | 'templates'>('overview');
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const currentUser = getCurrentUser();
  const isUserAdmin = isAdmin();

  useEffect(() => {
    if (!currentUser || !isUserAdmin) {
      setShowAuthModal(true);
    }
  }, [currentUser, isUserAdmin]);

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
      message: 'Having trouble with my subscription payment. The card keeps getting declined even though it works elsewhere.',
      status: 'new',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      subject: 'Feature Request',
      message: 'Would love to see more template options, especially for service-based businesses. The current ones are great but more variety would be amazing.',
      status: 'in-progress',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      adminNotes: 'Reviewing template requirements'
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@company.com',
      subject: 'Bulk Export Issue',
      message: 'When I try to export more than 50 invoices at once, the system times out. Is there a limit?',
      status: 'resolved',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      adminNotes: 'Increased timeout limit and added progress indicator'
    }
  ];

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  if (!currentUser || !isUserAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="text-red-600" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Admin Access Required</h2>
          <p className="text-gray-600 mb-6">
            This is a restricted admin panel. Please sign in with administrator credentials.
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <AlertTriangle className="text-yellow-600 mr-2" size={20} />
              <p className="text-sm text-yellow-800">
                <strong>Demo Admin:</strong> admin@invoicegen.com / admin123
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowAuthModal(true)}
            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
          >
            Admin Sign In
          </button>
        </div>
        
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => {
            setShowAuthModal(false);
            window.location.reload();
          }}
        />
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Dashboard', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'messages', label: 'Support', icon: MessageSquare },
    { id: 'templates', label: 'Templates', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
                <Shield className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Admin Panel</h1>
                <p className="text-sm text-gray-500">InvoiceGen Pro Management</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                <Crown size={16} />
                <span>Admin</span>
              </div>
              
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>Welcome, {currentUser.name}</span>
              </div>
              
              <button
                onClick={handleLogout}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                title="Sign Out"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-8">
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'text-red-600 border-b-2 border-red-600 bg-red-50'
                      : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                  }`}
                >
                  <Icon className="inline mr-2" size={20} />
                  {tab.label}
                  {tab.id === 'messages' && (
                    <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {mockMessages.filter(m => m.status === 'new').length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-blue-100 text-sm">Total Users</p>
                        <p className="text-3xl font-bold">{adminStats.totalUsers.toLocaleString()}</p>
                        <p className="text-blue-200 text-xs mt-1">+12% this month</p>
                      </div>
                      <Users size={40} className="text-blue-200" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl text-white shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-green-100 text-sm">Premium Users</p>
                        <p className="text-3xl font-bold">{adminStats.premiumUsers}</p>
                        <p className="text-green-200 text-xs mt-1">{((adminStats.premiumUsers / adminStats.totalUsers) * 100).toFixed(1)}% conversion</p>
                      </div>
                      <Crown size={40} className="text-green-200" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 rounded-xl text-white shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm">Monthly Revenue</p>
                        <p className="text-3xl font-bold">${adminStats.totalRevenue.toLocaleString()}</p>
                        <p className="text-purple-200 text-xs mt-1">+8% vs last month</p>
                      </div>
                      <DollarSign size={40} className="text-purple-200" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 rounded-xl text-white shadow-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-orange-100 text-sm">New Signups</p>
                        <p className="text-3xl font-bold">{adminStats.monthlySignups}</p>
                        <p className="text-orange-200 text-xs mt-1">This month</p>
                      </div>
                      <TrendingUp size={40} className="text-orange-200" />
                    </div>
                  </div>
                </div>

                {/* Activity Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
                      <FileText className="mr-2 text-blue-500" size={20} />
                      Platform Activity
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                        <span className="text-gray-700">Total Invoices Generated</span>
                        <span className="font-bold text-blue-600">{adminStats.totalInvoices.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <span className="text-gray-700">Reports Generated</span>
                        <span className="font-bold text-green-600">{adminStats.totalReports.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                        <span className="text-gray-700">Average per User</span>
                        <span className="font-bold text-purple-600">{(adminStats.totalInvoices / adminStats.totalUsers).toFixed(1)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
                      <MessageSquare className="mr-2 text-orange-500" size={20} />
                      Support Overview
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                        <span className="text-gray-700">New Messages</span>
                        <span className="font-bold text-red-600">{mockMessages.filter(m => m.status === 'new').length}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                        <span className="text-gray-700">In Progress</span>
                        <span className="font-bold text-yellow-600">{mockMessages.filter(m => m.status === 'in-progress').length}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <span className="text-gray-700">Resolved Today</span>
                        <span className="font-bold text-green-600">{mockMessages.filter(m => m.status === 'resolved').length}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-800">Support Messages</h3>
                  <div className="flex space-x-2">
                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                      {mockMessages.filter(m => m.status === 'new').length} New
                    </span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                      {mockMessages.filter(m => m.status === 'in-progress').length} In Progress
                    </span>
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      {mockMessages.filter(m => m.status === 'resolved').length} Resolved
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {mockMessages.map((message) => (
                    <div key={message.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="font-semibold text-gray-800">{message.name}</h4>
                            <span className="text-sm text-gray-500">{message.email}</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              message.status === 'new' ? 'bg-red-100 text-red-800' :
                              message.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {message.status.replace('-', ' ')}
                            </span>
                          </div>
                          <h5 className="font-medium text-gray-700 mb-2">{message.subject}</h5>
                          <p className="text-gray-600 text-sm leading-relaxed">{message.message}</p>
                          {message.adminNotes && (
                            <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                              <p className="text-sm text-blue-800">
                                <strong>Admin Notes:</strong> {message.adminNotes}
                              </p>
                            </div>
                          )}
                          <p className="text-xs text-gray-400 mt-3">
                            {new Date(message.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex space-x-2 ml-4">
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors duration-200">
                            Reply
                          </button>
                          {message.status !== 'resolved' && (
                            <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors duration-200">
                              Resolve
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-8">
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-6">Payment Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Stripe Publishable Key
                      </label>
                      <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="pk_live_..."
                        defaultValue="pk_test_51234567890abcdef..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Webhook Endpoint
                      </label>
                      <input
                        type="url"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="https://your-domain.com/webhook"
                        defaultValue="https://invoicegen.com/api/webhook"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-6">Platform Limits</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-800">Free File Size Limit</h4>
                        <p className="text-sm text-gray-600">Maximum file size for free users</p>
                      </div>
                      <select className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option>5 MB</option>
                        <option>10 MB</option>
                        <option>15 MB</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-800">Free Page Limit</h4>
                        <p className="text-sm text-gray-600">Maximum pages per month for free users</p>
                      </div>
                      <select className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                        <option>3 pages</option>
                        <option>5 pages</option>
                        <option>10 pages</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-6">Subscription Pricing</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Monthly Price ($)
                      </label>
                      <input
                        type="number"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        defaultValue="5"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Yearly Price ($)
                      </label>
                      <input
                        type="number"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        defaultValue="40"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminApp;