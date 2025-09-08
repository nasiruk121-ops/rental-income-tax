import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Settings as SettingsComponent } from '../Settings';
import { 
  Users, 
  Home, 
  DollarSign, 
  AlertCircle,
  CheckCircle,
  Eye,
  Trash2,
  MapPin,
  Calendar,
  TrendingUp,
  Activity
} from 'lucide-react';

interface CommunityManagerDashboardProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const CommunityManagerDashboard: React.FC<CommunityManagerDashboardProps> = ({ activeTab, setActiveTab }) => {
  const { user } = useAuth();
  const { properties, payments, notifications, maintenanceRequests } = useData();
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);

  // Community Manager sees all properties and can manage them
  const allProperties = properties;
  const allPayments = payments;
  const allNotifications = notifications;

  const totalProperties = allProperties.length;
  const totalRevenue = allPayments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);
  const overduePayments = allProperties.filter(p => p.status === 'overdue').length;

  if (activeTab === 'settings') {
    return <SettingsComponent />;
  }

  if (activeTab === 'notifications') {
    return (
      <div className="min-h-screen bg-gray-50 p-4 pb-20">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-bold">Notifications</h1>
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {allNotifications.filter(n => !n.read).length}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {allNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-xl p-4 ${
                  !notification.read ? 'border-l-4 border-blue-500' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">
                      {notification.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-400">
                      {notification.date}
                    </p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${
                    notification.type === 'payment' ? 'bg-green-500' :
                    notification.type === 'maintenance' ? 'bg-orange-500' :
                    'bg-blue-500'
                  }`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded-full"></div>
            </div>
            <div>
              <h1 className="text-lg font-semibold">Dashboard</h1>
              <p className="text-sm text-gray-600">2023-2024-2025</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-green-600">${totalRevenue}</p>
            <p className="text-sm text-gray-600">Total Revenue</p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 text-center">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Home className="text-blue-600" size={16} />
            </div>
            <p className="text-lg font-bold text-gray-900">{totalProperties}</p>
            <p className="text-xs text-gray-600">Properties</p>
          </div>
          
          <div className="bg-white rounded-xl p-4 text-center">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <DollarSign className="text-green-600" size={16} />
            </div>
            <p className="text-lg font-bold text-gray-900">${totalRevenue}</p>
            <p className="text-xs text-gray-600">Revenue</p>
          </div>
          
          <div className="bg-white rounded-xl p-4 text-center">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <AlertCircle className="text-red-600" size={16} />
            </div>
            <p className="text-lg font-bold text-gray-900">{overduePayments}</p>
            <p className="text-xs text-gray-600">Overdue</p>
          </div>
        </div>

        {/* Property List with Management Options */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Property Management</h2>
            <span className="text-sm text-blue-500">
              {allProperties.filter(p => p.status === 'paid').length} / {totalProperties} Paid
            </span>
          </div>

          <div className="space-y-4">
            {allProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={property.image}
                      alt={property.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="font-medium text-gray-900">{property.name}</h3>
                      <div className="flex items-center space-x-1 text-sm text-gray-600">
                        <MapPin size={12} />
                        <span>{property.city}</span>
                      </div>
                      <p className="text-sm font-medium text-blue-600">${property.rentAmount}/month</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      property.status === 'paid' ? 'bg-green-100 text-green-800' :
                      property.status === 'overdue' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {property.status === 'paid' ? 'Paid' : 
                       property.status === 'overdue' ? 'Overdue' : 'Unpaid'}
                    </span>
                    
                    {property.tenantInfo ? (
                      <div className="text-xs text-gray-600 text-right">
                        <p className="font-medium">{property.tenantInfo.name}</p>
                        <p>{property.tenantInfo.email}</p>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-500">No tenant</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-600">
                    <p>Due: {property.dueDate}</p>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="p-1.5 bg-blue-100 text-blue-600 rounded">
                      <Eye size={14} />
                    </button>
                    <button className="px-3 py-1.5 bg-green-500 text-white rounded text-xs font-medium">
                      VIEW
                    </button>
                    <button className="px-3 py-1.5 bg-red-500 text-white rounded text-xs font-medium">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Owner Management Section */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Owner Management</h2>
          <div className="bg-white rounded-xl p-4">
            <div className="space-y-4">
              {/* Sample owner data */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">JD</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">John Doe</p>
                    <p className="text-sm text-gray-600">owner@demo.com</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">5 Properties</p>
                  <p className="text-xs text-gray-600">12 Unpaid</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex space-x-2">
                  <button className="px-3 py-1.5 bg-green-500 text-white rounded text-xs font-medium">
                    VIEW
                  </button>
                  <button className="px-3 py-1.5 bg-red-500 text-white rounded text-xs font-medium">
                    Delete
                  </button>
                </div>
                <p className="text-xs text-gray-600">owner_username - Request</p>
              </div>
            </div>
          </div>
        </div>

        {/* History Chart Representation */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Payment History</h2>
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-end justify-between h-32 mb-4">
              {/* Simple bar chart representation */}
              <div className="flex items-end space-x-2 h-full">
                <div className="w-8 bg-blue-200 h-16"></div>
                <div className="w-8 bg-green-400 h-24"></div>
                <div className="w-8 bg-yellow-300 h-20"></div>
                <div className="w-8 bg-red-300 h-12"></div>
                <div className="w-8 bg-purple-300 h-28"></div>
                <div className="w-8 bg-blue-400 h-32"></div>
              </div>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Paid: August 5th 2025</span>
                </div>
                <span className="font-medium">$7000</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span>Paid: August 7th 2025</span>
                </div>
                <span className="font-medium">$14000</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Unpaid: August 20th 2025</span>
                </div>
                <span className="font-medium">$8000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityManagerDashboard;