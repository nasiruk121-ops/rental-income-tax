import React, { useState } from "react";

interface PropertyCheckInFormProps {
  onBack: () => void;
}

const PropertyCheckInForm: React.FC<PropertyCheckInFormProps> = ({ onBack }) => {
  const [form, setForm] = useState({
    country: "",
    state: "",
    city: "",
    location: "",
    tenantId: "",
    roomId: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Check-in submitted:", form);
    // TODO: call API or save to context
    onBack();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-[#dbeaff] px-4 pt-5 pb-3 text-center">
          <h1 className="text-xl font-bold">Property</h1>
        </div>

        {/* Form */}
        <div className="bg-white shadow rounded-lg p-4 mt-4">
          <div className="flex mb-4">
            <button className="flex-1 bg-blue-600 text-white py-2 rounded-l font-semibold text-sm">
              Location
            </button>
            <button className="flex-1 bg-gray-200 text-gray-600 py-2 rounded-r font-semibold text-sm">
              RENT Cost
            </button>
          </div>

          <div className="space-y-3">
            <label className="block">
              <span className="font-semibold">
                Country <span className="text-red-500">*</span>
              </span>
              <input
                name="country"
                value={form.country}
                onChange={handleChange}
                className="w-full border border-blue-400 rounded px-2 py-1 mt-1"
              />
            </label>

            <label className="block">
              <span className="font-semibold">
                County/state/department <span className="text-red-500">*</span>
              </span>
              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                className="w-full border border-blue-400 rounded px-2 py-1 mt-1"
              />
            </label>

            <label className="block">
              <span className="font-semibold">
                City <span className="text-red-500">*</span>
              </span>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                className="w-full border border-blue-400 rounded px-2 py-1 mt-1"
              />
            </label>

            <label className="block">
              <span className="font-semibold">
                Detailed location <span className="text-red-500">*</span>
              </span>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                className="w-full border border-blue-400 rounded px-2 py-1 mt-1"
              />
            </label>

            <label className="block">
              <span className="font-semibold">
                Tenant ID <span className="text-red-500">*</span>
              </span>
              <input
                name="tenantId"
                value={form.tenantId}
                onChange={handleChange}
                className="w-full border border-blue-400 rounded px-2 py-1 mt-1"
              />
            </label>

            <label className="block">
              <span className="font-semibold">
                Room ID <span className="text-red-500">*</span>
              </span>
              <input
                name="roomId"
                value={form.roomId}
                onChange={handleChange}
                className="w-full border border-blue-400 rounded px-2 py-1 mt-1"
              />
            </label>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full mt-5 bg-blue-600 text-white font-bold py-2 rounded"
          >
            check in
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCheckInForm;
