import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Settings as SettingsComponent } from '../Settings';
import PropertySearch from '../PropertySearch';
import { 
  Home, 
  DollarSign, 
  Calendar,
  Bell,
  CreditCard,
  MapPin,
  Bed,
  Bath,
  Square,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

interface TenantDashboardProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TenantDashboard: React.FC<TenantDashboardProps> = ({ activeTab, setActiveTab }) => {
  const { user } = useAuth();
  const { properties, payments, notifications, addPayment } = useData();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<string>('');
  const [showPropertySearch, setShowPropertySearch] = useState(false);

  const tenantProperties = properties.filter(p => p.tenantId === user?.id);
  const tenantPayments = payments.filter(p => p.tenantId === user?.id);
  const tenantNotifications = notifications.filter(n => n.userId === user?.id);

  const totalRent = tenantProperties.reduce((sum, p) => sum + p.rentAmount, 0);
  const overdueAmount = tenantProperties
    .filter(p => p.status === 'overdue')
    .reduce((sum, p) => sum + p.rentAmount, 0);

  const handlePayment = () => {
    if (selectedProperty) {
      const property = properties.find(p => p.id === selectedProperty);
      if (property) {
        addPayment({
          propertyId: property.id,
          amount: property.rentAmount,
          date: new Date().toISOString().split('T')[0],
          status: 'paid',
          method: 'Credit Card',
          tenantId: user?.id || ''
        });
        setShowPaymentModal(false);
        setSelectedProperty('');
      }
    }
  };

  if (activeTab === 'settings') {
    return <SettingsComponent />;
  }

  if (showPropertySearch) {
    return <PropertySearch onBack={() => setShowPropertySearch(false)} />;
  }

  if (activeTab === 'notifications') {
    return (
      <div className="min-h-screen bg-gray-50 p-4 pb-20">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-bold">Notifications</h1>
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {tenantNotifications.filter(n => !n.read).length}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {tenantNotifications.map((notification) => (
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

  if (activeTab === 'properties') {
    return (
      <div className="min-h-screen bg-gray-50 p-4 pb-20">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-bold">Properties</h1>
            <button
              onClick={() => setShowPropertySearch(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm"
            >
              Find Properties
            </button>
          </div>

          {tenantProperties.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center">
              <Home className="mx-auto mb-4 text-gray-400" size={48} />
              <h2 className="text-lg font-medium text-gray-900 mb-2">No property listed</h2>
              <p className="text-gray-600 mb-4">You haven't rented any property yet.</p>
              <button
                onClick={() => setShowPropertySearch(true)}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg"
              >
                Search Properties
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {tenantProperties.map((property) => (
                <div key={property.id} className="bg-white rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <img
                        src={property.image}
                        alt={property.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900">{property.name}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin size={14} />
                          <span>{property.address}</span>
                        </div>
                        <p className="text-lg font-bold text-blue-600">${property.rentAmount}/month</p>
                      </div>
                    </div>
                    <div className="text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        property.status === 'paid' ? 'bg-green-100 text-green-800' :
                        property.status === 'overdue' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {property.status === 'paid' ? 'Paid' : 
                         property.status === 'overdue' ? 'Overdue' : 'Unpaid'}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Bed size={16} />
                      <span>{property.bedrooms} bed</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Bath size={16} />
                      <span>{property.bathrooms} bath</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Square size={16} />
                      <span>{property.area} sqft</span>
                    </div>
                  </div>

                  {property.status !== 'paid' && (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          setSelectedProperty(property.id);
                          setShowPaymentModal(true);
                        }}
                        className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg text-sm font-medium"
                      >
                        Pay Rent
                      </button>
                      {property.status === 'overdue' && (
                        <div className="flex items-center text-red-600">
                          <AlertCircle size={16} />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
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
              <p className="text-sm text-gray-600">Good morning!</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-green-600">${totalRent}</p>
            <p className="text-sm text-gray-600">Monthly Rent</p>
          </div>
        </div>

        {/* Alert for overdue payments */}
        {overdueAmount > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <div className="flex items-center space-x-2">
              <AlertCircle className="text-red-500" size={20} />
              <div>
                <h3 className="font-medium text-red-800">Payment Overdue</h3>
                <p className="text-sm text-red-600">You have ${overdueAmount} in overdue payments</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Properties</span>
              <Home className="text-blue-500" size={20} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{tenantProperties.length}</p>
            <p className="text-sm text-blue-600">Rented</p>
          </div>
          
          <div className="bg-white rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Next Payment</span>
              <Calendar className="text-orange-500" size={20} />
            </div>
            <p className="text-lg font-bold text-gray-900">Feb 1</p>
            <p className="text-sm text-orange-600">Due in 3 days</p>
          </div>
        </div>

        {/* My Properties */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">My Properties</h2>
            <button
              onClick={() => setActiveTab('properties')}
              className="text-blue-500 text-sm font-medium"
            >
              View All
            </button>
          </div>

          {tenantProperties.length === 0 ? (
            <div className="bg-white rounded-xl p-6 text-center">
              <Home className="mx-auto mb-3 text-gray-400" size={40} />
              <p className="text-gray-600 mb-3">No properties rented yet</p>
              <button
                onClick={() => setShowPropertySearch(true)}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm"
              >
                Find Properties
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {tenantProperties.slice(0, 2).map((property) => (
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

                  {property.status !== 'paid' && (
                    <button
                      onClick={() => {
                        setSelectedProperty(property.id);
                        setShowPaymentModal(true);
                      }}
                      className="w-full bg-blue-500 text-white py-2 rounded-lg text-sm font-medium"
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Payments */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Recent Payments</h2>
          <div className="bg-white rounded-xl p-4">
            {tenantPayments.length === 0 ? (
              <p className="text-center text-gray-600 py-4">No payment history</p>
            ) : (
              <div className="space-y-4">
                {tenantPayments.slice(0, 3).map((payment) => {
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
            )}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm">
            <h3 className="text-lg font-bold mb-4">Confirm Payment</h3>
            {selectedProperty && (
              <div className="mb-6">
                {(() => {
                  const property = properties.find(p => p.id === selectedProperty);
                  return property ? (
                    <div>
                      <p className="text-gray-600 mb-2">You're about to confirm rent payment:</p>
                      <div className="bg-gray-50 rounded-lg p-3 mb-4">
                        <p className="font-medium">{property.name}</p>
                        <p className="text-sm text-gray-600">{property.address}</p>
                        <p className="text-lg font-bold text-blue-600 mt-2">${property.rentAmount}</p>
                      </div>
                      <p className="text-sm text-gray-600">
                        A checkout request will be sent to the property management.
                      </p>
                    </div>
                  ) : null;
                })()}
              </div>
            )}
            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setShowPaymentModal(false);
                  setSelectedProperty('');
                }}
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handlePayment}
                className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TenantDashboard;