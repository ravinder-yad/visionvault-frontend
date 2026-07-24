import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../../data/products';
import formatCurrency from '../../utils/formatCurrency';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { showToast } from '../../utils/toast';
import QuickViewModal from '../../components/modals/QuickViewModal';
import { Rating } from '@mui/material';

import {
  IoHeartOutline,
  IoHeart,
  IoEyeOutline,
  IoCartOutline,
  IoSwapHorizontalOutline,
  IoCloseOutline
} from 'react-icons/io5';

// Style grids
const styleCards = [
  { name: 'Office Wear', filter: 'computer-glasses', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', desc: 'Refined professional focus' },
  { name: 'Casual Chic', filter: 'reading-glasses', img: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=400&q=80', desc: 'Laid-back daily acetates' },
  { name: 'Premium Titanium', filter: 'luxury', img: 'https://images.unsplash.com/photo-1502685906056-78f99e4bb7be?auto=format&fit=crop&w=400&q=80', desc: 'Ultra-lightweight metal blocks' },
  { name: 'Sports Performance', filter: 'sports-glasses', img: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=400&q=80', desc: 'Secure TR90 non-slip fits' },
  { name: 'Blue Shield', filter: 'computer-glasses', img: 'https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&w=400&q=80', desc: 'Blocks digital screen halos' },
  { name: 'Sun Classics', filter: 'sunglasses', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80', desc: 'Polarized UV400 atmospheric tints' }
];

// Why choose cards
const whyChooseMen = [
  { title: 'Aerospace Alloys', desc: 'Crafted with premium high-tensile titanium and flexible memory metals.', icon: '🛡️' },
  { title: 'TR90 Stability', desc: 'Non-slip rubber pads keep frames secure during sports and travel.', icon: '🏃' },
  { title: 'Zero Yellow Shifting', desc: 'Clear blue blockers keep displays crisp and colors highly accurate.', icon: '💻' },
  { title: 'Custom Power Cuts', desc: 'Optimized prescription layouts measured to exact pupil parameters.', icon: '⚙️' }
];

// Men reviews
const menReviews = [
  { name: 'Rohan Sharma', city: 'Delhi', rating: 5, text: 'The titanium rimless collection is featherlight. Best blue cut glasses I have ever bought.', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
  { name: 'Vikram Malhotra', city: 'Mumbai', rating: 5, text: 'Amazing build quality. Oakley latch computer frames keep screen fatigue away completely.', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' }
];

export default function MenPage() {
  const { addToCart } = useCart();
  const { toggleWishlist, inWishlist } = useWishlist();

  // Filters state
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedShape, setSelectedShape] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState(10000);
  const [sortBy, setSortBy] = useState('newest');
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [selectedBrand, selectedShape, selectedCategory, priceRange, sortBy]);

  // Compare Eyewear list
  const [compareList, setCompareList] = useState([]);

  // Quick View Modal
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Filter products where gender === 'Men' || gender === 'Unisex'
  const baseMenGlasses = products.filter((p) => p.gender === 'Men' || p.gender === 'Unisex');

  const getFiltered = () => {
    let list = [...baseMenGlasses];

    if (selectedBrand) {
      list = list.filter((p) => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    }
    if (selectedShape) {
      list = list.filter((p) => p.faceShape === selectedShape || p.faceShape === 'any');
    }
    if (selectedCategory) {
      list = list.filter((p) => p.category === selectedCategory);
    }
    list = list.filter((p) => p.price <= priceRange);

    if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'best-rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  };

  const filteredList = getFiltered();

  const handleToggleCompare = (product) => {
    if (compareList.some((p) => p.id === product.id)) {
      setCompareList(compareList.filter((p) => p.id !== product.id));
    } else {
      if (compareList.length >= 3) {
        showToast.info('You can compare a maximum of 3 glasses.');
        return;
      }
      setCompareList([...compareList, product]);
    }
  };

  const handleOpenQuickView = (product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Men's Premium Eyewear & Designer Frames | VisionVault</title>
        <meta
          name="description"
          content="Explore VisionVault's men's eyewear collection. Titanium frames, polarized sunglasses, and blue light glasses designed for modern active men."
        />
      </Helmet>

      {/* 1. HERO BANNER */}
      <section className="relative w-full min-h-[70vh] bg-gradient-to-br from-slate-100 via-white to-white border-b border-slate-200 py-16 px-6 font-sans flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-12 right-12 w-96 h-96 bg-slate-500/5 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full text-slate-800">
          {/* Left Details */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <span className="text-[10px] text-slate-700 bg-slate-200/50 border border-slate-300 uppercase font-black tracking-widest px-3 py-1 rounded-full inline-block">
              Men's Collection
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-black text-slate-900 leading-tight tracking-tight">
              Modern Eyewear<br />
              <span className="text-slate-600">For Every Man</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-500 max-w-md leading-relaxed mx-auto lg:mx-0">
              Discover premium frames crafted for work, travel, sports, and everyday style. Highly durable engineering for the active lifestyle.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a href="#product-listing" className="bg-slate-900 text-white hover:bg-slate-800 border border-transparent py-3 px-8 text-xs uppercase tracking-widest font-bold transition-all rounded-lg">
                Shop Now
              </a>
              <a href="#shop-by-style" className="border border-slate-800 text-slate-800 hover:bg-slate-100 py-3 px-8 text-xs uppercase tracking-widest font-bold transition-all rounded-lg">
                Explore Styles
              </a>
            </div>
          </div>

          {/* Right graphics */}
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] bg-slate-200/40 rounded-full absolute z-0" />
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
              alt="Male optical styles"
              className="max-h-[280px] sm:max-h-[350px] w-auto rounded-2xl object-cover border border-slate-200 shadow-lg relative z-10"
            />
          </div>
        </div>
      </section>

      {/* 2. SHOP BY STYLE */}
      <section id="shop-by-style" className="py-16 px-6 bg-white border-b border-slate-200 font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-lg mx-auto mb-12">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest block mb-2">
              Bespoke Fits
            </span>
            <h2 className="text-3xl font-serif font-black text-slate-900">
              Shop By Style
            </h2>
            <div className="h-0.5 w-10 bg-slate-900 mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {styleCards.map((style, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedCategory(style.filter)}
                className="group border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-end h-44 relative bg-slate-50 cursor-pointer"
              >
                <img src={style.img} alt={style.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
                <div className="relative z-10 p-4 text-white">
                  <h4 className="font-bold text-xs text-white mb-0.5">{style.name}</h4>
                  <p className="text-[9px] text-slate-300 leading-normal">{style.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED EXECUTIVE BANNER */}
      <section className="py-16 px-6 bg-slate-900 text-white font-sans border-b border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest block">Featured Release</span>
            <h3 className="text-3xl md:text-4xl font-serif font-black">The Executive Collection</h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xl">
              Machined raw titanium wireframes engineered specifically for senior coding professionals, financial analysts, and corporate business leaders who require maximum ocular focus.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <button
              onClick={() => {
                setSelectedBrand('prada');
                document.getElementById('product-listing')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="py-3 px-8 bg-white text-slate-900 hover:bg-slate-100 transition-colors font-bold text-xs uppercase tracking-widest rounded-lg"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </section>

      {/* 4. FILTERS & PRODUCT LISTING */}
      <section id="product-listing" className="py-16 px-6 bg-white border-b border-slate-200 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sticky Left Sidebar Filters */}
          <aside className="lg:col-span-3 border border-slate-200 rounded-2xl p-6 space-y-6 lg:sticky lg:top-24 bg-white shadow-xs">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <span className="font-serif font-black text-sm text-slate-900">FILTERS</span>
              <button
                onClick={() => {
                  setSelectedBrand('');
                  setSelectedShape('');
                  setSelectedCategory('');
                  setPriceRange(10000);
                }}
                className="text-[10px] text-slate-500 font-bold hover:underline cursor-pointer"
              >
                Reset All
              </button>
            </div>

            {/* Price Max Slider */}
            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span>Max Price:</span>
                <span>{formatCurrency(priceRange)}</span>
              </div>
              <input
                type="range"
                min={1000}
                max={10000}
                step={250}
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
            </div>

            {/* Category Selectors */}
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider mb-3">Categories</h4>
              <div className="space-y-1 text-xs">
                {[
                  { slug: 'sunglasses', label: 'Sunglasses' },
                  { slug: 'computer-glasses', label: 'Computer Protection' },
                  { slug: 'reading-glasses', label: 'Optic Reading' },
                  { slug: 'sports-glasses', label: 'Athletic Sports' }
                ].map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => setSelectedCategory(selectedCategory === cat.slug ? '' : cat.slug)}
                    className={`w-full text-left py-1.5 px-2.5 rounded-lg border transition-all ${
                      selectedCategory === cat.slug ? 'border-slate-900 bg-slate-100 text-slate-900 font-bold' : 'border-transparent text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Frame shape filters */}
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider mb-3">Frame Shapes</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['round', 'oval', 'square', 'heart', 'diamond'].map((sh) => (
                  <button
                    key={sh}
                    onClick={() => setSelectedShape(selectedShape === sh ? '' : sh)}
                    className={`py-1.5 px-2 border rounded-lg text-center capitalize transition-colors ${
                      selectedShape === sh ? 'border-slate-900 bg-slate-900 text-white font-bold' : 'border-slate-200 text-slate-500 hover:border-slate-400'
                    }`}
                  >
                    {sh}
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider mb-3">Brands</h4>
              <div className="space-y-1 text-xs">
                {['Ray-Ban', 'Oakley', 'Gucci', 'Prada', 'Carrera', 'Police'].map((br) => (
                  <button
                    key={br}
                    onClick={() => setSelectedBrand(selectedBrand === br ? '' : br)}
                    className={`w-full text-left py-1.5 px-2.5 rounded-lg border transition-all ${
                      selectedBrand === br ? 'border-slate-900 bg-slate-900 text-white font-bold' : 'border-transparent text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {br}
                  </button>
                ))}
              </div>
            </div>

          </aside>

          {/* Product Grid (Span 9) */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Grid Top header */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-200 text-xs font-semibold">
              <span className="text-slate-400">
                Showing {filteredList.length} of {baseMenGlasses.length} Lenses
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none bg-white cursor-pointer"
              >
                <option value="newest">Sort: Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="best-rating">Best Rated</option>
              </select>
            </div>

            {/* Grid Container */}
            {isLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {Array(6)
                  .fill(0)
                  .map((_, idx) => (
                    <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden bg-white p-4 space-y-4 animate-pulse">
                      <div className="aspect-square bg-slate-50 rounded-xl w-full" />
                      <div className="space-y-2">
                        <div className="h-3 bg-slate-200 rounded w-1/3" />
                        <div className="h-4 bg-slate-200 rounded w-3/4" />
                        <div className="h-3 bg-slate-200 rounded w-1/2" />
                      </div>
                      <div className="h-8 bg-slate-200 rounded-xl w-full" />
                    </div>
                  ))}
              </div>
            ) : filteredList.length === 0 ? (
              <div className="text-center py-20 text-slate-400">
                <span className="text-4xl block mb-2">🕶️</span>
                <p className="text-xs font-semibold">No men's glasses match the selected filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {filteredList.map((product) => {
                  const isLiked = inWishlist(product.id);
                  const isComparing = compareList.some((p) => p.id === product.id);

                  return (
                    <div
                      key={product.id}
                      className="group border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                    >
                      {/* Image container */}
                      <div className="aspect-square bg-slate-50 relative overflow-hidden flex items-center justify-center p-4">
                        
                        {/* Wishlist */}
                        <button
                          onClick={() => {
                            toggleWishlist(product);
                            showToast.success(isLiked ? 'Removed from wishlist' : 'Added to wishlist');
                          }}
                          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md text-slate-900 hover:text-red-500 cursor-pointer transition-colors"
                        >
                          {isLiked ? <IoHeart className="text-red-500" size={16} /> : <IoHeartOutline size={16} />}
                        </button>

                        <Link to={`/shop/${product.id}`} className="w-full h-full flex items-center justify-center">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="max-h-[140px] w-auto object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                          />
                        </Link>

                        {/* Comparative checkbox toggle */}
                        <button
                          onClick={() => handleToggleCompare(product)}
                          className={`absolute top-3 left-3 z-10 text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1.5 bg-white ${
                            isComparing ? 'border-slate-900 bg-slate-900 text-white font-black shadow-xs' : 'border-slate-200 text-slate-500 hover:border-slate-800'
                          }`}
                        >
                          <IoSwapHorizontalOutline size={12} />
                          <span>{isComparing ? 'Comparing' : 'Compare'}</span>
                        </button>

                        {/* Add to Cart Slider (Desktop Only) */}
                        <div className="absolute inset-x-0 bottom-0 p-3 hidden md:block translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                          <button
                            onClick={() => {
                              addToCart(product, 1);
                              showToast.success('Added to cart!');
                            }}
                            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-colors"
                          >
                            <IoCartOutline size={16} />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="p-4 flex-grow flex flex-col justify-between space-y-2 font-sans">
                        <div>
                          <span className="text-[9px] text-accent uppercase font-bold tracking-widest block">
                            {product.brand}
                          </span>
                          <Link
                            to={`/shop/${product.id}`}
                            className="font-serif font-bold text-xs text-slate-900 hover:text-accent line-clamp-1 block transition-colors"
                          >
                            {product.name}
                          </Link>
                          <div className="flex items-center gap-1 mt-1">
                            <Rating value={product.rating} precision={0.1} readOnly size="small" />
                            <span className="text-[9px] text-slate-400">({product.reviewsCount})</span>
                          </div>
                        </div>

                        <div>
                          <p className="font-sans font-bold text-xs text-slate-900">
                            {formatCurrency(product.price)}
                          </p>
                          
                          {/* Add to Cart for Mobile */}
                          <button
                            onClick={() => {
                              addToCart(product, 1);
                              showToast.success('Added to cart!');
                            }}
                            className="md:hidden w-full bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors mt-2"
                          >
                            <IoCartOutline size={14} />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </section>

      {/* COMPARATIVE FLOATING DOCK SHELF */}
      <AnimatePresence>
        {compareList.length > 0 && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 shadow-2xl z-40 p-4 font-sans block"
          >
            <div className="max-w-5xl mx-auto flex items-center justify-between gap-6">
              <div className="hidden md:block">
                <h4 className="font-serif font-bold text-xs text-slate-900">Compare Eyewear</h4>
                <p className="text-[10px] text-slate-400">Compare specifications side-by-side.</p>
              </div>

              {/* Items row */}
              <div className="flex-1 flex gap-4 overflow-x-auto">
                {compareList.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-2 bg-slate-50 p-2 border border-slate-200 rounded-xl text-xs max-w-[200px]"
                  >
                    <img src={p.image} alt={p.name} className="w-8 h-8 object-contain mix-blend-multiply" />
                    <span className="font-bold truncate max-w-[100px] text-slate-900">{p.name}</span>
                    <button
                      onClick={() => handleToggleCompare(p)}
                      className="text-slate-400 hover:text-red-500 cursor-pointer"
                    >
                      <IoCloseOutline size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setCompareList([])}
                  className="px-3 py-2 border rounded-xl text-[10px] uppercase font-bold text-slate-500 cursor-pointer"
                >
                  Clear
                </button>
                <button
                  onClick={() => {
                    showToast.info(`Comparing: ${compareList.map(p => p.name).join(', ')}`);
                  }}
                  className="px-4 py-2 bg-slate-900 text-white text-[10px] uppercase font-bold rounded-xl cursor-pointer"
                >
                  Compare Specs
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. WHY CHOOSE MEN'S COLLECTION */}
      <section className="py-16 px-6 bg-slate-50 border-b border-slate-200 font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-lg mx-auto mb-12">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest block mb-2">
              Performance
            </span>
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              Why Men's Choice?
            </h2>
            <div className="h-0.5 w-10 bg-slate-900 mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseMen.map((card, idx) => (
              <div
                key={idx}
                className="p-8 border border-slate-200 bg-white rounded-2xl text-center flex flex-col items-center justify-between shadow-xs hover:shadow-md transition-shadow"
              >
                <span className="text-3xl mb-4">{card.icon}</span>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 mb-2">{card.title}</h3>
                  <p className="text-[11px] text-slate-500 leading-normal">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section className="py-16 px-6 bg-white border-b border-slate-200 font-sans">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest block mb-2">Reviews</span>
            <h3 className="text-3xl font-serif font-black text-slate-900">Verified Buyer Reviews</h3>
          </div>
          <div className="space-y-6">
            {menReviews.map((rev, idx) => (
              <div key={idx} className="p-6 border border-slate-200 bg-slate-50 rounded-2xl flex gap-4 items-start">
                <img src={rev.photo} alt={rev.name} className="w-12 h-12 rounded-full object-cover border border-slate-300" />
                <div className="space-y-1">
                  <Rating value={rev.rating} readOnly size="small" />
                  <p className="text-xs text-slate-600 italic">"{rev.text}"</p>
                  <p className="text-[10px] font-bold text-slate-900">{rev.name}, {rev.city} - <span className="text-green-600">Verified Buyer</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NEWSLETTER */}
      <section className="py-16 px-6 bg-slate-950 text-white font-sans text-center">
        <div className="max-w-xl mx-auto space-y-6">
          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest block">
            Vault Club
          </span>
          <h2 className="text-3xl font-serif font-black">Join The Newsletter</h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
            Subscribe to receive direct invites to private designer lens launches and 15% discount coupons.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow px-5 py-3.5 rounded-xl border border-transparent focus:border-slate-400 focus:outline-none bg-white/10 placeholder-white/40 text-xs font-semibold text-white"
            />
            <button className="px-6 py-3.5 bg-white text-slate-900 hover:bg-slate-100 transition-colors text-xs font-bold rounded-xl whitespace-nowrap tracking-wide uppercase cursor-pointer">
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
