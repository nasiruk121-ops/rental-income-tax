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
  {/* Left Section */}
  <div className="flex items-center space-x-3">
    {/* Profile Icon */}
    <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
      <div className="w-6 h-6 bg-white rounded-full"></div>
    </div>

    {/* Username + Dashboard */}
    <div>
      <h1 className="text-lg font-semibold text-blue-700">username</h1>

    </div>
    
  </div>

  {/* Right Section - Notification */}
  <div className="relative">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 24 24"
      className="w-7 h-7 text-yellow-400"
    >
      <path d="M12 2a7 7 0 00-7 7v3.586l-1.707 1.707A1 1 0 004 16h16a1 1 0 00.707-1.707L19 12.586V9a7 7 0 00-7-7zM12 22a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
    </svg>
    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
      1
    </span>
    
  </div>
  
</div>
<div><h2 className="text-lg font-bold">Dashboard</h2>
      <p className="text-sm text-gray-500">community manager</p></div>


       {/* Stats Overview */}
<div className="bg-[#f2f7fc] p-6 rounded-xl">
  {/* Progress Bars + Balance */}
  <div className="flex items-center justify-between mb-6">
    {/* Left: Progress Bars */}
    <div className="space-y-3">
      <div className="w-40 h-5 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-5 bg-red-500 w-3/4"></div>
      </div>
      <div className="w-40 h-5 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-5 bg-orange-400 w-2/3"></div>
      </div>
      <div className="w-40 h-5 bg-gray-200 rounded-full overflow-hidden flex">
        <div className="h-5 bg-blue-600 w-1/2"></div>
        <div className="h-5 bg-gray-300 flex-1"></div>
      </div>
    </div>

    {/* Right: Balance */}
    <div className="text-center">
      <p className="text-lg font-semibold">
        Balance: <span className="text-4xl font-extrabold text-blue-600">70000</span>
        <span className="ml-1 text-black text-lg font-semibold">XOF</span>
      </p>
    </div>
  </div>

  {/* Properties / Tenants / Paid / Unpaid */}
  <div className="bg-white rounded-xl p-4 flex justify-around items-center mb-6">
    <div className="text-center">
      <p className="text-xs font-semibold text-gray-700">Properties</p>
      <p className="text-lg font-bold text-blue-600">12</p>
    </div>
    <div className="h-6 w-px bg-black"></div>
    <div className="text-center">
      <p className="text-xs font-semibold text-gray-700">Tenants</p>
      <p className="text-lg font-bold text-blue-600">12</p>
    </div>
    <div className="h-6 w-px bg-black"></div>
    <div className="text-center">
      <p className="text-xs font-semibold text-gray-700">Paid</p>
      <p className="text-lg font-bold text-blue-600">07</p>
    </div>
    <div className="h-6 w-px bg-black"></div>
    <div className="text-center">
      <p className="text-xs font-semibold text-gray-700">Unpaid</p>
      <p className="text-lg font-bold text-blue-600">05</p>
    </div>
  </div>

  {/* Calendar */}
  <div className="text-center">
    <p className="font-semibold mb-2">calender</p>
    <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center mx-auto">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
      August 2025
    </button>
  </div>
</div>


{/* Owners Section */}
<div className="space-y-6">
  {/* Paid Owner */}
  <div className="bg-white rounded-xl p-4 flex items-center justify-between">
    <div>
      <h3 className="font-semibold text-gray-800 mb-3">Paid owner</h3>
      <div className="flex -space-x-3">
        {/* Replace these with dynamic images */}
        <img src="/user1.jpg" alt="owner" className="w-10 h-10 rounded-full border-2 border-white" />
        <img src="/user2.jpg" alt="owner" className="w-10 h-10 rounded-full border-2 border-white" />
        <img src="/user3.jpg" alt="owner" className="w-10 h-10 rounded-full border-2 border-white" />
        <img src="/user4.jpg" alt="owner" className="w-10 h-10 rounded-full border-2 border-white" />
      </div>
    </div>
    <div className="text-right">
      <p className="text-3xl font-extrabold text-gray-700">
        7000<span className="text-sm font-semibold">XOF</span>
      </p>
    </div>
  </div>

  {/* Unpaid Owner */}
  <div className="bg-white rounded-xl p-4 flex items-center justify-between">
    <div>
      <h3 className="font-semibold text-gray-800 mb-3">Unpaid owner</h3>
      <div className="flex -space-x-3">
        {/* Replace with dynamic images */}
        <img src="/user1.jpg" alt="owner" className="w-10 h-10 rounded-full border-2 border-white" />
        <img src="/user2.jpg" alt="owner" className="w-10 h-10 rounded-full border-2 border-white" />
        <img src="/user3.jpg" alt="owner" className="w-10 h-10 rounded-full border-2 border-white" />
        <img src="/user4.jpg" alt="owner" className="w-10 h-10 rounded-full border-2 border-white" />
      </div>
    </div>
    <div className="text-right">
      <p className="text-3xl font-extrabold text-gray-700">
        14000<span className="text-sm font-semibold">XOF</span>
      </p>
      <button className="text-red-500 font-bold mt-2">Request All</button>
    </div>
  </div>
</div>



        {/* Property List with Management Options */}
        {/* <div className="mb-6">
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
        </div> */}

        {/* Owner Management Section */}
        {/* <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Owner Management</h2>
          <div className="bg-white rounded-xl p-4">
            <div className="space-y-4">
              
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
        </div> */}

        {/* History Chart Representation */}
        {/* <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Payment History</h2>
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-end justify-between h-32 mb-4">
              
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
        </div> */}
      </div>
    </div>
  );
};

export default CommunityManagerDashboard;