import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Lock, 
  Mail, 
  Phone, 
  MapPin, 
  Edit, 
  ArrowLeft, 
  Eye, 
  EyeOff,
  Camera,
  CheckCircle
} from 'lucide-react';

type SettingsView = 'main' | 'profile' | 'security' | 'change-password' | 'change-email' | 'change-username';

export const Settings: React.FC = () => {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState<SettingsView>('main');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ')[1] || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    newEmail: '',
    otp: '',
    username: user?.email?.split('@')[0] || ''
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const handleProfileUpdate = () => {
    updateUser({
      name: `${formData.firstName} ${formData.lastName}`,
      phone: formData.phone,
      address: formData.address
    });
    setCurrentView('main');
  };

  const handlePasswordChange = () => {
    if (formData.newPassword === formData.confirmPassword) {
      // Simulate password change
      setShowSuccessModal(true);
    }
  };

  const handleEmailChange = () => {
    if (formData.otp.length === 2) { // Simplified OTP check
      updateUser({ email: formData.newEmail });
      setShowSuccessModal(true);
    }
  };

  if (showSuccessModal) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-sm text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-green-500" size={32} />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Success</h2>
          <p className="text-gray-600 mb-6">Your changes have been saved successfully.</p>
          <button
            onClick={() => {
              setShowSuccessModal(false);
              setCurrentView('main');
            }}
            className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  if (currentView === 'profile') {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentView('main')}
              className="p-2 text-gray-600"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-lg font-semibold">Profile</h1>
            <button
              onClick={handleProfileUpdate}
              className="text-blue-500 font-medium"
            >
              Done
            </button>
          </div>

          <div className="bg-white rounded-xl p-6 space-y-6">
            {/* Profile Image */}
            <div className="text-center">
              <div className="relative inline-block">
                <img
                  src={user?.profileImage || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'}
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover"
                />
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
                  <Camera size={16} />
                </button>
              </div>
            </div>

            {/* Profile Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={3}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'security') {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentView('main')}
              className="p-2 text-gray-600"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-lg font-semibold">Security</h1>
            <div className="w-10"></div>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => setCurrentView('change-password')}
              className="w-full bg-white rounded-xl p-4 text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Lock className="text-gray-600" size={20} />
                  <span className="font-medium">Change password</span>
                </div>
                <span className="text-gray-400">›</span>
              </div>
            </button>

            <button
              onClick={() => setCurrentView('change-email')}
              className="w-full bg-white rounded-xl p-4 text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Mail className="text-gray-600" size={20} />
                  <span className="font-medium">Change email</span>
                </div>
                <span className="text-gray-400">›</span>
              </div>
            </button>

            <button
              onClick={() => setCurrentView('change-username')}
              className="w-full bg-white rounded-xl p-4 text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <User className="text-gray-600" size={20} />
                  <span className="font-medium">Change username</span>
                </div>
                <span className="text-gray-400">›</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'change-password') {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentView('security')}
              className="p-2 text-gray-600"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-lg font-semibold">Security</h1>
            <div className="w-10"></div>
          </div>

          <div className="bg-white rounded-xl p-6">
            <h2 className="text-lg font-medium text-blue-500 mb-6">Change password</h2>
            
            <div className="space-y-4">
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="New password"
                  value={formData.newPassword}
                  onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="relative">
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  placeholder="Confirm new password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                >
                  {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setCurrentView('security')}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handlePasswordChange}
                className="flex-1 bg-blue-500 text-white py-3 rounded-lg font-medium"
              >
                DONE
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'change-email') {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentView('security')}
              className="p-2 text-gray-600"
            >
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-lg font-semibold">Security</h1>
            <div className="w-10"></div>
          </div>

          <div className="bg-white rounded-xl p-6">
            <h2 className="text-lg font-medium text-blue-500 mb-6">Change email</h2>
            
            <div className="space-y-4">
              <input
                type="email"
                placeholder="New email"
                value={formData.newEmail}
                onChange={(e) => setFormData({...formData, newEmail: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />

              <div>
                <label className="block text-sm text-gray-600 mb-2">Insert OTP here</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={formData.otp}
                    onChange={(e) => setFormData({...formData, otp: e.target.value})}
                    className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center text-2xl font-bold"
                    maxLength={2}
                    placeholder="15"
                  />
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  I have not received the OTP{' '}
                  <button className="text-blue-500 font-medium">Resend</button>
                </p>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setCurrentView('security')}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleEmailChange}
                className="flex-1 bg-blue-500 text-white py-3 rounded-lg font-medium"
              >
                DONE
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Settings View
  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-md mx-auto">
        <h1 className="text-xl font-bold mb-6">Settings</h1>

        {/* Profile Card */}
        <div className="bg-white rounded-xl p-6 mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center relative">
              <div className="w-10 h-10 bg-white rounded-full"></div>
              <button className="absolute bottom-0 right-0 w-6 h-6 bg-gray-600 rounded-full flex items-center justify-center">
                <Edit className="text-white" size={12} />
              </button>
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-900">235357200140546565</p>
              <div className="space-y-1 text-sm text-gray-600">
                <p><span className="font-medium">Username:</span> {user?.email?.split('@')[0]}</p>
                <p><span className="font-medium">Name:</span> {user?.name}</p>
                <p><span className="font-medium">Middle name:</span> None</p>
                <p><span className="font-medium">Surname:</span> {user?.name?.split(' ')[1] || 'Doe'}</p>
                <p><span className="font-medium">Email:</span> {user?.email}</p>
                <p><span className="font-medium">Phone number:</span> {user?.phone}</p>
                <p><span className="font-medium">Address:</span> 274, cherrywood street</p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-100">
            <h3 className="font-medium text-blue-500 mb-3">Security</h3>
            <div className="space-y-2 text-sm">
              <button
                onClick={() => setCurrentView('change-password')}
                className="block text-gray-700 hover:text-blue-500"
              >
                Change password
              </button>
              <button
                onClick={() => setCurrentView('change-username')}
                className="block text-gray-700 hover:text-blue-500"
              >
                Change username
              </button>
              <button
                onClick={() => setCurrentView('change-email')}
                className="block text-gray-700 hover:text-blue-500"
              >
                Change email
              </button>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full bg-red-500 text-white py-3 rounded-lg font-medium mt-6"
          >
            Logout
          </button>
        </div>

        {/* Settings Options */}
        <div className="space-y-4">
          <button
            onClick={() => setCurrentView('profile')}
            className="w-full bg-white rounded-xl p-4 flex items-center justify-between text-left"
          >
            <div className="flex items-center space-x-3">
              <User className="text-gray-600" size={20} />
              <span className="font-medium">Edit Profile</span>
            </div>
            <span className="text-gray-400">›</span>
          </button>

          <button
            onClick={() => setCurrentView('security')}
            className="w-full bg-white rounded-xl p-4 flex items-center justify-between text-left"
          >
            <div className="flex items-center space-x-3">
              <Lock className="text-gray-600" size={20} />
              <span className="font-medium">Security</span>
            </div>
            <span className="text-gray-400">›</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings