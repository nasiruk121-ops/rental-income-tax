import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import PropertyOwnerDashboard from './dashboards/PropertyOwnerDashboard';
import TenantDashboard from './dashboards/TenantDashboard';
import CommunityManagerDashboard from './dashboards/CommunityManagerDashboard';
import { Home, Grid, Users, Settings, Bell } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { notifications } = useData();
  const [activeTab, setActiveTab] = useState('dashboard');

  const unreadNotifications = notifications.filter(n => !n.read && n.userId === user?.id).length;

  const renderDashboard = () => {
    if (!user) return null;

    switch (user.role) {
      case 'property_owner':
        return <PropertyOwnerDashboard activeTab={activeTab} setActiveTab={setActiveTab} />;
      case 'tenant':
        return <TenantDashboard activeTab={activeTab} setActiveTab={setActiveTab} />;
      case 'community_manager':
        return <CommunityManagerDashboard activeTab={activeTab} setActiveTab={setActiveTab} />;
      default:
        return <div>Unknown role</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderDashboard()}
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center max-w-md mx-auto">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center p-2 ${
              activeTab === 'dashboard' ? 'text-blue-500' : 'text-gray-600'
            }`}
          >
            <Grid size={20} />
            <span className="text-xs mt-1">Dashboard</span>
          </button>
          
          <button
            onClick={() => setActiveTab('properties')}
            className={`flex flex-col items-center p-2 ${
              activeTab === 'properties' ? 'text-blue-500' : 'text-gray-600'
            }`}
          >
            <Home size={20} />
            <span className="text-xs mt-1">Properties</span>
          </button>
          
          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex flex-col items-center p-2 relative ${
              activeTab === 'notifications' ? 'text-blue-500' : 'text-gray-600'
            }`}
          >
            <Bell size={20} />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {unreadNotifications}
              </span>
            )}
            <span className="text-xs mt-1">Alerts</span>
          </button>
          
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center p-2 ${
              activeTab === 'settings' ? 'text-blue-500' : 'text-gray-600'
            }`}
          >
            <Settings size={20} />
            <span className="text-xs mt-1">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;