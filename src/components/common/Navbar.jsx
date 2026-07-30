import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import { useSearch } from '../../context/SearchContext';
import MobileSidebar from '../sidebar/MobileSidebar';
import { megaMenuBanner } from '../../data/banners';
import {
  IoSearchOutline,
  IoHeartOutline,
  IoCartOutline,
  IoPersonOutline,
  IoMenuOutline,
  IoArrowForward,
  IoLogInOutline,
  IoGlassesOutline,
} from 'react-icons/io5';

export default function Navbar() {
  const navigate = useNavigate();
  const { totalItems, openCartDrawer } = useCart();
  const { items: wishlistItems, openWishlistDrawer } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();
  const { openSearch } = useSearch();

  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop', hasMegaMenu: true },
    { label: 'Men', path: '/men' },
    { label: 'Women', path: '/women' },
    { label: 'Sunglasses', path: '/shop?category=sunglasses' },
    { label: 'Computer Glasses', path: '/computer-glasses' },
    { label: 'Brands', path: '/brands' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`w-full z-40 sticky top-0 transition-all duration-300 ${
          isSticky
            ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-gray-200'
            : 'bg-white border-b border-gray-200'
        }`}
      >
        {/* ROW 1: Branding, Centered Search & Right Action Icons */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between">
          {/* Left: Mobile Trigger & Logo */}
          <div className="flex items-center gap-1.5 sm:gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-primary hover:text-accent p-1 cursor-pointer"
              aria-label="Open sidebar"
            >
              <IoMenuOutline className="w-5.5 h-5.5 sm:w-[26px] sm:h-[26px]" />
            </button>
            <Link
              to="/"
              className="text-sm min-w-0 min-[350px]:text-base sm:text-2xl font-serif font-black tracking-widest text-primary flex items-center gap-1 sm:gap-2 group"
            >
              <IoGlassesOutline className="text-accent group-hover:rotate-12 transition-transform duration-300 w-5.5 h-5.5 sm:w-7 sm:h-7" />
              <span>VISIONVAULT</span>
            </Link>
          </div>

          {/* Center: Search Trigger Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <button
              onClick={openSearch}
              className="w-full flex items-center gap-3 px-4 py-2 border border-border rounded-full bg-light-gray text-gray-400 text-xs hover:border-primary hover:bg-white transition-all duration-300 text-left cursor-pointer"
            >
              <IoSearchOutline size={16} className="text-gray-500" />
              <span>Search Products...</span>
            </button>
          </div>

          {/* Right: Actions (Login -> Wishlist -> Cart -> Account) */}
          <div className="flex items-center gap-2.5 sm:gap-5 font-sans">
            {/* Search Trigger for Mobile */}
            <button
              onClick={openSearch}
              className="md:hidden text-primary hover:text-accent p-1 cursor-pointer"
              aria-label="Search"
            >
              <IoSearchOutline className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
            </button>

            {/* Login Link (Only if not logged in) */}
            {!isAuthenticated && (
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-primary hover:text-accent transition-colors"
              >
                <IoLogInOutline size={16} />
                <span>Login</span>
              </Link>
            )}

            {/* Wishlist Icon */}
            <button
              onClick={openWishlistDrawer}
              className="relative text-primary hover:text-accent p-1 transition-colors cursor-pointer"
              aria-label="Wishlist"
            >
              <IoHeartOutline className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-accent text-primary text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center animate-fade-in shadow-sm">
                  {wishlistItems.length}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={openCartDrawer}
              className="relative text-primary hover:text-accent p-1 transition-colors cart-icon-bounce cursor-pointer"
              aria-label="Cart"
            >
              <IoCartOutline className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-primary text-secondary text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center border border-secondary shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Account Icon / Profile Avatar */}
            {isAuthenticated && user ? (
              <div className="relative" onMouseLeave={() => setProfileDropdownOpen(false)}>
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  onMouseEnter={() => setProfileDropdownOpen(true)}
                  className="flex items-center gap-1.5 hover:text-accent transition-colors cursor-pointer text-xs font-bold font-sans text-primary uppercase"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-6.5 h-6.5 rounded-full object-cover border border-border"
                  />
                  <span className="hidden sm:inline">{user.name.split(' ')[0]}</span>
                  <span className="text-[10px]">▼</span>
                </button>

                <AnimatePresence>
                  {profileDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 top-full mt-2 w-48 bg-white border border-border shadow-xl rounded-xl z-50 py-2 font-sans text-xs text-primary"
                    >
                      <Link
                        to="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 hover:bg-light-gray transition-colors"
                      >
                        <span>👤</span> <span>My Dashboard</span>
                      </Link>
                      <Link
                        to="/profile?tab=orders"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 hover:bg-light-gray transition-colors"
                      >
                        <span>📦</span> <span>My Orders</span>
                      </Link>
                      <Link
                        to="/wishlist"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 hover:bg-light-gray transition-colors"
                      >
                        <span>❤️</span> <span>Wishlist</span>
                      </Link>
                      <Link
                        to="/profile?tab=addresses"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 hover:bg-light-gray transition-colors"
                      >
                        <span>📍</span> <span>Address</span>
                      </Link>
                      <Link
                        to="/profile?tab=settings"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 hover:bg-light-gray transition-colors"
                      >
                        <span>⚙️</span> <span>Settings</span>
                      </Link>
                      <hr className="border-border my-1" />
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          logout();
                          showToast.info('Logged out successfully');
                        }}
                        className="w-full text-left flex items-center gap-2 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors cursor-pointer font-bold"
                      >
                        <span>🚪</span> <span>Logout</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="flex items-center transition-colors" aria-label="Login">
                <IoPersonOutline className="text-primary hover:text-accent" size={22} />
              </Link>
            )}
          </div>
        </div>

        {/* ROW 2: Mega Menu Navigation Bar (Desktop Only) */}
        <nav className="hidden lg:block border-t border-gray-200/80">
          <div className="max-w-7xl mx-auto px-6 h-11 flex items-center justify-center relative">
            <ul className="flex items-center gap-10">
              {navLinks.map((link) => (
                <li
                  key={link.label}
                  className="h-full flex items-center"
                  onMouseEnter={() => link.hasMegaMenu && setMegaMenuOpen(true)}
                  onMouseLeave={() => link.hasMegaMenu && setMegaMenuOpen(false)}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMegaMenuOpen(false)}
                    className="text-[10px] uppercase tracking-widest font-bold font-sans text-primary hover:text-accent transition-colors py-3 hover-underline"
                  >
                    {link.label}
                  </Link>

                  {/* Shop Mega Menu Overlay (Framer Motion Animation) */}
                  {link.hasMegaMenu && (
                    <AnimatePresence>
                      {megaMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 12 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                          className="absolute top-11 left-0 w-full bg-white shadow-xl border-t border-border z-50 p-8 grid grid-cols-5 gap-8"
                        >
                          {/* Column 1: Men */}
                          <div>
                            <h4 className="font-serif font-bold text-xs tracking-wider text-primary border-b border-border pb-1.5 mb-3 uppercase">
                              Men
                            </h4>
                            <ul className="space-y-2 text-xs font-sans text-gray-500">
                              <li>
                                <Link to="/shop?gender=men&shape=round" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Round Frames
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?gender=men&shape=square" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Square Frames
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?gender=men&shape=rectangle" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Rectangle Frames
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?gender=men&collection=premium" onClick={() => setMegaMenuOpen(false)} className="font-semibold text-accent hover:text-accent/80 transition-colors">
                                  Premium Collection
                                </Link>
                              </li>
                            </ul>
                          </div>

                          {/* Column 2: Women */}
                          <div>
                            <h4 className="font-serif font-bold text-xs tracking-wider text-primary border-b border-border pb-1.5 mb-3 uppercase">
                              Women
                            </h4>
                            <ul className="space-y-2 text-xs font-sans text-gray-500">
                              <li>
                                <Link to="/shop?gender=women&shape=cat-eye" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Cat Eye Frames
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?gender=women&shape=transparent" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Transparent Acetates
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?gender=women&shape=fashion" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Fashion Silhouettes
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?gender=women&collection=luxury" onClick={() => setMegaMenuOpen(false)} className="font-semibold text-accent hover:text-accent/80 transition-colors">
                                  Luxury Frames
                                </Link>
                              </li>
                            </ul>
                          </div>

                          {/* Column 3: Kids & Sports */}
                          <div>
                            <h4 className="font-serif font-bold text-xs tracking-wider text-primary border-b border-border pb-1.5 mb-3 uppercase">
                              Collections
                            </h4>
                            <ul className="space-y-2 text-xs font-sans text-gray-500">
                              <li>
                                <Link to="/shop?category=sports-glasses" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Sports Protective
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?category=reading-glasses" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Optic Reading
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?category=kids" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Kids Assembly
                                </Link>
                              </li>
                            </ul>
                          </div>

                          {/* Column 4: Accessories */}
                          <div>
                            <h4 className="font-serif font-bold text-xs tracking-wider text-primary border-b border-border pb-1.5 mb-3 uppercase">
                              Accessories
                            </h4>
                            <ul className="space-y-2 text-xs font-sans text-gray-500">
                              <li>
                                <Link to="/shop?category=accessories" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Leather Case
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?category=accessories" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Cleaning Kit
                                </Link>
                              </li>
                              <li>
                                <Link to="/shop?category=accessories" onClick={() => setMegaMenuOpen(false)} className="hover:text-accent transition-colors">
                                  Lens Cleaner Spray
                                </Link>
                              </li>
                            </ul>
                          </div>

                          {/* Column 5: Promo Banner */}
                          <div className="relative overflow-hidden rounded-xl group h-44 bg-light-gray flex flex-col justify-end p-4 shadow-sm border border-border">
                            <img
                              src={megaMenuBanner.image}
                              alt={megaMenuBanner.title}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                            <div className="relative z-10 text-white font-sans">
                              <p className="text-[9px] text-accent font-bold tracking-widest uppercase mb-1">
                                New Drop
                              </p>
                              <h5 className="font-serif font-bold text-sm mb-2">{megaMenuBanner.title}</h5>
                              <Link
                                to={megaMenuBanner.link}
                                onClick={() => setMegaMenuOpen(false)}
                                className="inline-flex items-center gap-1.5 text-xs text-secondary hover:text-accent transition-colors font-bold"
                              >
                                <span>SHOP NOW</span>
                                <IoArrowForward />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Sidebar */}
      <MobileSidebar isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
