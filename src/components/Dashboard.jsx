import { useUser, UserButton, useAuth } from '@clerk/clerk-react';
import { 
  UserIcon, 
  ShieldCheckIcon, 
  ClockIcon, 
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  KeyIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user } = useUser();
  const { signOut } = useAuth();

  const stats = [
    {
      name: 'Account Created',
      value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A',
      icon: ClockIcon,
      color: 'text-blue-600 bg-blue-100'
    },
    {
      name: 'Email Verified',
      value: user?.emailAddresses?.[0]?.verification?.status === 'verified' ? 'Yes' : 'No',
      icon: ShieldCheckIcon,
      color: 'text-green-600 bg-green-100'
    },
    {
      name: 'Phone Verified',
      value: user?.phoneNumbers?.length > 0 ? 'Yes' : 'No',
      icon: DevicePhoneMobileIcon,
      color: 'text-purple-600 bg-purple-100'
    },
    {
      name: 'Two-Factor Auth',
      value: user?.twoFactorEnabled ? 'Enabled' : 'Disabled',
      icon: KeyIcon,
      color: 'text-orange-600 bg-orange-100'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Welcome back, {user?.firstName}!</span>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-lg p-8 text-white mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <UserIcon className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">
                Hello, {user?.firstName || 'User'}! 👋
              </h2>
              <p className="text-indigo-100">
                Welcome to your Clerk authentication dashboard. Explore your account details and security settings.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.name} className="bg-white rounded-lg p-6 shadow-sm border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* User Information Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Profile Information */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Profile Information</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Full Name</span>
                <span className="text-sm text-gray-900">{user?.fullName || 'Not provided'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Email</span>
                <span className="text-sm text-gray-900">{user?.emailAddresses?.[0]?.emailAddress || 'Not provided'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Username</span>
                <span className="text-sm text-gray-900">{user?.username || 'Not set'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">User ID</span>
                <span className="text-sm text-gray-900 font-mono">{user?.id}</span>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Security Settings</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Last Sign In</span>
                <span className="text-sm text-gray-900">
                  {user?.lastSignInAt ? new Date(user.lastSignInAt).toLocaleString() : 'Never'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Password Protection</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Active
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Session Security</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Secure
                </span>
              </div>
              <div className="pt-4">
                <button 
                  onClick={() => signOut()}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Features Demo */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="text-lg font-semibold text-gray-900">Clerk Features Demo</h3>
            <p className="text-sm text-gray-600 mt-1">Explore what Clerk can do for your application</p>
          </div>
          <div className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <UserIcon className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                <h4 className="font-medium text-gray-900 mb-1">User Management</h4>
                <p className="text-sm text-gray-600">Complete user lifecycle management</p>
              </div>
              <div className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <ShieldCheckIcon className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-medium text-gray-900 mb-1">Security First</h4>
                <p className="text-sm text-gray-600">Enterprise-grade security features</p>
              </div>
              <div className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <GlobeAltIcon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-medium text-gray-900 mb-1">Global Scale</h4>
                <p className="text-sm text-gray-600">Built to scale worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;