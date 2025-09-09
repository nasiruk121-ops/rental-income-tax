import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Settings as SettingsComponent } from '../Settings';
import PropertySearch from '../PropertySearch';
import PropertyCheckInForm from "../PropertyCheckInForm";

import {
  Home,
  Calendar,
  MapPin,
  Bed,
  Bath,
  Square,
  AlertCircle,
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

  // Confirm + Success dialogs
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Checkout confirm modal
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutPropertyId, setCheckoutPropertyId] = useState<string | null>(null);


  const [detailProperty, setDetailProperty] = useState<any | null>(null);

  const [isCheckoutPending, setIsCheckoutPending] = useState(false);
  const [isCheckoutCompleted, setIsCheckoutCompleted] = useState(false);

  const [showCheckInForm, setShowCheckInForm] = useState(false);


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

    setShowConfirm(false);   // close gray confirm
    setShowSuccess(true);    // show green success
    setSelectedProperty('');
  };

    const handleCheckoutOK = () => {
    console.log("Checkout confirmed for:", checkoutPropertyId);
    // TODO: send API call to notify owner here
    setShowCheckout(false);
    setCheckoutPropertyId(null);

    // mark property as pending checkout
    setIsCheckoutPending(true);

  // after some flow (e.g., approval done), mark as completed
  // You can set this immediately for testing:
  // setIsCheckoutCompleted(true);
  };

  if (activeTab === 'settings') return <SettingsComponent />;

  if (showPropertySearch) {
    return <PropertySearch onBack={() => setShowPropertySearch(false)} />;
  }

if (activeTab === 'notifications') {
  return (
    <div className="min-h-screen bg-gray-50 p-0 pb-20">
      <div className="max-w-md mx-auto overflow-hidden">
        {/* ---- HEADER ---- */}
        <div className="bg-[#dbeaff] px-4 pt-5 pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-red-600 ring-2 ring-black/10" />
              <span className="text-sm font-semibold text-blue-700">username</span>
            </div>
            <div className="relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-6 h-6 text-yellow-400 fill-current"
              >
                <path d="M12 2a7 7 0 00-7 7v3.586L3.293 14.293A1 1 0 004 16h16a1 1 0 00.707-1.707L19 12.586V9a7 7 0 00-7-7zM12 22a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {tenantNotifications.filter(n => !n.read).length}
              </span>
            </div>
          </div>

          <div className="mt-2">
            <h1 className="text-lg font-bold">Notifications</h1>
            <p className="text-[11px] text-gray-500">Tenant</p>
          </div>
        </div>

        {/* ---- BODY ---- */}
        <div className="bg-white divide-y divide-gray-200">
          {tenantNotifications.map((n) => {
            let style = "px-4 py-3 text-sm font-medium";
            if (n.type === "success") {
              style += " bg-[#e0e7ff] text-gray-900"; // light purple
            } else if (n.type === "warning") {
              style += " bg-red-200 text-red-900"; // red alert
            } else if (n.type === "info") {
              style += " bg-gray-200 text-blue-600"; // blue clickable
            } else {
              style += " bg-white text-gray-800";
            }

            return (
              <div key={n.id} className={style}>
                {n.message}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


if (activeTab === 'properties') {
  if (showCheckInForm) {
  return <PropertyCheckInForm onBack={() => setShowCheckInForm(false)} />;
}

  // If checkout is fully completed → show empty state screen
  if (isCheckoutCompleted) {
    return (
      <div className="min-h-screen bg-gray-50 p-0 pb-20">
        <div className="max-w-md mx-auto overflow-hidden">
          {/* Header */}
          <div className="bg-[#dbeaff] px-4 pt-4 pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-red-600 ring-2 ring-black/10" />
                <span className="text-sm font-semibold text-blue-700">username</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-6 h-6 text-yellow-400 fill-current"
                  >
                    <path d="M12 2a7 7 0 00-7 7v3.586L3.293 14.293A1 1 0 004 16h16a1 1 0 00.707-1.707L19 12.586V9a7 7 0 00-7-7zM12 22a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                  </svg>
                  <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] leading-none rounded-full w-4 h-4 flex items-center justify-center">
                    1
                  </span>
                </div>
                <span className="text-2xl font-extrabold text-blue-600 leading-none">00</span>
              </div>
            </div>

            <div className="relative mt-3">
              <h1 className="text-center text-lg font-bold">Property</h1>
              <button
                className="absolute right-0 -top-1 inline-flex items-center gap-2 bg-blue-600 text-white text-[11px] px-3 py-1.5 rounded-full shadow"
                onClick={() => setShowCheckInForm(true)}
              >
                <span className="w-3 h-3 rounded-full bg-white" />
                check in newroom
              </button>
            </div>
          </div>

          {/* Empty content */}
          <div className="bg-white">
            <div className="px-4 py-14 text-center">
              <p className="text-gray-700 font-medium">No property listed</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  // Pick the property to show (first tenant property)
  const p = tenantProperties[0];

  // helpers + safe fallbacks to match the mock
  const pad2 = (n: number | string) => String(n ?? '').padStart(2, '0');
  const unitNo = pad2(p?.unitNo ?? 7);
  const rent = p?.rentAmount ?? 7000;
  const paymentDay = p?.paymentDay ?? 5;                   // “05th /month”
  const tenantMasked = user?.id
    ? `${user.id.slice(0, 2)}xx${user.id.slice(-4)}`
    : '11xx09811';
  const statusText = (p?.status ?? 'paid') === 'paid' ? 'Paid' : 'Unpaid';
  const country = p?.country ?? 'Benin Republic';
  const state = p?.state ?? 'Litoral';
  const city = p?.city ?? 'Cotonou';
  const address = p?.address ?? 'Sainte RITA, Maison X, 274 CC';
  const propertyId = p?.id ?? '0112289220';

  return (
    <div className="min-h-screen bg-gray-50 p-0 pb-20">
      <div className="max-w-md mx-auto overflow-hidden">

        {/* Header strip */}
        <div className="bg-[#dbeaff] px-4 pt-5 pb-3">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-lg font-bold leading-tight">Property</h1>
              <p className="text-[11px] text-gray-500 -mt-1">Tenant</p>
            </div>
            <div className="text-3xl font-extrabold text-blue-600">{unitNo}</div>
          </div>

          {/* right-aligned pill */}
          <div className="mt-3 text-right">
            <button
              className="inline-flex items-center gap-2 bg-blue-600 text-white text-xs px-3 py-1.5 rounded-full shadow"
              onClick={() => {/* check-in flow */}}
            >
              <span className="w-3 h-3 rounded-full bg-white" />
              check in newroom
            </button>
          </div>
        </div>

        {/* Light content card */}
        <div className="bg-white px-3 py-3">
          <div className="bg-[#f5f6fb] rounded-lg px-4 py-4">
            {/* avatar + ID */}
            <div className="flex items-start justify-between mb-3">
              <div className="w-14 h-14 rounded-full border border-blue-300 bg-gradient-to-b from-blue-100 to-blue-400 shadow-inner" />
              <p className="text-[11px] font-semibold text-gray-700">ID: {propertyId}</p>
            </div>

            {/* details */}
            <div className="space-y-2 text-sm">
              <div className="flex items-baseline gap-2">
                <span className="font-semibold">Rent cost</span>
                <span className="text-3xl font-extrabold text-blue-600 leading-none">{rent}</span>
                <span className="font-bold text-sm">XOF</span>
              </div>

              <div className="flex gap-3">
                <span className="w-44 font-semibold">Rent payment date</span>
                <span className="text-blue-600 font-semibold">{pad2(paymentDay)}th /month</span>
              </div>

              <div className="flex gap-3">
                <span className="w-44 font-semibold">Tenant ID</span>
                <span className="text-blue-600 font-semibold">{tenantMasked}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="w-44 font-semibold">Current status</span>
                <span className="px-2 py-1 rounded-md text-xs font-semibold bg-green-200 text-green-800">
                  {statusText}
                </span>
                <button
                  className="px-2 py-1 rounded-md text-xs font-semibold bg-yellow-100 text-yellow-800"
                  onClick={() => {/* open history */}}
                >
                  History
                </button>
              </div>

              {/* address */}
              <div className="mt-2 text-[13px] leading-tight">
                <p>{country}</p>
                <p>{state}</p>
                <p>{city}</p>
                <p>{address}</p>
              </div>

              {/* checkout / pending */}
<div className="pt-3">
  {isCheckoutPending ? (
    <button
      disabled
      className="bg-yellow-400 text-white font-extrabold px-4 py-2 rounded"
    >
      check out pending
    </button>
  ) : (
    <button
      className="bg-red-600 text-white font-extrabold px-4 py-2 rounded"
      onClick={() => {
        setCheckoutPropertyId(propertyId);
        setShowCheckout(true);
      }}
    >
      check out
    </button>
  )}
</div>

            </div>
          </div>
        </div>
      </div>
      {/* ---- CHECKOUT MODAL (4) ---- */}
        {showCheckout && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setShowCheckout(false)}
          >
            <div
              className="w-[320px] rounded-md shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gray-300 px-5 py-6 rounded-t-md">
                <p className="text-[15px] font-bold text-gray-900 leading-snug">
                  You are about to checkout<br />of the property.
                </p>

                <div className="inline-block mt-2 bg-red-600 text-white text-sm font-extrabold rounded px-2 py-0.5">
                  {checkoutPropertyId ?? '0000085411'}
                </div>

                <p className="mt-2 text-[14px] font-semibold text-gray-900 leading-snug">
                  A checkout request&nbsp; will<br />be sent to the property<br />owner.
                </p>
              </div>

              <div className="flex">
                <button
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-bl-md"
                  onClick={handleCheckoutOK}
                >
                  OK
                </button>
                <button
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-br-md"
                  onClick={() => setShowCheckout(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
       </div>
  );
}
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="max-w-md mx-auto">
        {/* ---- HEADER ---- */}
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

        {/* ---- RENT COST CARD ---- */}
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

            {/* OPEN CONFIRM MODAL */}
            <button
              onClick={() => {
                const target =
                  tenantProperties.find(p => p.status !== 'paid') || tenantProperties[0];
                if (target) {
                  setSelectedProperty(target.id);
                  setShowConfirm(true);
                }
              }}
              className="bg-blue-600 text-white font-extrabold px-4 py-2 rounded shadow ml-3"
            >
              PAY NOW
            </button>
          </div>
        </div>

        {/* ---- UNPAID MONTHS STRIP + PILL ---- */}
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

      {/* ---- CONFIRM MODAL ---- */}
      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowConfirm(false)}
        >
          <div
            className="w-[320px] rounded-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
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

      {/* ---- SUCCESS MODAL (NEW) ---- */}
      {showSuccess && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowSuccess(false)}
        >
          <div
            className="w-[320px] rounded-md shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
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

export default TenantDashboard;
