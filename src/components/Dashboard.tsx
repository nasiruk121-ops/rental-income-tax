// cspell:words setActiveTab activeTab
import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import PropertyOwnerDashboard from './dashboards/PropertyOwnerDashboard';
import TenantDashboard from './dashboards/TenantDashboard';
import CommunityManagerDashboard from './dashboards/CommunityManagerDashboard';
import { Home, Grid, Settings, Bell } from 'lucide-react';

type Role = 'property_owner' | 'tenant' | 'community_manager';

const Dashboard: React.FC = () => {
  const { user, setRole } = useAuth();           // requires your AuthContext to expose setRole
  const { notifications } = useData();
  const location = useLocation();

  const [activeTab, setActiveTab] =
    useState<'dashboard' | 'properties' | 'notifications' | 'settings'>('dashboard');

  const roleFromNav = (location.state as { role?: Role } | null)?.role;

  const roleFromStorage = ((): Role | undefined => {
    const raw = localStorage.getItem('role');
    if (raw === 'property_owner' || raw === 'tenant' || raw === 'community_manager') return raw;
    return undefined;
  })();

  const effectiveRole: Role = useMemo(
    () =>
      roleFromNav ||
      roleFromStorage ||
      (user?.role as Role | undefined) ||
      'tenant',
    [roleFromNav, roleFromStorage, user?.role]
  );

  // Keep Auth user.role in sync with navigation/localStorage
  useEffect(() => {
    if (!user) return;
    if (user.role !== effectiveRole) {
      setRole(effectiveRole);
    }
    localStorage.setItem('role', effectiveRole);
  }, [effectiveRole, setRole, user]);

  const userId = user?.id ?? '';
  const unreadNotifications = useMemo(
    () => notifications.filter(n => !n.read && n.userId === userId).length,
    [notifications, userId]
  );

  const renderDashboard = () => {
    switch (effectiveRole) {
      case 'property_owner':
        return <PropertyOwnerDashboard activeTab={activeTab} setActiveTab={setActiveTab} />;
      case 'tenant':
        return <TenantDashboard activeTab={activeTab} setActiveTab={setActiveTab} />;
      case 'community_manager':
        return <CommunityManagerDashboard activeTab={activeTab} setActiveTab={setActiveTab} />;
      default:
        return <div className="p-6">Unknown role</div>;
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
            className={`flex flex-col items-center p-2 ${activeTab === 'dashboard' ? 'text-blue-500' : 'text-gray-600'}`}
          >
            <Grid size={20} />
            <span className="text-xs mt-1">Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab('properties')}
            className={`flex flex-col items-center p-2 ${activeTab === 'properties' ? 'text-blue-500' : 'text-gray-600'}`}
          >
            <Home size={20} />
            <span className="text-xs mt-1">Properties</span>
          </button>

          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex flex-col items-center p-2 relative ${activeTab === 'notifications' ? 'text-blue-500' : 'text-gray-600'}`}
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
            className={`flex flex-col items-center p-2 ${activeTab === 'settings' ? 'text-blue-500' : 'text-gray-600'}`}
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
