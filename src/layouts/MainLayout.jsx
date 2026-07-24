import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import AnnouncementBar from '../components/common/AnnouncementBar';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import SearchModal from '../components/search/SearchModal';

// Premium Visual & Interaction Components
import CursorGlow from '../components/common/CursorGlow';
import BrandLoader from '../components/common/BrandLoader';
import LiveOfferPopup from '../components/common/LiveOfferPopup';
import FloatingHelp from '../components/common/FloatingHelp';
import CartWishlistDrawers from '../components/common/CartWishlistDrawers';

import {
  IoHomeOutline,
  IoHome,
  IoSearchOutline,
  IoHeartOutline,
  IoHeart,
  IoCartOutline,
  IoCart,
  IoPersonOutline,
  IoPerson,
} from 'react-icons/io5';

export default function MainLayout() {
  const location = useLocation();
  const path = location.pathname;

  const getMobileActiveIcon = (itemPath, normalIcon, activeIcon) => {
    return path === itemPath ? activeIcon : normalIcon;
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Global Interactive Overlays */}
      <CursorGlow />
      <BrandLoader />
      <LiveOfferPopup />
      <FloatingHelp />
      <CartWishlistDrawers />

      {/* Top Banner and Navigation */}
      <AnnouncementBar />
      <Navbar />

      {/* Full screen Search Modal Overlay */}
      <SearchModal />

      {/* Main Page Area */}
      <main className="flex-grow pb-16 lg:pb-0">
        <Outlet />
      </main>

      {/* Footer */}
      {!path.startsWith('/profile') && <Footer />}

      {/* Mobile Bottom Navigation (Sticky at bottom on small screens) */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-md border-t border-border z-30 h-16 flex items-center justify-around px-4 shadow-lg font-sans">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center w-12 text-xs ${
            path === '/' ? 'text-accent font-semibold' : 'text-primary'
          }`}
        >
          {getMobileActiveIcon('/', <IoHomeOutline size={20} />, <IoHome size={20} />)}
          <span className="mt-0.5 text-[10px]">Home</span>
        </Link>

        <Link
          to="/shop"
          className={`flex flex-col items-center justify-center w-12 text-xs ${
            path.startsWith('/shop') ? 'text-accent font-semibold' : 'text-primary'
          }`}
        >
          <IoSearchOutline size={20} />
          <span className="mt-0.5 text-[10px]">Shop</span>
        </Link>

        <Link
          to="/wishlist"
          className={`flex flex-col items-center justify-center w-12 text-xs ${
            path === '/wishlist' ? 'text-accent font-semibold' : 'text-primary'
          }`}
        >
          {getMobileActiveIcon('/wishlist', <IoHeartOutline size={20} />, <IoHeart size={20} />)}
          <span className="mt-0.5 text-[10px]">Wishlist</span>
        </Link>

        <Link
          to="/cart"
          className={`flex flex-col items-center justify-center w-12 text-xs ${
            path === '/cart' ? 'text-accent font-semibold' : 'text-primary'
          }`}
        >
          {getMobileActiveIcon('/cart', <IoCartOutline size={20} />, <IoCart size={20} />)}
          <span className="mt-0.5 text-[10px]">Cart</span>
        </Link>

        <Link
          to="/profile"
          className={`flex flex-col items-center justify-center w-12 text-xs ${
            path.startsWith('/profile') ? 'text-accent font-semibold' : 'text-primary'
          }`}
        >
          {getMobileActiveIcon('/profile', <IoPersonOutline size={20} />, <IoPerson size={20} />)}
          <span className="mt-0.5 text-[10px]">Account</span>
        </Link>
      </div>
    </div>
  );
}
