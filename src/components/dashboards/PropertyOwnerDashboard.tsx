import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Settings as SettingsComponent } from '../Settings';
import PropertyDetails from '../PropertyDetails';
import { 
  Plus, 
  DollarSign, 
  Home, 
  TrendingUp, 
  Calendar,
  MapPin,
  Edit,
  Trash2,
  Eye,
  Bell,
  User
} from 'lucide-react';

interface PropertyOwnerDashboardProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const PropertyOwnerDashboard: React.FC<PropertyOwnerDashboardProps> = ({ activeTab, setActiveTab }) => {
  const { user } = useAuth();
  const { properties, payments, notifications, addProperty, deleteProperty } = useData();
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  const [showAddProperty, setShowAddProperty] = useState(false);
  const [newProperty, setNewProperty] = useState({
    name: '',
    address: '',
    rentAmount: '',
    country: '',
    city: '',
    district: '',
    propertyType: 'Apartment',
    bedrooms: 1,
    bathrooms: 1,
    area: ''
  });

  const userProperties = properties.filter(p => p.ownerId === user?.id);
  const userPayments = payments.filter(p => 
    userProperties.some(prop => prop.id === p.propertyId)
  );
  const userNotifications = notifications.filter(n => n.userId === user?.id);

  const totalRent = userProperties.reduce((sum, p) => sum + p.rentAmount, 0);
  const paidRent = userPayments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);

  const handleAddProperty = () => {
    if (newProperty.name && newProperty.address && newProperty.rentAmount) {
      addProperty({
        ...newProperty,
        rentAmount: parseInt(newProperty.rentAmount),
        area: parseInt(newProperty.area) || 0,
        status: 'unpaid',
        dueDate: '2024-02-01',
        ownerId: user?.id || '',
        image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=400'
      });
      setShowAddProperty(false);
      setNewProperty({
        name: '',
        address: '',
        rentAmount: '',
        country: '',
        city: '',
        district: '',
        propertyType: 'Apartment',
        bedrooms: 1,
        bathrooms: 1,
        area: ''
      });
    }
  };

  if (activeTab === 'settings') {
    return <SettingsComponent />;
  }

  if (selectedProperty) {
    const property = properties.find(p => p.id === selectedProperty);
    return property ? (
      <PropertyDetails 
        property={property} 
        onBack={() => setSelectedProperty(null)} 
      />
    ) : null;
  }

  if (showAddProperty) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-md mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setShowAddProperty(false)}
              className="p-2 text-gray-600"
            >
              ←
            </button>
            <h1 className="text-lg font-semibold">New property</h1>
            <div className="w-10"></div>
          </div>

          <div className="bg-white rounded-xl p-6 mb-6">
            <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
              <Plus className="text-gray-400" size={48} />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Name
                </label>
                <input
                  type="text"
                  value={newProperty.name}
                  onChange={(e) => setNewProperty({...newProperty, name: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter property name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <input
                  type="text"
                  value={newProperty.address}
                  onChange={(e) => setNewProperty({...newProperty, address: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter full address"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country
                  </label>
                  <input
                    type="text"
                    value={newProperty.country}
                    onChange={(e) => setNewProperty({...newProperty, country: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="Country"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={newProperty.city}
                    onChange={(e) => setNewProperty({...newProperty, city: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="City"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  District
                </label>
                <input
                  type="text"
                  value={newProperty.district}
                  onChange={(e) => setNewProperty({...newProperty, district: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="District"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rent Amount (per month)
                </label>
                <input
                  type="number"
                  value={newProperty.rentAmount}
                  onChange={(e) => setNewProperty({...newProperty, rentAmount: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg"
                  placeholder="Enter rent amount"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bedrooms
                  </label>
                  <select
                    value={newProperty.bedrooms}
                    onChange={(e) => setNewProperty({...newProperty, bedrooms: parseInt(e.target.value)})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    {[1,2,3,4,5].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bathrooms
                  </label>
                  <select
                    value={newProperty.bathrooms}
                    onChange={(e) => setNewProperty({...newProperty, bathrooms: parseInt(e.target.value)})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                  >
                    {[1,2,3,4,5].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Area (sq ft)
                  </label>
                  <input
                    type="number"
                    value={newProperty.area}
                    onChange={(e) => setNewProperty({...newProperty, area: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    placeholder="Area"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleAddProperty}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium mt-6"
            >
              CREATE
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'notifications') {
    return (
      <div className="min-h-screen bg-gray-50 p-4 pb-20">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-bold">Notifications</h1>
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {userNotifications.filter(n => !n.read).length}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {userNotifications.map((notification) => (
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
            <p className="text-lg font-bold text-green-600">${paidRent}</p>
            <p className="text-sm text-gray-600">Revenue</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Properties</span>
              <Home className="text-blue-500" size={20} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{userProperties.length}</p>
            <p className="text-sm text-green-600">+2 this month</p>
          </div>
          
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total Rent</span>
              <DollarSign className="text-green-500" size={20} />
            </div>
            <p className="text-2xl font-bold text-gray-900">${totalRent}</p>
            <p className="text-sm text-green-600">Monthly</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setShowAddProperty(true)}
              className="bg-blue-500 text-white rounded-xl p-4 flex flex-col items-center"
            >
              <Plus size={24} className="mb-2" />
              <span className="text-sm font-medium">Add Property</span>
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className="bg-orange-500 text-white rounded-xl p-4 flex flex-col items-center"
            >
              <Bell size={24} className="mb-2" />
              <span className="text-sm font-medium">View Alerts</span>
            </button>
          </div>
        </div>

        {/* Properties List */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">My Properties</h2>
            <span className="text-sm text-blue-500 font-medium">
              {userProperties.filter(p => p.status === 'paid').length} Paid
            </span>
          </div>

          <div className="space-y-4">
            {userProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <img
                      src={property.image}
                      alt={property.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="font-medium text-gray-900">{property.name}</h3>
                      <p className="text-sm text-gray-600">${property.rentAmount}/month</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    property.status === 'paid' ? 'bg-green-100 text-green-800' :
                    property.status === 'overdue' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {property.status === 'paid' ? 'Paid' : 
                     property.status === 'overdue' ? 'Overdue' : 'Unpaid'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin size={16} />
                    <span>{property.city}</span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedProperty(property.id)}
                      className="p-2 bg-blue-100 text-blue-600 rounded-lg"
                    >
                      <Eye size={16} />
                    </button>
                    <button className="p-2 bg-green-100 text-green-600 rounded-lg">
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => deleteProperty(property.id)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent History */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Payment History</h2>
          <div className="bg-white rounded-xl p-4">
            <div className="space-y-4">
              {userPayments.slice(0, 3).map((payment) => {
                const property = properties.find(p => p.id === payment.propertyId);
                return (
                  <div key={payment.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        payment.status === 'paid' ? 'bg-green-500' : 
                        payment.status === 'overdue' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}></div>
                      <div>
                        <p className="font-medium text-gray-900">{property?.name}</p>
                        <p className="text-sm text-gray-600">{payment.date}</p>
                      </div>
                    </div>
                    <span className="font-medium text-gray-900">${payment.amount}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyOwnerDashboard;