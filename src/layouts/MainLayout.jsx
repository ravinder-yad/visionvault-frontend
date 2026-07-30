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
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      {!path.startsWith('/profile') && <Footer />}
    </div>
  );
}
