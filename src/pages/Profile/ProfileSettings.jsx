import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import { showToast } from '../../utils/toast';

export default function ProfileSettings() {
  const { logout } = useAuth();
  const [notifications, setNotifications] = useState({
    orders: true,
    promo: false,
    newsletter: true
  });
  const [darkMode, setDarkMode] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const handlePasswordSubmit = async (data) => {
    if (data.newPassword !== data.confirmPassword) {
      showToast.error("New passwords do not match!");
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 600));
    showToast.success("Password changed successfully!");
    reset();
  };

  return (
    <div className="space-y-8 font-sans text-xs">
      {/* Password section */}
      <div>
        <h2 className="text-xl font-serif font-bold text-primary mb-2">Account Settings</h2>
        <p className="text-xs text-gray-500 mb-6 font-medium">Manage your security passwords and preference states.</p>
        
        <form onSubmit={handleSubmit(handlePasswordSubmit)} className="space-y-4 max-w-md">
          <h3 className="font-bold text-sm text-primary">Change Password</h3>
          <div>
            <label className="block text-[10px] font-semibold text-gray-500 mb-1">Current Password</label>
            <input
              type="password"
              {...register('currentPassword', { required: true })}
              className="w-full border border-border outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-gray-500 mb-1">New Password</label>
            <input
              type="password"
              {...register('newPassword', { required: true })}
              className="w-full border border-border outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold text-gray-500 mb-1">Confirm New Password</label>
            <input
              type="password"
              {...register('confirmPassword', { required: true })}
              className="w-full border border-border outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary py-2 px-6 font-semibold cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </div>

      <hr className="border-border" />

      {/* Preferences section */}
      <div className="max-w-md space-y-4">
        <h3 className="font-bold text-sm text-primary">Theme & Notifications</h3>
        
        {/* Simulated Dark Mode Toggle */}
        <div className="flex justify-between items-center p-3 border border-border rounded-xl bg-light-gray">
          <div>
            <p className="font-semibold text-primary">Dark Mode (Simulated)</p>
            <p className="text-[10px] text-gray-400">Toggle dark interfaces across the app session.</p>
          </div>
          <button
            onClick={() => {
              setDarkMode(!darkMode);
              showToast.info(`${!darkMode ? 'Dark' : 'Light'} mode theme toggled!`);
            }}
            className={`w-11 h-6 rounded-full transition-colors relative ${
              darkMode ? 'bg-accent' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all ${
                darkMode ? 'left-5.5' : 'left-0.5'
              }`}
            />
          </button>
        </div>

        {/* Notifications list */}
        <div className="space-y-2 p-3 border border-border rounded-xl">
          <p className="font-semibold text-primary mb-2">Notification Channels</p>
          <label className="flex items-center gap-2.5 py-1 cursor-pointer">
            <input
              type="checkbox"
              checked={notifications.orders}
              onChange={() => setNotifications({ ...notifications, orders: !notifications.orders })}
              className="accent-primary"
            />
            <span>Order placement and tracking status messages.</span>
          </label>
          <label className="flex items-center gap-2.5 py-1 cursor-pointer">
            <input
              type="checkbox"
              checked={notifications.promo}
              onChange={() => setNotifications({ ...notifications, promo: !notifications.promo })}
              className="accent-primary"
            />
            <span>Promotional coupons and personalized recommendations.</span>
          </label>
          <label className="flex items-center gap-2.5 py-1 cursor-pointer">
            <input
              type="checkbox"
              checked={notifications.newsletter}
              onChange={() => setNotifications({ ...notifications, newsletter: !notifications.newsletter })}
              className="accent-primary"
            />
            <span>Bi-weekly style digest blogs.</span>
          </label>
        </div>

        {/* Explicit Logout button */}
        <div className="pt-2">
          <button
            onClick={() => {
              logout();
              showToast.success('Logged out successfully');
            }}
            className="w-full border border-red-500 hover:bg-red-500 hover:text-white text-red-500 py-3 rounded-xl font-bold uppercase transition-colors cursor-pointer text-center"
          >
            Logout From All Sessions
          </button>
        </div>
      </div>
    </div>
  );
}
