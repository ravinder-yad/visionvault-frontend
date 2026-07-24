import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { IoCloseOutline } from 'react-icons/io5';

export default function MobileSidebar({ isOpen, onClose }) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/');
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop All', path: '/shop' },
    { label: 'Men', path: '/men' },
    { label: 'Women', path: '/women' },
    { label: 'Brands', path: '/brands' },
    { label: 'Sunglasses', path: '/shop?category=sunglasses' },
    { label: 'Computer Glasses', path: '/computer-glasses' },
    { label: 'Wishlist', path: '/wishlist' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative flex flex-col w-4/5 max-w-xs h-full bg-white shadow-xl z-10 transition-transform duration-300 transform translate-x-0 pt-6 px-6 font-sans">
        <div className="flex items-center justify-between pb-6 border-b border-border">
          <Link to="/" onClick={onClose} className="text-xl font-serif font-extrabold tracking-wider text-primary">
            VisionVault
          </Link>
          <button onClick={onClose} className="text-primary hover:text-accent cursor-pointer" aria-label="Close menu">
            <IoCloseOutline size={28} />
          </button>
        </div>

        {/* User Info (Header) */}
        {isAuthenticated && user && (
          <div className="flex items-center gap-3 py-6 border-b border-border">
            <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover border border-border" />
            <div>
              <p className="font-semibold text-primary text-sm">{user.name}</p>
              <Link to="/profile" onClick={onClose} className="text-xs text-accent hover:underline">
                View Profile
              </Link>
            </div>
          </div>
        )}

        {/* Links */}
        <div className="flex-1 overflow-y-auto py-6">
          <ul className="space-y-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.path}
                  onClick={onClose}
                  className="block text-md font-medium text-primary hover:text-accent transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}

            {isAuthenticated ? (
              <>
                <li>
                  <Link
                    to="/profile?tab=orders"
                    onClick={onClose}
                    className="block text-md font-medium text-primary hover:text-accent transition-colors duration-200"
                  >
                    My Orders
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left text-md font-medium text-red-600 hover:text-red-800 transition-colors duration-200 cursor-pointer"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li>
                <Link
                  to="/login"
                  onClick={onClose}
                  className="block text-md font-medium text-accent hover:underline transition-colors duration-200"
                >
                  Login / Register
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
