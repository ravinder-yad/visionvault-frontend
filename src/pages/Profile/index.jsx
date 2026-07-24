import React from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { products } from '../../data/products';
import formatCurrency from '../../utils/formatCurrency';
import { IoArrowForwardOutline, IoBagCheckOutline, IoHeartOutline, IoCartOutline, IoStarOutline, IoSettingsOutline, IoLocateOutline, IoCreateOutline } from 'react-icons/io5';

export default function Profile() {
  const { user } = useAuth();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();

  // Pick some items from the catalog for demo sliders
  const mockWishlistProducts = wishlistItems.length > 0 ? wishlistItems.slice(0, 4) : products.slice(10, 14);
  const mockRecentlyViewed = products.slice(40, 44);

  return (
    <div className="space-y-8 font-sans text-xs">
      
      {/* 1. Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-slate-800 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-md">
        <div className="space-y-2">
          <p className="text-gray-400 font-medium tracking-wide uppercase text-[10px]">Hello,</p>
          <h2 className="text-2xl md:text-3xl font-serif font-black flex items-center gap-2">
            <span>{user?.name || 'Ravinder'}</span>
            <span>👋</span>
          </h2>
          <p className="text-[11px] text-gray-300 max-w-sm leading-relaxed">
            Welcome back! Easily manage your sizing profile, order shipments, and wishlist preferences.
          </p>
        </div>
        <Link
          to="/shop"
          className="bg-accent hover:bg-[#cfa52f] text-primary py-3 px-6 rounded-xl font-bold tracking-wider uppercase transition-colors inline-flex items-center gap-2 text-[10px]"
        >
          <span>Continue Shopping</span>
          <IoArrowForwardOutline size={12} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 2. Profile Card */}
        <div className="md:col-span-2 border border-border rounded-2xl p-6 bg-white space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-border">
            <h3 className="font-bold text-sm text-primary uppercase tracking-wider">Profile Information</h3>
            <Link
              to="/profile/edit"
              className="text-accent hover:text-primary flex items-center gap-1 font-bold uppercase text-[10px] cursor-pointer"
            >
              <IoCreateOutline size={14} />
              <span>Edit Profile</span>
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
              alt={user?.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-accent"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 flex-grow text-left">
              <div>
                <span className="text-[10px] text-gray-400 block font-medium">Name</span>
                <span className="font-bold text-primary text-sm">{user?.name || 'Ravinder'}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-medium">Email Address</span>
                <span className="font-semibold text-primary truncate block">{user?.email || 'ravinder@gmail.com'}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-medium">Phone Number</span>
                <span className="font-semibold text-primary">{user?.phone || '9876543210'}</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 block font-medium">Member Since</span>
                <span className="font-semibold text-primary">{user?.memberSince || '2026'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 7. Saved Address Card */}
        <div className="border border-border rounded-2xl p-6 bg-white flex flex-col justify-between">
          <div className="flex justify-between items-center pb-3 border-b border-border mb-4">
            <h3 className="font-bold text-sm text-primary uppercase tracking-wider">Default Address</h3>
            <Link
              to="/profile/addresses"
              className="text-accent hover:text-primary font-bold uppercase text-[10px] cursor-pointer"
            >
              <span>Manage</span>
            </Link>
          </div>
          <div className="space-y-1.5 flex-grow text-left">
            <span className="inline-block bg-primary text-white text-[8px] uppercase font-black px-1.5 py-0.5 rounded mb-1">
              Primary Home
            </span>
            <p className="font-bold text-primary">{user?.name || 'Ravinder'}</p>
            <p className="text-gray-500 font-medium">Alwar, Rajasthan - 301001</p>
            <p className="text-gray-400">Default Billing & Delivery Address</p>
          </div>
        </div>
      </div>

      {/* 3. Quick Stats (4 Grid Cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Link to="/profile/orders" className="border border-border rounded-2xl p-4 bg-light-gray flex items-center justify-between hover:shadow-sm transition-all group">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Orders</span>
            <p className="text-2xl font-serif font-black text-primary">05</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors">
            <IoBagCheckOutline size={20} />
          </div>
        </Link>
        <Link to="/wishlist" className="border border-border rounded-2xl p-4 bg-light-gray flex items-center justify-between hover:shadow-sm transition-all group">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Wishlist</span>
            <p className="text-2xl font-serif font-black text-primary">{wishlistItems.length > 0 ? wishlistItems.length : 18}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors">
            <IoHeartOutline size={20} />
          </div>
        </Link>
        <Link to="/cart" className="border border-border rounded-2xl p-4 bg-light-gray flex items-center justify-between hover:shadow-sm transition-all group">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Cart Items</span>
            <p className="text-2xl font-serif font-black text-primary">{totalItems > 0 ? totalItems : 2}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors">
            <IoCartOutline size={20} />
          </div>
        </Link>
        <div className="border border-border rounded-2xl p-4 bg-light-gray flex items-center justify-between hover:shadow-sm transition-all group">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Reviews Given</span>
            <p className="text-2xl font-serif font-black text-primary">06</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors">
            <IoStarOutline size={20} />
          </div>
        </div>
      </div>

      {/* 4. Recent Order Summary Card */}
      <div className="border border-border rounded-2xl p-6 bg-white space-y-4">
        <div className="flex justify-between items-center pb-3 border-b border-border">
          <h3 className="font-bold text-sm text-primary uppercase tracking-wider">Recent Orders</h3>
          <Link
            to="/profile/orders"
            className="text-accent hover:underline font-bold uppercase text-[10px]"
          >
            <span>See All Orders</span>
          </Link>
        </div>
        <div className="border border-border rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-light-gray">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📦</span>
            <div>
              <p className="font-bold text-primary text-xs">Order ID: <span className="font-mono text-accent uppercase font-black">VV2026001</span></p>
              <p className="text-gray-500 text-[10px] font-semibold">Premium Blue Light Glasses • 1 item</p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <div>
              <p className="font-bold text-primary text-xs text-left md:text-right">₹2,199</p>
              <span className="inline-block bg-green-100 text-green-700 text-[8px] font-black px-2 py-0.5 rounded tracking-wide uppercase">
                Delivered
              </span>
            </div>
            <Link
              to="/profile/track?orderId=VV2026001"
              className="bg-primary hover:bg-[#222222] text-white py-2 px-4 rounded-lg font-bold text-[9px] uppercase tracking-wider cursor-pointer"
            >
              Track Order
            </Link>
          </div>
        </div>
      </div>

      {/* 5. Wishlist Highlights */}
      <div className="space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-border">
          <h3 className="font-bold text-sm text-primary uppercase tracking-wider">Wishlist Favorites</h3>
          <Link to="/wishlist" className="text-accent hover:underline font-bold uppercase text-[10px]">
            <span>View Wishlist</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {mockWishlistProducts.map((p) => (
            <div key={p.id} className="border border-border rounded-xl p-3 bg-white hover:shadow-xs transition-shadow relative text-left">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-24 object-contain bg-light-gray rounded-lg p-1 mix-blend-multiply mb-2"
              />
              <span className="text-[8px] text-gray-400 uppercase tracking-widest font-black block">{p.brand}</span>
              <Link to={`/shop/${p.id}`} className="font-serif font-black text-[10px] text-primary hover:text-accent line-clamp-1 block mb-1">
                {p.name}
              </Link>
              <p className="font-bold text-primary">{formatCurrency(p.price)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Recently Viewed */}
      <div className="space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-border">
          <h3 className="font-bold text-sm text-primary uppercase tracking-wider">Recently Viewed</h3>
          <span className="text-gray-400 text-[10px] font-semibold">Your history</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {mockRecentlyViewed.map((p) => (
            <div key={p.id} className="border border-border rounded-xl p-3 bg-white hover:shadow-xs transition-shadow relative text-left">
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-24 object-contain bg-light-gray rounded-lg p-1 mix-blend-multiply mb-2"
              />
              <span className="text-[8px] text-gray-400 uppercase tracking-widest font-black block">{p.brand}</span>
              <Link to={`/shop/${p.id}`} className="font-serif font-black text-[10px] text-primary hover:text-accent line-clamp-1 block mb-1">
                {p.name}
              </Link>
              <p className="font-bold text-primary">{formatCurrency(p.price)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 8. Account Settings Shortcut Cards */}
      <div className="space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-border">
          <h3 className="font-bold text-sm text-primary uppercase tracking-wider">Quick Actions</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link to="/profile/edit" className="border border-border rounded-xl p-4 bg-white hover:bg-light-gray transition-colors text-center block space-y-1.5">
            <span className="text-xl block">👤</span>
            <p className="font-bold text-primary text-[10px] uppercase tracking-wider">Edit Profile</p>
          </Link>
          <Link to="/profile/settings" className="border border-border rounded-xl p-4 bg-white hover:bg-light-gray transition-colors text-center block space-y-1.5">
            <span className="text-xl block">🔒</span>
            <p className="font-bold text-primary text-[10px] uppercase tracking-wider">Change Password</p>
          </Link>
          <Link to="/profile/settings" className="border border-border rounded-xl p-4 bg-white hover:bg-light-gray transition-colors text-center block space-y-1.5">
            <span className="text-xl block">🔔</span>
            <p className="font-bold text-primary text-[10px] uppercase tracking-wider">Notifications</p>
          </Link>
          <Link to="/profile/addresses" className="border border-border rounded-xl p-4 bg-white hover:bg-light-gray transition-colors text-center block space-y-1.5">
            <span className="text-xl block">📍</span>
            <p className="font-bold text-primary text-[10px] uppercase tracking-wider">Saved Addresses</p>
          </Link>
        </div>
      </div>

    </div>
  );
}
