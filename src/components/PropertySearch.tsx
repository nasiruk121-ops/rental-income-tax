import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { ArrowLeft, Search, MapPin, Bed, Bath, Square, DollarSign } from 'lucide-react';

interface PropertySearchProps {
  onBack: () => void;
}

const PropertySearch: React.FC<PropertySearchProps> = ({ onBack }) => {
  const { properties } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    priceRange: 'all',
    bedrooms: 'all',
    propertyType: 'all'
  });

  // Available properties (not rented)
  const availableProperties = properties.filter(p => !p.tenantId);
  
  const filteredProperties = availableProperties.filter(property => {
    const matchesSearch = property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPrice = selectedFilters.priceRange === 'all' ||
      (selectedFilters.priceRange === 'low' && property.rentAmount < 1500) ||
      (selectedFilters.priceRange === 'medium' && property.rentAmount >= 1500 && property.rentAmount <= 2000) ||
      (selectedFilters.priceRange === 'high' && property.rentAmount > 2000);
    
    const matchesBedrooms = selectedFilters.bedrooms === 'all' ||
      property.bedrooms.toString() === selectedFilters.bedrooms;
    
    const matchesType = selectedFilters.propertyType === 'all' ||
      property.propertyType.toLowerCase() === selectedFilters.propertyType.toLowerCase();
    
    return matchesSearch && matchesPrice && matchesBedrooms && matchesType;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="p-2 text-gray-600"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold">Find Properties</h1>
          <div className="w-10"></div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search properties, locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 mb-6">
          <h3 className="font-medium text-gray-900 mb-4">Filters</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
              <select
                value={selectedFilters.priceRange}
                onChange={(e) => setSelectedFilters({...selectedFilters, priceRange: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All Prices</option>
                <option value="low">Under $1,500</option>
                <option value="medium">$1,500 - $2,000</option>
                <option value="high">Over $2,000</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
              <select
                value={selectedFilters.bedrooms}
                onChange={(e) => setSelectedFilters({...selectedFilters, bedrooms: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              >
                <option value="all">Any</option>
                <option value="1">1 Bedroom</option>
                <option value="2">2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
              <select
                value={selectedFilters.propertyType}
                onChange={(e) => setSelectedFilters({...selectedFilters, propertyType: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
                <option value="loft">Loft</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <h3 className="font-medium text-gray-900">
            {filteredProperties.length} Properties Available
          </h3>
        </div>

        {/* Property List */}
        <div className="space-y-4">
          {filteredProperties.length === 0 ? (
            <div className="bg-white rounded-xl p-8 text-center">
              <Search className="mx-auto mb-4 text-gray-400" size={48} />
              <h3 className="font-medium text-gray-900 mb-2">No properties found</h3>
              <p className="text-gray-600">Try adjusting your search criteria</p>
            </div>
          ) : (
            filteredProperties.map((property) => (
              <div key={property.id} className="bg-white rounded-xl p-4">
                <div className="flex items-start space-x-4">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{property.name}</h3>
                    <div className="flex items-center space-x-1 text-sm text-gray-600 mb-2">
                      <MapPin size={12} />
                      <span>{property.city}, {property.district}</span>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Bed size={14} />
                        <span>{property.bedrooms}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Bath size={14} />
                        <span>{property.bathrooms}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Square size={14} />
                        <span>{property.area}ft²</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <DollarSign size={16} className="text-green-500" />
                        <span className="text-lg font-bold text-green-600">
                          ${property.rentAmount}
                        </span>
                        <span className="text-sm text-gray-600">/month</span>
                      </div>
                      <button className="bg-blue-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium">
                        Check In
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertySearch;