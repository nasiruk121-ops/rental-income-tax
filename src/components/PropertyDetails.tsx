import React, { useState } from 'react';
import { Property } from '../contexts/DataContext';
import { ArrowLeft, MapPin, Bed, Bath, Square, DollarSign, Calendar, User, Phone, Mail } from 'lucide-react';

interface PropertyDetailsProps {
  property: Property;
  onBack: () => void;
}

const PropertyDetails: React.FC<PropertyDetailsProps> = ({ property, onBack }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'tenant'>('details');

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="p-2 text-gray-600"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold">Property Details</h1>
          <div className="w-10"></div>
        </div>

        {/* Property Image */}
        <div className="bg-white rounded-xl overflow-hidden mb-6">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-48 object-cover"
          />
          
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-gray-900">{property.name}</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                property.status === 'paid' ? 'bg-green-100 text-green-800' :
                property.status === 'overdue' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {property.status === 'paid' ? 'Paid' : 
                 property.status === 'overdue' ? 'Overdue' : 'Unpaid'}
              </span>
            </div>
            
            <div className="flex items-center space-x-2 text-gray-600 mb-3">
              <MapPin size={16} />
              <span className="text-sm">{property.address}</span>
            </div>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                <Bed size={16} className="text-gray-500" />
                <span className="text-sm text-gray-600">{property.bedrooms} bed</span>
              </div>
              <div className="flex items-center space-x-1">
                <Bath size={16} className="text-gray-500" />
                <span className="text-sm text-gray-600">{property.bathrooms} bath</span>
              </div>
              <div className="flex items-center space-x-1">
                <Square size={16} className="text-gray-500" />
                <span className="text-sm text-gray-600">{property.area} sqft</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 mb-4">
              <DollarSign size={20} className="text-green-500" />
              <span className="text-2xl font-bold text-green-600">${property.rentAmount}</span>
              <span className="text-gray-600">/month</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Calendar size={16} className="text-orange-500" />
              <span className="text-sm text-gray-600">
                Payment due: {property.dueDate}
              </span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('details')}
              className={`flex-1 py-3 px-4 text-center font-medium ${
                activeTab === 'details' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600'
              }`}
            >
              Property Info
            </button>
            <button
              onClick={() => setActiveTab('tenant')}
              className={`flex-1 py-3 px-4 text-center font-medium ${
                activeTab === 'tenant' 
                  ? 'text-blue-600 border-b-2 border-blue-600' 
                  : 'text-gray-600'
              }`}
            >
              Tenant Info
            </button>
          </div>

          <div className="p-4">
            {activeTab === 'details' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">Property Type</h3>
                    <p className="text-gray-900">{property.propertyType}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">Area</h3>
                    <p className="text-gray-900">{property.area} sqft</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">Bedrooms</h3>
                    <p className="text-gray-900">{property.bedrooms}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">Bathrooms</h3>
                    <p className="text-gray-900">{property.bathrooms}</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-1">Location</h3>
                  <p className="text-gray-900">{property.city}, {property.country}</p>
                  <p className="text-sm text-gray-600">{property.district}</p>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-1">Full Address</h3>
                  <p className="text-gray-900">{property.address}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {property.tenantInfo ? (
                  <>
                    <div className="flex items-center space-x-3">
                      <User className="text-gray-500" size={20} />
                      <div>
                        <h3 className="font-medium text-gray-900">{property.tenantInfo.name}</h3>
                        <p className="text-sm text-gray-600">Tenant</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Phone className="text-gray-500" size={20} />
                      <div>
                        <p className="text-gray-900">{property.tenantInfo.phone}</p>
                        <p className="text-sm text-gray-600">Phone Number</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Mail className="text-gray-500" size={20} />
                      <div>
                        <p className="text-gray-900">{property.tenantInfo.email}</p>
                        <p className="text-sm text-gray-600">Email Address</p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <h4 className="font-medium text-gray-900 mb-2">Payment Status</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Current Status:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          property.status === 'paid' ? 'bg-green-100 text-green-800' :
                          property.status === 'overdue' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {property.status === 'paid' ? 'Paid' : 
                           property.status === 'overdue' ? 'Overdue' : 'Unpaid'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-gray-600">Due Date:</span>
                        <span className="text-gray-900">{property.dueDate}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <User className="mx-auto mb-3 text-gray-400" size={48} />
                    <h3 className="font-medium text-gray-900 mb-1">No Tenant Assigned</h3>
                    <p className="text-sm text-gray-600">This property is currently vacant</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;