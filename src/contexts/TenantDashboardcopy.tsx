import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Settings as SettingsComponent } from '../Settings';
import PropertySearch from '../PropertySearch';
import {
  Home, Calendar, MapPin, Bed, Bath, Square, AlertCircle,
} from 'lucide-react';

interface TenantDashboardProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TenantDashboard: React.FC<TenantDashboardProps> = ({ activeTab, setActiveTab }) => {
  const { user } = useAuth();
  const { properties, payments, notifications, addPayment } = useData();

  const [selectedProperty, setSelectedProperty] = useState<string>('');
  const [showPropertySearch, setShowPropertySearch] = useState(false);

  // NEW: modals
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const tenantProperties = properties.filter(p => p.tenantId === user?.id);
  const tenantPayments = payments.filter(p => p.tenantId === user?.id);
  const tenantNotifications = notifications.filter(n => n.userId === user?.id);

  const overdueAmount = tenantProperties
    .filter(p => p.status === 'overdue')
    .reduce((sum, p) => sum + p.rentAmount, 0);

  const handlePayment = () => {
    if (!selectedProperty) return;
    const property = properties.find(p => p.id === selectedProperty);
    if (!property) return;

    addPayment({
      propertyId: property.id,
      amount: property.rentAmount,
      date: new Date().toISOString().split('T')[0],
      status: 'paid',
      method: 'Credit Card',
      tenantId: user?.id || '',
    });

    setShowConfirm(false);   // close confirm
    setShowSuccess(true);    // open success
    setSelectedProperty('');
  };

  if (activeTab === 'settings') return <SettingsComponent />;
  if (showPropertySearch) return <PropertySearch onBack={() => setShowPropertySearch(false)} />;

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
                className={`bg-white rounded-xl p-4 ${!notification.read ? 'border-l-4 border-blue-500' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{notification.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                    <p className="text-xs text-gray-400">{notification.date}</p>
                  </div>
                  <div
                    className={`w-3 h-3 rounded-full ${
                      notification.type === 'payment' ? 'bg-green-500'
                      : notification.type === 'maintenance' ? 'bg-orange-500'
                      : 'bg-blue-500'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

if (activeTab === 'properties') {
  // ---------------- DETAIL SCREEN ----------------
  if (detailProperty) {
    // small helpers
    const pad2 = (n: number | string) => String(n ?? '').padStart(2, '0');
    const unitNo = pad2(detailProperty.unitNo ?? 7);
    const rent = detailProperty.rentAmount ?? 7000;
    const payDay = detailProperty.paymentDay ?? 5; // 5th of each month by default
    const tenantIdMasked =
      (user?.id ? `${user.id.slice(0, 2)}xx${user.id.slice(-4)}` : '11xx09811');

    return (
      <div className="min-h-screen bg-gray-50 p-0 pb-20">
        <div className="max-w-md mx-auto overflow-hidden">

          {/* Top header strip */}
          <div className="bg-[#dbeaff] px-4 pt-5 pb-3">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-lg font-bold leading-tight">Property</h1>
                <p className="text-[11px] text-gray-500 -mt-1">Tenant</p>
              </div>
              <div className="text-3xl font-extrabold text-blue-600">{unitNo}</div>
            </div>

            <button
              className="mt-3 inline-flex items-center gap-2 bg-blue-600 text-white text-xs px-3 py-1.5 rounded-full shadow"
              onClick={() => {/* implement your check-in flow here */}}
            >
              <span className="w-3 h-3 rounded-full bg-white" />
              check in newroom
            </button>
          </div>

          {/* Light body area */}
          <div className="bg-white px-3 py-3">
            <div className="bg-[#f5f6fb] rounded-lg px-4 py-4">
              {/* Top row: avatar + ID */}
              <div className="flex items-start justify-between mb-3">
                <div className="w-14 h-14 rounded-full border border-blue-300 bg-gradient-to-b from-blue-100 to-blue-400 shadow-inner" />
                <p className="text-[11px] font-semibold text-gray-700">ID: {detailProperty.id ?? '0112289220'}</p>
              </div>

              {/* Content grid */}
              <div className="space-y-2 text-sm">
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold">Rent cost</span>
                  <span className="text-3xl font-extrabold text-blue-600 leading-none">{rent}</span>
                  <span className="font-bold text-sm">XOF</span>
                </div>

                <div className="flex gap-3">
                  <span className="w-40 font-semibold">Rent payment date</span>
                  <span className="text-blue-600 font-semibold">{pad2(payDay)}th /month</span>
                </div>

                <div className="flex gap-3">
                  <span className="w-40 font-semibold">Tenant ID</span>
                  <span className="text-blue-600 font-semibold">{tenantIdMasked}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-40 font-semibold">Current status</span>
                  <span className="px-2 py-1 rounded-md text-xs font-semibold bg-green-200 text-green-800">
                    {detailProperty.status === 'paid' ? 'Paid' : 'Unpaid'}
                  </span>
                  <button
                    className="px-2 py-1 rounded-md text-xs font-semibold bg-yellow-100 text-yellow-800"
                    onClick={() => {/* open history view */}}
                  >
                    History
                  </button>
                </div>

                {/* Address block (multi-line) */}
                <div className="mt-2 text-[13px] leading-tight">
                  <p>{detailProperty.country || 'Benin Republic'}</p>
                  <p>{detailProperty.state || 'Litoral'}</p>
                  <p>{detailProperty.city || 'Cotonou'}</p>
                  <p>{detailProperty.address || 'Sainte RITA, Maison X, 274 CC'}</p>
                </div>

                {/* Checkout button */}
                <div className="pt-3">
                  <button
                    className="bg-red-600 text-white font-extrabold px-4 py-2 rounded"
                    onClick={() => {/* implement check-out flow */}}
                  >
                    check out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- LIST SCREEN ----------------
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
              <button
                key={property.id}
                className="bg-white rounded-xl p-4 w-full text-left hover:ring-1 hover:ring-blue-200 transition"
                onClick={() => setDetailProperty(property)}   // OPEN DETAIL
              >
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
                      <p className="text-lg font-bold text-blue-600">
                        {property.rentAmount} XOF/month
                      </p>
                    </div>
                  </div>
                  <div className="text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        property.status === 'paid'
                          ? 'bg-green-100 text-green-800'
                          : property.status === 'overdue'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {property.status === 'paid'
                        ? 'Paid'
                        : property.status === 'overdue'
                        ? 'Overdue'
                        : 'Unpaid'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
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
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-md mx-auto">
        {/* HEADER */}
        <div className="bg-[#dff0ff] px-4 pt-4 pb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-full" />
              </div>
              <h1 className="text-lg font-semibold text-blue-700">username</h1>
            </div>
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                   className="w-7 h-7 text-yellow-400 fill-current">
                <path d="M12 2a7 7 0 00-7 7v3.586L3.293 14.293A1 1 0 004 16h16a1 1 0 00.707-1.707L19 12.586V9a7 7 0 00-7-7zM12 22a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">1</span>
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-bold text-black">Dashboard</h2>
            <p className="text-xs text-gray-500">Tenant</p>
          </div>
        </div>

        <div className="h-4 bg-white" />

        {/* RENT COST CARD */}
        <div className="bg-[#eef5fd] px-4 py-5">
          <div className="flex items-baseline justify-center gap-2 mb-4">
            <span className="text-sm font-semibold">Rent cost:</span>
            <span className="text-4xl font-extrabold leading-none">7000</span>
            <span className="text-sm font-extrabold">XOF</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="text-sm">
              <div className="grid grid-cols-[90px_auto_auto] gap-x-3 gap-y-1">
                <span className="font-semibold">Month:</span>
                <span className="text-blue-600 font-semibold">August</span>
                <span className="text-gray-800">Current</span>

                <span className="font-semibold">Year:</span>
                <span className="text-blue-600 font-semibold">2025</span>
                <span />

                <span className="font-semibold">Property ID:</span>
                <span className="text-blue-600 font-semibold col-span-2">2222088503394</span>

                <span className="font-semibold">Due date:</span>
                <span className="text-blue-600 font-semibold col-span-2">08/05/2025</span>

                <span className="font-semibold">Late days:</span>
                <span className="text-red-600 font-semibold">0</span>
                <span className="text-[10px] uppercase text-gray-500 tracking-wide">xof</span>

                <span className="font-semibold">Penalty:</span>
                <span className="text-red-600 font-semibold">0</span>
                <span className="text-[10px] uppercase text-gray-500 tracking-wide">xof</span>

                <span className="font-semibold">Total due</span>
                <span className="text-red-600 font-extrabold">7000</span>
                <span className="text-[10px] uppercase text-gray-500 tracking-wide">xof</span>
              </div>
            </div>

            {/* OPEN CONFIRM MODAL FROM DASHBOARD */}
            <button
              onClick={() => {
                const target = tenantProperties.find(p => p.status !== 'paid') || tenantProperties[0];
                if (target) { setSelectedProperty(target.id); setShowConfirm(true); }
              }}
              className="bg-blue-600 text-white font-extrabold px-4 py-2 rounded shadow ml-3"
            >
              PAY NOW
            </button>
          </div>
        </div>

        {/* UNPAID STRIP + PILL */}
        <div className="px-4 mt-3">
          <div className="flex items-center gap-3">
            <div className="h-1 bg-blue-600 flex-1 rounded" />
            <p className="text-red-500 font-semibold">Unpaid months</p>
            <div className="h-1 bg-blue-600 flex-1 rounded" />
          </div>
        </div>

        <div className="px-4 mt-2">
          <div className="bg-red-200 rounded-md px-3 py-2 inline-flex items-center gap-4">
            <div className="text-center">
              <p className="text-[11px] text-gray-800">Unpaid</p>
              <p className="text-lg font-extrabold">00</p>
            </div>
            <div className="h-7 w-[3px] bg-black" />
            <div className="text-center">
              <p className="text-[11px] text-gray-800">Amount</p>
              <p className="text-lg font-extrabold">00000</p>
            </div>
          </div>
        </div>

        <div className="px-4 mt-3">
          <div className="bg-[#eef5fd] text-blue-600 rounded-lg p-6 text-center">
            You have no unpaid!
          </div>
        </div>
      </div>

      {/* CONFIRM MODAL */}
      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowConfirm(false)}
        >
          <div className="w-[320px] rounded-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="bg-gray-300 px-5 py-8 rounded-t-md text-center">
              <p className="text-red-600 font-extrabold leading-tight text-[18px]">
                You are&nbsp; about to confirm<br />
                that your rent has been paid.
              </p>
            </div>
            <div className="flex">
              <button
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-bl-md"
                onClick={handlePayment}
              >
                confirm
              </button>
              <button
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-br-md"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowSuccess(false)}
        >
          <div className="w-[320px] rounded-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="bg-gray-300 px-5 py-10 rounded-t-md text-center">
              <p className="text-green-700 font-extrabold text-[18px] leading-snug">
                Congratulations !<br />
                Your rent is marked paid.
              </p>
            </div>
            <button
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-b-md"
              onClick={() => setShowSuccess(false)}
            >
              ok
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TenantDashboardcopy;
