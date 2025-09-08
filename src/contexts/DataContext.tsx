import React, { createContext, useContext, useState } from 'react';

export interface Property {
  id: string;
  name: string;
  address: string;
  rentAmount: number;
  status: 'paid' | 'unpaid' | 'overdue';
  dueDate: string;
  tenantId?: string;
  ownerId: string;
  image: string;
  country: string;
  city: string;
  district: string;
  propertyType: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  tenantInfo?: {
    name: string;
    phone: string;
    email: string;
  };
}

export interface Payment {
  id: string;
  propertyId: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
  method: string;
  tenantId: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'payment' | 'maintenance' | 'general';
  read: boolean;
  userId: string;
}

export interface MaintenanceRequest {
  id: string;
  propertyId: string;
  tenantId: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  date: string;
  priority: 'low' | 'medium' | 'high';
}

interface DataContextType {
  properties: Property[];
  payments: Payment[];
  notifications: Notification[];
  maintenanceRequests: MaintenanceRequest[];
  addProperty: (property: Omit<Property, 'id'>) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  addPayment: (payment: Omit<Payment, 'id'>) => void;
  addMaintenanceRequest: (request: Omit<MaintenanceRequest, 'id'>) => void;
  updateMaintenanceRequest: (id: string, updates: Partial<MaintenanceRequest>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock data
const initialProperties: Property[] = [
  {
    id: '1',
    name: 'Sunset Apartments',
    address: '123 Sunset Blvd, Los Angeles, CA',
    rentAmount: 1400,
    status: 'paid',
    dueDate: '2024-02-01',
    ownerId: '1',
    tenantId: '2',
    image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=400',
    country: 'USA',
    city: 'Los Angeles',
    district: 'Hollywood',
    propertyType: 'Apartment',
    bedrooms: 2,
    bathrooms: 2,
    area: 850,
    tenantInfo: {
      name: 'Sarah Johnson',
      phone: '+1234567891',
      email: 'tenant@demo.com'
    }
  },
  {
    id: '2',
    name: 'Downtown Loft',
    address: '456 Main St, New York, NY',
    rentAmount: 2100,
    status: 'overdue',
    dueDate: '2024-01-15',
    ownerId: '1',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400',
    country: 'USA',
    city: 'New York',
    district: 'Manhattan',
    propertyType: 'Loft',
    bedrooms: 1,
    bathrooms: 1,
    area: 600
  },
  {
    id: '3',
    name: 'Garden View Villa',
    address: '789 Garden Ave, Miami, FL',
    rentAmount: 1800,
    status: 'unpaid',
    dueDate: '2024-02-05',
    ownerId: '1',
    tenantId: '2',
    image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=400',
    country: 'USA',
    city: 'Miami',
    district: 'South Beach',
    propertyType: 'Villa',
    bedrooms: 3,
    bathrooms: 2,
    area: 1200
  }
];

const initialPayments: Payment[] = [
  {
    id: '1',
    propertyId: '1',
    amount: 1400,
    date: '2024-01-01',
    status: 'paid',
    method: 'Bank Transfer',
    tenantId: '2'
  },
  {
    id: '2',
    propertyId: '2',
    amount: 2100,
    date: '2024-01-15',
    status: 'overdue',
    method: 'Credit Card',
    tenantId: '2'
  }
];

const initialNotifications: Notification[] = [
  {
    id: '1',
    title: 'Rent Payment Due',
    message: 'Your rent payment for Downtown Loft is due in 3 days.',
    date: '2024-01-28',
    type: 'payment',
    read: false,
    userId: '2'
  },
  {
    id: '2',
    title: 'Maintenance Completed',
    message: 'The plumbing repair in Sunset Apartments has been completed.',
    date: '2024-01-27',
    type: 'maintenance',
    read: false,
    userId: '1'
  }
];

const initialMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: '1',
    propertyId: '1',
    tenantId: '2',
    title: 'Leaky Faucet',
    description: 'The kitchen faucet is leaking water.',
    status: 'pending',
    date: '2024-01-25',
    priority: 'medium'
  }
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [payments, setPayments] = useState<Payment[]>(initialPayments);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [maintenanceRequests, setMaintenanceRequests] = useState<MaintenanceRequest[]>(initialMaintenanceRequests);

  const addProperty = (property: Omit<Property, 'id'>) => {
    const newProperty = {
      ...property,
      id: Date.now().toString()
    };
    setProperties(prev => [...prev, newProperty]);
  };

  const updateProperty = (id: string, propertyUpdates: Partial<Property>) => {
    setProperties(prev =>
      prev.map(property =>
        property.id === id ? { ...property, ...propertyUpdates } : property
      )
    );
  };

  const deleteProperty = (id: string) => {
    setProperties(prev => prev.filter(property => property.id !== id));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const addPayment = (payment: Omit<Payment, 'id'>) => {
    const newPayment = {
      ...payment,
      id: Date.now().toString()
    };
    setPayments(prev => [...prev, newPayment]);
  };

  const addMaintenanceRequest = (request: Omit<MaintenanceRequest, 'id'>) => {
    const newRequest = {
      ...request,
      id: Date.now().toString()
    };
    setMaintenanceRequests(prev => [...prev, newRequest]);
  };

  const updateMaintenanceRequest = (id: string, updates: Partial<MaintenanceRequest>) => {
    setMaintenanceRequests(prev =>
      prev.map(request =>
        request.id === id ? { ...request, ...updates } : request
      )
    );
  };

  return (
    <DataContext.Provider value={{
      properties,
      payments,
      notifications,
      maintenanceRequests,
      addProperty,
      updateProperty,
      deleteProperty,
      markNotificationAsRead,
      addPayment,
      addMaintenanceRequest,
      updateMaintenanceRequest
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};