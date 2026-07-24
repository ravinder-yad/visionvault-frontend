import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../../data/products';
import { brands } from '../../data/brands';
import formatCurrency from '../../utils/formatCurrency';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { showToast } from '../../utils/toast';
import QuickViewModal from '../../components/modals/QuickViewModal';
import { Rating } from '@mui/material';

import {
  IoSparklesOutline,
  IoHeartOutline,
  IoHeart,
  IoCartOutline,
  IoChevronDownOutline,
  IoHelpCircleOutline,
  IoArrowForwardOutline,
  IoSearchOutline,
  IoShieldCheckmarkOutline,
  IoCheckmarkCircleOutline,
  IoEyeOutline
} from 'react-icons/io5';

// Comparative Brands Matrix
const comparisonMatrix = [
  { brand: 'VisionVault', price: '₹1,299+', warranty: '2 Years', blueCut: 'Standard Clear', polarized: 'Premium G-15', material: 'Japanese Titanium' },
  { brand: 'Ray-Ban', price: '₹1,999+', warranty: '1 Year', blueCut: 'Custom Order', polarized: 'G-15 Glass', material: 'Acetate & Steel' },
  { brand: 'Oakley', price: '₹1,699+', warranty: '1 Year', blueCut: 'O-Matter Shield', polarized: 'Prizm Athletic', material: 'TR90 Grilamid' },
  { brand: 'Prada', price: '₹2,999+', warranty: '1 Year', blueCut: 'Luxury Clear', polarized: 'Gradient Tint', material: 'Acetate & Titanium' },
  { brand: 'Gucci', price: '₹3,199+', warranty: '1 Year', blueCut: 'Luxury Tint', polarized: 'Oversized UV400', material: 'Italian Bio-Acetate' },
  { brand: 'Gentle Monster', price: '₹1,899+', warranty: '1 Year', blueCut: 'Blue Cut Filter', polarized: 'Flatba Tint', material: 'Hypoallergenic Acetate' },
  { brand: 'Police', price: '₹2,199+', warranty: '1 Year', blueCut: 'Custom Order', polarized: 'Sport Polarized', material: 'Steel & Grilamid' }
];

// Why Branded cards
const whyShopBranded = [
  { title: 'Premium Quality', desc: 'Sourced from Italian acetate mills and Japanese aerospace block titanium.', icon: '🏆' },
  { title: 'Certified Lenses', desc: '100% authentic optical blocks with ISO-certified UV400 and polarization.', icon: '🛡️' },
  { title: 'Warranty Support', desc: 'Guaranteed 1-to-2 year product warranties with direct replacement policies.', icon: '🔒' },
  { title: 'Stylish Designs', desc: 'Curated by optical fashion experts to deliver timeless, balanced frame shapes.', icon: '🕶️' }
];

// FAQs
const brandFaqs = [
  { q: 'Which brand is best for office use?', a: 'VisionVault and Gentle Monster offer the highest clarity zero-distortion blue light blocking glasses, perfect for monitors.' },
  { q: 'Do all brands provide standard manufacturer warranty?', a: 'Yes. All brands offered on VisionVault come with at least a 1-year warranty covering frame defects and lens coatings.' },
  { q: 'Which brand is ideal for active sports?', a: 'Oakley and Police are engineered with lightweight TR90 Grilamid and non-slip pads, perfect for athletic stability.' },
  { q: 'Are prescription power packages available on all brands?', a: 'Yes. You can add custom power single-vision or progressive lens options to any selected designer frame.' }
];

export default function BrandsPage() {
  const { addToCart } = useCart();
  const { toggleWishlist, inWishlist } = useWishlist();

  // Search & Alphabetical Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLetter, setActiveLetter] = useState('ALL');

  // Active Brand Tab for trending products
  const [trendingBrand, setTrendingBrand] = useState('Ray-Ban');

  // FAQ state
  const [activeFaq, setActiveFaq] = useState(null);

  // Quick View Modal
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Filter Brands based on Search + Alphabet
  const getFilteredBrands = () => {
    return brands.filter((brand) => {
      const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLetter = activeLetter === 'ALL' || brand.name.toUpperCase().startsWith(activeLetter);
      return matchesSearch && matchesLetter;
    });
  };

  const filteredBrands = getFilteredBrands();

  // Get trending products for selected brand
  const getTrendingProducts = () => {
    return products.filter((p) => p.brand.toLowerCase() === trendingBrand.toLowerCase()).slice(0, 4);
  };

  const trendingList = getTrendingProducts();

  const handleOpenQuickView = (product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Authorized Eyewear Brands Marketplace | VisionVault</title>
        <meta
          name="description"
          content="Explore authorized eyewear brands from Ray-Ban, Oakley, Gucci, Prada, and Carrera to our own VisionVault premium collections."
        />
      </Helmet>

      {/* 1. HERO BANNER */}
      <section className="relative w-full min-h-[60vh] bg-gradient-to-br from-light-gray via-white to-white border-b border-border py-16 px-6 font-sans flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-12 left-1/4 w-[350px] h-[350px] bg-accent/3 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          {/* Left details */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <span className="text-[10px] text-accent bg-accent/10 border border-accent/20 uppercase font-black tracking-widest px-3 py-1 rounded-full inline-block">
              Luxury Marketplace
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-black text-primary leading-tight tracking-tight">
              Discover Premium Frames<br />
              <span className="text-accent">From Leading Brands</span>
            </h1>
            <p className="text-xs md:text-sm text-gray-500 max-w-md leading-relaxed mx-auto lg:mx-0">
              VisionVault is an authorized reseller of the world’s most iconic optical houses. Browse 100% authentic, hand-finished eyewear collections.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a href="#featured-brands" className="btn-primary text-xs uppercase tracking-widest font-bold">
                Explore Brands
              </a>
              <Link to="/shop" className="btn-secondary text-xs uppercase tracking-widest font-bold">
                Shop All Lenses
              </Link>
            </div>
          </div>

          {/* Right graphics */}
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] bg-accent/5 rounded-full absolute z-0 flex items-center justify-center" />
            <img
              src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80"
              alt="Luxury frames display"
              className="max-h-[220px] sm:max-h-[280px] w-auto object-contain mix-blend-multiply relative z-10 select-none pointer-events-none"
            />
          </div>
        </div>
      </section>

      {/* ⭐ FEATURED BRAND OF THE MONTH */}
      <section className="py-16 px-6 bg-primary text-white border-b border-[#222222] font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-accent font-black tracking-widest text-[9px] uppercase">
              <span>⭐ Featured Brand Of The Month</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-black text-white tracking-tight">
              VisionVault Signature
            </h2>
            <p className="text-xs md:text-sm text-gray-400 leading-relaxed max-w-xl">
              Machined entirely from block titanium alloys. Combining structural weightlessness with absolute zero-distortion lens coatings to protect eyes through coding, designing and gaming marathons.
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
              <div className="flex items-center gap-2">
                <IoCheckmarkCircleOutline className="text-accent" size={16} />
                <span>2-Year Full Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <IoCheckmarkCircleOutline className="text-accent" size={16} />
                <span>Japanese Raw Titanium</span>
              </div>
              <div className="flex items-center gap-2">
                <IoCheckmarkCircleOutline className="text-accent" size={16} />
                <span>Zero-Color Distortion Lenses</span>
              </div>
              <div className="flex items-center gap-2">
                <IoCheckmarkCircleOutline className="text-accent" size={16} />
                <span>Hypoallergenic Build</span>
              </div>
            </div>
            <div className="pt-4">
              <Link to="/shop?brand=visionvault" className="btn-primary bg-white text-primary border-white hover:bg-transparent hover:text-white hover:border-white inline-block text-xs uppercase tracking-widest font-bold">
                Explore Collection
              </Link>
            </div>
          </div>

          {/* Right Column: Featured Image card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative border border-accent/20 bg-white/5 p-8 rounded-3xl w-full max-w-sm flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=500&q=80"
                alt="VisionVault Titanium models"
                className="max-h-[220px] w-auto object-contain rounded-2xl"
              />
            </div>
          </div>

        </div>
      </section>

      {/* 2. FEATURED BRANDS DIRECTORY & SEARCH */}
      <section id="featured-brands" className="py-16 px-6 bg-white border-b border-border font-sans">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-lg mx-auto">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Partners Directory
            </span>
            <h2 className="text-3xl font-serif font-black text-primary">
              Featured Brands
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          {/* Search bar and A-Z filtering strip */}
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-light-gray p-6 rounded-2xl border border-border">
            <div className="relative w-full max-w-sm">
              <IoSearchOutline size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search brands by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-border focus:border-accent focus:outline-none rounded-xl text-xs font-semibold placeholder-gray-400 text-primary"
              />
            </div>

            {/* A-Z letters bar */}
            <div className="flex flex-wrap justify-center gap-1.5 text-[10px] font-black tracking-wider">
              {['ALL', 'C', 'G', 'O', 'P', 'R', 'T', 'V'].map((letter) => (
                <button
                  key={letter}
                  onClick={() => setActiveLetter(letter)}
                  className={`w-8 h-8 rounded-full border transition-all cursor-pointer ${
                    activeLetter === letter
                      ? 'border-primary bg-primary text-white font-bold'
                      : 'border-border text-gray-500 hover:border-gray-400 bg-white'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>

          {/* Brands cards Grid */}
          {filteredBrands.length === 0 ? (
            <div className="text-center py-20 text-gray-400 text-xs font-semibold">
              No optical brands match the query filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBrands.map((b) => {
                // Calculate actual count from 150 products matching this brand
                const count = products.filter((p) => p.brand.toLowerCase() === b.name.toLowerCase()).length;
                
                return (
                  <div
                    key={b.id}
                    className="p-8 border border-border bg-light-gray/30 rounded-2xl flex flex-col justify-between items-start hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div>
                      <span className="text-[9px] text-accent uppercase font-black tracking-widest mb-1.5 block">
                        {count} Models Available
                      </span>
                      <h3 className="font-serif font-black text-xl text-primary mb-2 group-hover:text-accent transition-colors">
                        {b.name}
                      </h3>
                      <p className="text-xs text-gray-500 leading-relaxed mb-6">
                        {b.description}
                      </p>
                    </div>

                    <Link
                      to={`/shop?brand=${b.name.toLowerCase()}`}
                      className="inline-flex items-center gap-1.5 text-xs text-primary group-hover:text-accent transition-colors font-bold uppercase tracking-wider"
                    >
                      <span>Explore Collection</span>
                      <IoArrowForwardOutline className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* 3. PREMIUM COLLECTIONS SLIDER */}
      <section className="py-16 px-6 bg-light-gray/40 border-b border-border font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-lg mx-auto mb-12">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Optical Range
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Premium Collections
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          {/* Horizontal scroll grid */}
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-none" style={{ scrollbarWidth: 'none' }}>
            {[
              { title: 'Office Collection', count: '32 Models', desc: 'Blue-light digital filters', img: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=400&q=80', link: '/shop?category=computer-glasses' },
              { title: 'Gaming Collection', count: '18 Models', desc: 'High-contrast lenses', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', link: '/shop?category=computer-glasses' },
              { title: 'Luxury Collection', count: '45 Models', desc: '18k gold details & titanium', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80', link: '/shop?tag=luxury' },
              { title: 'Sports Collection', count: '24 Models', desc: 'TR90 impact-resistant frames', img: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=400&q=80', link: '/shop?category=sports-glasses' },
            ].map((col, idx) => (
              <Link
                key={idx}
                to={col.link}
                className="w-[260px] flex-shrink-0 border border-border bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all group flex flex-col justify-end h-72 relative"
              >
                <img src={col.img} alt={col.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="relative z-10 p-6 text-white font-sans">
                  <span className="text-[8px] text-accent font-black tracking-widest uppercase mb-1 block">{col.count}</span>
                  <h4 className="font-serif font-bold text-sm text-white mb-1">{col.title}</h4>
                  <p className="text-[10px] text-gray-300 leading-normal">{col.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND STORY TIMELINE */}
      <section className="py-16 px-6 bg-white border-b border-border font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-lg mx-auto mb-16">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Our Journey
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Brand Integrity Timeline
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { num: '01', stage: 'Founded', desc: 'Crafting raw acetate frames in local workshops.' },
              { num: '02', stage: 'Innovation', desc: 'Applying vacuum gold-plating layouts to wireframes.' },
              { num: '03', stage: 'Materials', desc: 'Machining Japanese aerospace-grade raw titanium.' },
              { num: '04', stage: 'Trust', desc: 'Authorized partnerships built with international designer houses.' },
              { num: '05', stage: 'Quality', desc: 'Global shipping and delivery coverage to 20+ countries.' }
            ].map((step, idx) => (
              <div key={idx} className="p-6 border border-border bg-light-gray rounded-2xl relative flex flex-col justify-between shadow-xs">
                <span className="text-3xl font-black text-accent/15 absolute top-4 right-4">{step.num}</span>
                <div className="mt-8">
                  <h3 className="font-bold text-xs text-primary mb-2">{step.stage}</h3>
                  <p className="text-[10px] text-gray-400 leading-normal">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRENDING PRODUCTS BY BRAND (INTERACTIVE TABS) */}
      <section className="py-16 px-6 bg-white border-b border-border font-sans">
        <div className="max-w-7xl mx-auto space-y-10">
          
          <div className="text-center max-w-lg mx-auto">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Shop Trending
            </span>
            <h2 className="text-3xl font-serif font-black text-primary">
              Popular Styles By Brand
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          {/* Interactive tabs */}
          <div className="flex justify-center gap-2 sm:gap-4 overflow-x-auto pb-2 scrollbar-none">
            {['Ray-Ban', 'Oakley', 'Gucci', 'Prada', 'Carrera', 'Gentle Monster'].map((br) => (
              <button
                key={br}
                onClick={() => setTrendingBrand(br)}
                className={`px-4 sm:px-6 py-2 rounded-full text-xs font-semibold tracking-wide border cursor-pointer whitespace-nowrap transition-all duration-300 ${
                  trendingBrand === br
                    ? 'border-primary bg-primary text-white shadow-sm'
                    : 'border-border text-gray-500 hover:border-gray-400 bg-white'
                }`}
              >
                {br}
              </button>
            ))}
          </div>

          {/* Grid list */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trendingList.map((product) => {
              const isLiked = inWishlist(product.id);
              
              return (
                <div
                  key={product.id}
                  className="group border border-border rounded-2xl overflow-hidden bg-white shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div className="aspect-square bg-light-gray relative overflow-hidden flex items-center justify-center p-4">
                    
                    {/* Wishlist */}
                    <button
                      onClick={() => {
                        toggleWishlist(product);
                        showToast.success(isLiked ? 'Removed from wishlist' : 'Added to wishlist');
                      }}
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md text-primary hover:text-red-500 cursor-pointer transition-colors"
                    >
                      {isLiked ? <IoHeart className="text-red-500" size={16} /> : <IoHeartOutline size={16} />}
                    </button>

                    <Link to={`/shop/${product.id}`} className="w-full h-full flex items-center justify-center">
                      <img src={product.image} alt={product.name} className="max-h-[120px] w-auto object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
                    </Link>

                    {/* Eye view */}
                    <button
                      onClick={() => handleOpenQuickView(product)}
                      className="absolute top-3 left-3 z-10 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md text-primary hover:text-accent opacity-0 group-hover:opacity-100 cursor-pointer transition-all"
                    >
                      <IoEyeOutline size={15} />
                    </button>

                    {/* Add to Cart Slider (Desktop Only) */}
                    <div className="absolute inset-x-0 bottom-0 p-3 hidden md:block translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                      <button
                        onClick={() => {
                          addToCart(product, 1);
                          showToast.success('Added to cart!');
                        }}
                        className="w-full bg-primary hover:bg-[#222222] text-white py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-colors"
                      >
                        <IoCartOutline size={14} />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col justify-between flex-grow space-y-2">
                    <div>
                      <span className="text-[8px] text-accent uppercase font-bold tracking-widest block">{product.brand}</span>
                      <Link to={`/shop/${product.id}`} className="font-serif font-bold text-xs text-primary line-clamp-1 block hover:text-accent transition-colors">{product.name}</Link>
                    </div>

                    <div>
                      <p className="font-sans font-bold text-xs text-primary">{formatCurrency(product.price)}</p>
                      
                      {/* Add to Cart for Mobile */}
                      <button
                        onClick={() => {
                          addToCart(product, 1);
                          showToast.success('Added to cart!');
                        }}
                        className="md:hidden w-full bg-primary hover:bg-[#222222] text-white py-1.5 rounded-lg text-[9px] font-bold tracking-wide uppercase transition-colors cursor-pointer mt-2"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. COMPARE BRANDS MATRIX TABLE */}
      <section className="py-16 px-6 bg-light-gray/40 border-b border-border font-sans overflow-x-auto">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-lg mx-auto mb-12">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Optical Matrix
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Compare Brand Specs
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          <table className="w-full min-w-[700px] border border-border bg-white rounded-2xl overflow-hidden shadow-xs text-xs">
            <thead>
              <tr className="bg-primary text-white font-serif uppercase tracking-widest text-[9px]">
                <th className="p-4 text-left">Brand</th>
                <th className="p-4 text-left">Starting Price</th>
                <th className="p-4 text-left">Warranty</th>
                <th className="p-4 text-left">Blue Light Filter</th>
                <th className="p-4 text-left">Polarized Lens Tech</th>
                <th className="p-4 text-left">Primary Material</th>
              </tr>
            </thead>
            <tbody>
              {comparisonMatrix.map((item, idx) => (
                <tr key={idx} className="border-t border-border hover:bg-light-gray/50 transition-colors">
                  <td className="p-4 font-bold text-primary">{item.brand}</td>
                  <td className="p-4 font-semibold text-gray-600">{item.price}</td>
                  <td className="p-4 text-gray-500">{item.warranty}</td>
                  <td className="p-4 text-gray-500">{item.blueCut}</td>
                  <td className="p-4 text-gray-500">{item.polarized}</td>
                  <td className="p-4 font-medium text-accent">{item.material}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. WHY SHOP BRANDED EYEWEAR */}
      <section className="py-16 px-6 bg-white border-b border-border font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-lg mx-auto mb-12">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Market Quality
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Why Shop Branded?
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyShopBranded.map((card, idx) => (
              <div
                key={idx}
                className="p-8 border border-border bg-light-gray rounded-2xl text-center flex flex-col items-center justify-between shadow-xs hover:shadow-md transition-shadow"
              >
                <span className="text-3xl bg-white border border-border rounded-xl p-3 shadow-xs mb-4">{card.icon}</span>
                <div>
                  <h3 className="font-bold text-sm text-primary mb-2">{card.title}</h3>
                  <p className="text-[11px] text-gray-400 leading-normal">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-16 px-6 bg-white border-b border-border font-sans">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Assistance
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Common Questions
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          <div className="space-y-4">
            {brandFaqs.map((faq, idx) => {
              const active = activeFaq === idx;
              return (
                <div key={idx} className="border border-border rounded-2xl overflow-hidden bg-white">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-serif font-bold text-xs md:text-sm text-primary hover:bg-light-gray/40 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <IoChevronDownOutline
                      size={16}
                      className={`text-accent transition-transform duration-300 ${active ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <AnimatePresence>
                    {active && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 pt-0 border-t border-border text-xs text-gray-500 leading-relaxed bg-light-gray/20">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER */}
      <section className="py-16 px-6 bg-gradient-to-r from-primary to-[#222222] text-white font-sans text-center border-t border-border">
        <div className="max-w-xl mx-auto space-y-6">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block">
            Vault Club
          </span>
          <h2 className="text-3xl font-serif font-black">Stay Updated</h2>
          <p className="text-xs text-gray-400 leading-relaxed max-w-sm mx-auto">
            Subscribe to receive direct invites to private designer lens launches and 15% discount coupons.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow px-5 py-3.5 rounded-xl border border-transparent focus:border-accent focus:outline-none bg-white/10 placeholder-white/40 text-xs font-semibold text-white"
            />
            <button className="px-6 py-3.5 bg-accent hover:bg-accent/80 text-primary transition-colors text-xs font-bold rounded-xl whitespace-nowrap tracking-wide uppercase cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={() => {
          setIsQuickViewOpen(false);
          setSelectedProduct(null);
        }}
      />
    </>
  );
}
