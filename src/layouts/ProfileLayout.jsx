import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import {
  IoPersonOutline,
  IoBagCheckOutline,
  IoLocateOutline,
  IoLogOutOutline,
  IoGridOutline,
  IoHeartOutline,
  IoCartOutline,
  IoSettingsOutline
} from 'react-icons/io5';
import { showToast } from '../utils/toast';

export default function ProfileLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast.success('Logged out successfully');
    navigate('/');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/profile', icon: <IoGridOutline size={18} />, end: true },
    { label: 'My Orders', path: '/profile/orders', icon: <IoBagCheckOutline size={18} /> },
    { label: 'Wishlist', path: '/wishlist', icon: <IoHeartOutline size={18} />, external: true },
    { label: 'Cart', path: '/cart', icon: <IoCartOutline size={18} />, external: true },
    { label: 'Addresses', path: '/profile/addresses', icon: <IoLocateOutline size={18} /> },
    { label: 'Profile Details', path: '/profile/edit', icon: <IoPersonOutline size={18} /> },
    { label: 'Settings', path: '/profile/settings', icon: <IoSettingsOutline size={18} /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 pb-24 lg:pb-12 font-sans">
      <h1 className="text-3xl font-serif font-black text-primary mb-8 border-b border-border pb-4">
        Account Settings
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side: Sidebar */}
        <aside className="w-full lg:w-1/4">
          <div className="bg-[#F8F8F8] border border-border rounded-2xl p-6">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                alt={user?.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-accent"
              />
              <div className="text-left overflow-hidden">
                <h3 className="font-bold text-sm text-primary truncate">{user?.name || 'Ravinder'}</h3>
                <p className="text-[10px] text-gray-400 font-semibold truncate">{user?.email || 'ravinder@gmail.com'}</p>
              </div>
            </div>

            <nav className="space-y-1">
              {menuItems.map((item) => {
                if (item.external) {
                  return (
                    <NavLink
                      key={item.label}
                      to={item.path}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-primary hover:bg-gray-100 transition-colors"
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </NavLink>
                  );
                }
                return (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? 'bg-primary text-white shadow-md'
                          : 'text-primary hover:bg-gray-100'
                      }`
                    }
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 hover:text-red-800 transition-all duration-200 text-left cursor-pointer"
              >
                <IoLogOutOutline size={18} />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Right Side: Tab Contents */}
        <div className="flex-1 bg-white border border-border rounded-2xl p-6 md:p-8 min-h-[400px]">
          <Outlet />
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (Hidden on Desktop) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-border z-40 py-2 px-4 shadow-lg flex justify-around items-center font-sans pb-safe">
        <NavLink
          to="/profile"
          end
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 text-[9px] font-bold uppercase tracking-wider ${
              isActive ? 'text-accent' : 'text-primary'
            }`
          }
        >
          <IoGridOutline size={18} />
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/profile/orders"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 text-[9px] font-bold uppercase tracking-wider ${
              isActive ? 'text-accent' : 'text-primary'
            }`
          }
        >
          <IoBagCheckOutline size={18} />
          <span>Orders</span>
        </NavLink>
        <NavLink
          to="/wishlist"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 text-[9px] font-bold uppercase tracking-wider ${
              isActive ? 'text-accent' : 'text-primary'
            }`
          }
        >
          <IoHeartOutline size={18} />
          <span>Wishlist</span>
        </NavLink>
        <NavLink
          to="/profile/edit"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 text-[9px] font-bold uppercase tracking-wider ${
              isActive ? 'text-accent' : 'text-primary'
            }`
          }
        >
          <IoPersonOutline size={18} />
          <span>Profile</span>
        </NavLink>
      </div>
    </div>
  );
}
