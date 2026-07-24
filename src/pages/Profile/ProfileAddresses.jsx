import React, { useState } from 'react';
import { showToast } from '../../utils/toast';

export default function ProfileAddresses() {
  const [address, setAddress] = useState({
    name: 'Ravinder',
    street: 'Home Address',
    city: 'Alwar',
    state: 'Rajasthan',
    pincode: '301001',
    phone: '9876543210'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...address });

  const handleSave = (e) => {
    e.preventDefault();
    setAddress({ ...formData });
    setIsEditing(false);
    showToast.success('Saved address updated successfully!');
  };

  return (
    <div>
      <h2 className="text-xl font-serif font-bold text-primary mb-2">Saved Addresses</h2>
      <p className="text-xs text-gray-500 mb-6 font-medium">Manage your shipping and billing address records.</p>

      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-4 max-w-md">
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Recipient Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Street Address</label>
            <input
              type="text"
              value={formData.street}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">City</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">State</label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Pincode</label>
              <input
                type="text"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Phone</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
                required
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary py-2 px-6 text-xs font-semibold cursor-pointer">
              Save Address
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="border border-border text-primary py-2 px-6 text-xs font-semibold rounded-lg cursor-pointer hover:bg-gray-50 bg-white"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="border border-border rounded-xl p-5 max-w-sm hover:shadow-xs transition-shadow bg-light-gray relative">
          <span className="absolute top-4 right-4 bg-primary text-white text-[9px] uppercase font-black px-2 py-0.5 rounded">
            Default
          </span>
          <div className="font-sans space-y-2 text-xs">
            <h3 className="font-bold text-sm text-primary mb-1">🏠 Home Address</h3>
            <p className="font-semibold text-primary">{address.name}</p>
            <p className="text-gray-500">{address.street}</p>
            <p className="text-gray-500">{address.city}, {address.state} - {address.pincode}</p>
            <p className="text-gray-400 mt-2">Phone: {address.phone}</p>
            <div className="pt-3 border-t border-border mt-3">
              <button
                onClick={() => {
                  setFormData({ ...address });
                  setIsEditing(true);
                }}
                className="text-xs text-accent hover:underline font-bold uppercase cursor-pointer"
              >
                Edit Address
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
