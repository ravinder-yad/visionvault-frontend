import React, { useState, useEffect } from 'react';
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
  IoLaptopOutline,
  IoShieldCheckmarkOutline,
  IoEyeOutline,
  IoSparklesOutline,
  IoHeartOutline,
  IoHeart,
  IoCartOutline,
  IoChevronDownOutline,
  IoHelpCircleOutline,
  IoSwapHorizontalOutline,
  IoCloseOutline
} from 'react-icons/io5';

// Benefits with luxury icons and descriptions
const benefits = [
  { title: 'Blue Light Filter', desc: 'Blocks 99% of digital HEV blue-screen wavelengths.', icon: '🔵' },
  { title: 'Reduces Fatigue', desc: 'Relaxes ciliary muscles to eliminate headache strains.', icon: '👁️' },
  { title: 'Anti Reflection', desc: 'Eliminates glare from office overhead lights.', icon: '✨' },
  { title: 'Crystal Clear', desc: 'High-index clarity without yellow color distortion.', icon: '💎' },
  { title: 'TR90 & Titanium', desc: 'Lightweight frames built for all-day comfort.', icon: '🛡️' },
  { title: 'UV Protection', desc: 'UV400 blockage shields outdoor glare as well.', icon: '☀️' },
];

// Target groups
const categories = [
  { name: 'Office', image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=400&q=80', desc: 'Sleek professional frames' },
  { name: 'Gaming', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', desc: 'High contrast amber tints' },
  { name: 'Programmers', image: 'https://images.unsplash.com/photo-1502685906056-78f99e4bb7be?auto=format&fit=crop&w=400&q=80', desc: 'Featherlight titanium fits' },
  { name: 'Work From Home', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80', desc: 'Casual, flexible shapes' }
];

// Calculator data styled around brand
const calculatorRoles = {
  student: { hours: '6–8 hours', desc: 'You spend long hours reading e-books and attending online lectures.', recommend: 'Zero Power Blue-Cut standard lenses with TR90 lightweight frames.' },
  employee: { hours: '8–10 hours', desc: 'You are exposed to constant office monitors and dry overhead lighting.', recommend: 'Premium Blue Cut + Anti-Reflective coatings with classic metal rims.' },
  programmer: { hours: '10–12 hours', desc: 'You work late night coding sessions. Screen contrast must be optimized.', recommend: 'Japanese Titanium frames paired with double-shield UV & Blue Glare block.' },
  gamer: { hours: '8+ hours', desc: 'High frame rates and intense screen glare require quick visual response.', recommend: 'High-Contrast Amber Blue Cut lenses to reduce glare and increase focus.' },
  designer: { hours: '7–9 hours', desc: 'Color accuracy is crucial for your design canvases and layouts.', recommend: 'High-Definition Clear Blue-Shield lenses with 0% yellow shift.' }
};

// FAQ data
const faqs = [
  { q: 'What are Blue Light Glasses?', a: 'They are specially coated glasses designed to filter out high-energy visible (HEV) blue light wavelengths emitted by screens, reducing strain.' },
  { q: 'Do they actually work?', a: 'Yes. By reducing visual glare and blocking light that suppresses melatonin, they help soothe dry eyes and improve sleep quality.' },
  { q: 'Can I wear them all day?', a: 'Absolutely. Our clear blue-shield lenses double as daily eyewear protection both indoors and outdoors.' },
  { q: 'Can I use them with prescription power?', a: 'Yes. You can select custom single-vision or progressive power options during lens configuration.' },
  { q: 'What is the warranty coverage?', a: 'VisionVault offers 1 year warranty on all premium coatings and frame structures.' }
];

export default function ComputerGlasses() {
  const { addToCart } = useCart();
  const { toggleWishlist, inWishlist } = useWishlist();

  // Filters state
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedShape, setSelectedShape] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [priceRange, setPriceRange] = useState(10000);
  const [sortBy, setSortBy] = useState('newest');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [selectedBrand, selectedShape, selectedMaterial, priceRange, sortBy]);

  // Calculator state
  const [activeRole, setActiveRole] = useState('programmer');

  // Quick View
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  // Compare Eyewear list
  const [compareList, setCompareList] = useState([]);

  // Quiz State
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState({ shape: '', hours: '', style: '' });
  const [quizRecommendation, setQuizRecommendation] = useState([]);

  // Filter products where category === 'computer-glasses'
  const baseComputerGlasses = products.filter((p) => p.category === 'computer-glasses');

  // Apply filters
  const getFiltered = () => {
    let list = [...baseComputerGlasses];

    if (selectedBrand) {
      list = list.filter((p) => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    }
    if (selectedShape) {
      list = list.filter((p) => p.faceShape === selectedShape || p.faceShape === 'any');
    }
    if (selectedMaterial) {
      list = list.filter((p) => {
        const materialStr = p.specs[0].toLowerCase();
        return materialStr.includes(selectedMaterial.toLowerCase());
      });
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

  const handleStartQuiz = () => {
    setQuizOpen(true);
    setQuizStep(1);
  };

  const handleQuizAnswer = (key, value) => {
    const updatedAnswers = { ...quizAnswers, [key]: value };
    setQuizAnswers(updatedAnswers);

    if (quizStep < 3) {
      setQuizStep((s) => s + 1);
    } else {
      const matches = baseComputerGlasses
        .filter((p) => p.faceShape === updatedAnswers.shape || p.faceShape === 'any')
        .slice(0, 2);
      setQuizRecommendation(matches.length > 0 ? matches : baseComputerGlasses.slice(0, 2));
      setQuizStep(4);
    }
  };

  const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <>
      <Helmet>
        <title>Premium Computer Glasses & Blue Cut Eyewear | VisionVault</title>
        <meta
          name="description"
          content="Protect your screen focus with premium blue cut, anti-glare, and UV-shield computer glasses. Fit with prescription or zero power lenses."
        />
      </Helmet>

      {/* 1. HERO BANNER */}
      <section className="relative w-full min-h-[70vh] bg-gradient-to-br from-light-gray via-white to-white border-b border-border py-16 px-6 font-sans flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-12 right-12 w-96 h-96 bg-accent/3 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          {/* Left Column: Heading details */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <span className="text-[10px] text-accent bg-accent/10 border border-accent/20 uppercase font-black tracking-widest px-3 py-1 rounded-full inline-block">
              Computer Glasses
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-black text-primary leading-tight tracking-tight">
              Protect Your Eyes<br />
              <span className="text-accent">While You Work</span>
            </h1>
            <p className="text-xs md:text-sm text-gray-500 max-w-md leading-relaxed">
              Eliminate screen headaches, fatigue, and dry eyes. Engineered with premium anti-reflective coatings and zero-distortion clear blue cut filters.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a href="#product-listing" className="btn-primary text-xs uppercase tracking-widest font-bold">
                Shop Collection
              </a>
              <button
                onClick={handleStartQuiz}
                className="btn-secondary text-xs uppercase tracking-widest font-bold"
              >
                Find My Style
              </button>
            </div>
          </div>

          {/* Right Column: Graphic image & floating badges */}
          <div className="lg:col-span-6 flex justify-center relative min-h-[300px]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] bg-accent/5 rounded-full" />
            </div>

            <img
              src="https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80"
              alt="Professional using screens with protection"
              className="max-h-[280px] sm:max-h-[350px] w-auto rounded-2xl object-cover border border-border shadow-lg relative z-10"
            />

            {/* Floating benefits card list */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 right-4 z-20 bg-white border border-border p-4 rounded-2xl shadow-lg space-y-2.5 hidden sm:block max-w-[200px]"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <IoSparklesOutline className="text-accent animate-pulse" />
                <span>Lens Specs</span>
              </div>
              <div className="text-[10px] text-gray-500 font-semibold space-y-1">
                <p>✓ Blue Light Shield</p>
                <p>✓ Anti Glare Filter</p>
                <p>✓ UV400 Protection</p>
                <p>✓ Scratch-Resistant</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. BENEFITS SECTION */}
      <section className="py-16 px-6 bg-white border-b border-border font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-lg mx-auto mb-12">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Daily Defense
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Why Computer Glasses?
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, idx) => (
              <div
                key={idx}
                className="p-6 border border-border bg-light-gray rounded-2xl flex gap-4 items-start hover:shadow-lg transition-shadow duration-300"
              >
                <span className="text-2xl p-2.5 bg-white border border-border rounded-xl shadow-xs">
                  {b.icon}
                </span>
                <div>
                  <h3 className="font-bold text-sm text-primary mb-1">{b.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔥 MOCK SCREEN TIME CALCULATOR */}
      <section className="py-16 px-6 bg-light-gray/40 border-b border-border font-sans">
        <div className="max-w-4xl mx-auto bg-white border border-border p-8 rounded-3xl shadow-sm">
          <div className="text-center mb-8">
            <span className="text-[9px] text-accent uppercase font-black tracking-widest block mb-2">
              Visual Risk Analyzer
            </span>
            <h3 className="text-2xl font-serif font-bold text-primary">
              Calculate Screen Time
            </h3>
            <p className="text-xs text-gray-400 mt-1 font-medium">Select your primary role below to analyze screen exposures.</p>
          </div>

          {/* Role selector grids */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
            {Object.keys(calculatorRoles).map((role) => (
              <button
                key={role}
                onClick={() => setActiveRole(role)}
                className={`py-3 px-4 border rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                  activeRole === role
                    ? 'border-primary bg-primary text-white shadow-sm'
                    : 'border-border text-gray-500 hover:border-gray-400 bg-white'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Calculator Output response box */}
          <div className="p-6 bg-light-gray border border-accent/20 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-[10px] text-accent uppercase font-bold tracking-wider">
                Average Exposure: {calculatorRoles[activeRole].hours} daily
              </span>
              <p className="text-xs text-gray-600 font-medium font-sans">
                {calculatorRoles[activeRole].desc}
              </p>
              <p className="text-sm font-semibold text-primary">
                💡 <span className="text-accent">Recommendation:</span> {calculatorRoles[activeRole].recommend}
              </p>
            </div>
            <a
              href="#product-listing"
              className="px-5 py-3 bg-primary hover:bg-[#222222] text-white text-xs font-bold rounded-xl whitespace-nowrap tracking-wide uppercase transition-colors"
            >
              Shop Lenses Now
            </a>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY TARGET GROUP */}
      <section className="py-16 px-6 bg-white border-b border-border font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-lg mx-auto mb-12">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Lifestyles
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Shop By Profile
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((c, idx) => (
              <div
                key={idx}
                className="group border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-end h-56 relative bg-light-gray cursor-pointer"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="relative z-10 p-5 text-white">
                  <h4 className="font-bold text-sm text-white mb-0.5">{c.name}</h4>
                  <p className="text-[10px] text-gray-300 leading-normal">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FILTERS & PRODUCT LISTING */}
      <section id="product-listing" className="py-16 px-6 bg-white border-b border-border font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sticky Left Sidebar Filters */}
          <aside className="lg:col-span-3 border border-border rounded-2xl p-6 space-y-6 lg:sticky lg:top-24 bg-white shadow-sm">
            <div className="flex justify-between items-center pb-4 border-b border-border">
              <span className="font-serif font-black text-sm text-primary">FILTERS</span>
              <button
                onClick={() => {
                  setSelectedBrand('');
                  setSelectedShape('');
                  setSelectedMaterial('');
                  setPriceRange(10000);
                }}
                className="text-[10px] text-accent font-bold hover:underline cursor-pointer"
              >
                Reset All
              </button>
            </div>

            {/* Brands */}
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider mb-3">Brands</h4>
              <div className="space-y-2 text-xs">
                {['Ray-Ban', 'Oakley', 'Gucci', 'Prada', 'Gentle Monster', 'Police'].map((br) => (
                  <button
                    key={br}
                    onClick={() => setSelectedBrand(selectedBrand === br ? '' : br)}
                    className={`w-full text-left py-1.5 px-2.5 rounded-lg border transition-all ${
                      selectedBrand === br ? 'border-primary bg-primary text-white font-bold' : 'border-transparent text-gray-500 hover:bg-light-gray'
                    }`}
                  >
                    {br}
                  </button>
                ))}
              </div>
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
                step={200}
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
              />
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
                      selectedShape === sh ? 'border-primary bg-primary text-white font-bold' : 'border-border text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    {sh}
                  </button>
                ))}
              </div>
            </div>

            {/* Frame material filters */}
            <div>
              <h4 className="text-xs uppercase font-bold tracking-wider mb-3">Material</h4>
              <div className="space-y-2 text-xs">
                {['Titanium', 'Acetate'].map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setSelectedMaterial(selectedMaterial === mat ? '' : mat)}
                    className={`w-full text-left py-1.5 px-2.5 rounded-lg border transition-all ${
                      selectedMaterial === mat ? 'border-primary bg-primary text-white font-bold' : 'border-transparent text-gray-500 hover:bg-light-gray'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

          </aside>

          {/* Product Grid (Span 9) */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Grid Top header */}
            <div className="flex justify-between items-center pb-4 border-b border-border text-xs font-semibold">
              <span className="text-gray-400">
                Showing {filteredList.length} of {baseComputerGlasses.length} Lenses
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-border rounded-xl px-3 py-1.5 focus:outline-none bg-white cursor-pointer"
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
                    <div key={idx} className="border border-border rounded-2xl overflow-hidden bg-white p-4 space-y-4 animate-pulse">
                      <div className="aspect-square bg-light-gray rounded-xl w-full" />
                      <div className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-1/3" />
                        <div className="h-4 bg-gray-200 rounded w-3/4" />
                        <div className="h-3 bg-gray-200 rounded w-1/2" />
                      </div>
                      <div className="h-8 bg-gray-200 rounded-xl w-full" />
                    </div>
                  ))}
              </div>
            ) : filteredList.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <span className="text-4xl block mb-2">🕶️</span>
                <p className="text-xs font-semibold">No computer glasses match the selected filters.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {filteredList.map((product) => {
                  const isLiked = inWishlist(product.id);
                  const isComparing = compareList.some((p) => p.id === product.id);

                  return (
                    <div
                      key={product.id}
                      className="group border border-border rounded-2xl overflow-hidden bg-white shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                    >
                      {/* Visual Image container */}
                      <div className="aspect-square bg-light-gray relative overflow-hidden flex items-center justify-center p-4">
                        
                        {/* Wishlist toggle */}
                        <button
                          onClick={() => {
                            toggleWishlist(product);
                            showToast.success(isLiked ? 'Removed from wishlist' : 'Added to wishlist');
                          }}
                          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md text-primary hover:text-red-500 cursor-pointer transition-colors"
                        >
                          {isLiked ? <IoHeart className="text-red-500" size={16} /> : <IoHeartOutline size={16} />}
                        </button>

                        {/* Comparative checkbox toggle */}
                        <button
                          onClick={() => handleToggleCompare(product)}
                          className={`absolute top-3 left-3 z-10 text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1.5 bg-white ${
                            isComparing ? 'border-primary bg-primary text-white font-black shadow-xs' : 'border-border text-gray-500 hover:border-primary'
                          }`}
                        >
                          <IoSwapHorizontalOutline size={12} />
                          <span>{isComparing ? 'Comparing' : 'Compare'}</span>
                        </button>

                        <Link to={`/shop/${product.id}`} className="w-full h-full flex items-center justify-center">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="max-h-[140px] w-auto object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                          />
                        </Link>

                        {/* Add to Cart Slider (Desktop Only) */}
                        <div className="absolute inset-x-0 bottom-0 p-3 hidden md:block translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                          <button
                            onClick={() => {
                              addToCart(product, 1);
                              showToast.success('Added to cart!');
                            }}
                            className="w-full bg-primary hover:bg-[#222222] text-white py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-colors"
                          >
                            <IoCartOutline size={16} />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="p-4 flex-grow flex flex-col justify-between space-y-2">
                        <div>
                          <span className="text-[9px] text-accent uppercase font-bold tracking-widest block">
                            {product.brand}
                          </span>
                          <Link
                            to={`/shop/${product.id}`}
                            className="font-serif font-bold text-xs text-primary hover:text-accent line-clamp-1 block transition-colors"
                          >
                            {product.name}
                          </Link>
                          <div className="flex items-center gap-1 mt-1">
                            <Rating value={product.rating} precision={0.1} readOnly size="small" />
                            <span className="text-[9px] text-gray-400">({product.reviewsCount})</span>
                          </div>
                        </div>

                        <div>
                          <p className="font-sans font-bold text-xs text-primary">
                            {formatCurrency(product.price)}
                          </p>
                          
                          {/* Add to Cart for Mobile */}
                          <button
                            onClick={() => {
                              addToCart(product, 1);
                              showToast.success('Added to cart!');
                            }}
                            className="md:hidden w-full bg-primary hover:bg-[#222222] text-white py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors mt-2"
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
            className="fixed bottom-0 left-0 w-full bg-white border-t border-border shadow-2xl z-40 p-4 font-sans block animate-fade-in"
          >
            <div className="max-w-5xl mx-auto flex items-center justify-between gap-6">
              <div className="hidden md:block">
                <h4 className="font-serif font-bold text-xs text-primary">Compare Eyewear</h4>
                <p className="text-[10px] text-gray-400">Compare specifications side-by-side.</p>
              </div>

              {/* Items row */}
              <div className="flex-1 flex gap-4 overflow-x-auto">
                {compareList.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-2 bg-light-gray p-2 border border-border rounded-xl text-xs max-w-[200px]"
                  >
                    <img src={p.image} alt={p.name} className="w-8 h-8 object-contain mix-blend-multiply" />
                    <span className="font-bold truncate max-w-[100px] text-primary">{p.name}</span>
                    <button
                      onClick={() => handleToggleCompare(p)}
                      className="text-gray-400 hover:text-red-500 cursor-pointer"
                    >
                      <IoCloseOutline size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setCompareList([])}
                  className="px-3 py-2 border rounded-xl text-[10px] uppercase font-bold text-gray-500 cursor-pointer"
                >
                  Clear
                </button>
                <button
                  onClick={() => {
                    showToast.info(`Comparing: ${compareList.map(p => p.name).join(', ')}`);
                  }}
                  className="px-4 py-2 bg-primary hover:bg-[#222222] text-white text-[10px] uppercase font-bold rounded-xl cursor-pointer"
                >
                  Compare Specs
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. AI STYLE RECOMMENDATION QUIZ MODAL */}
      <AnimatePresence>
        {quizOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white max-w-lg w-full p-8 rounded-3xl shadow-2xl relative font-sans text-primary border border-accent/20"
            >
              <button
                onClick={() => setQuizOpen(false)}
                className="absolute top-4 right-4 text-primary hover:text-accent cursor-pointer"
              >
                <IoCloseOutline size={28} />
              </button>

              {quizStep === 1 && (
                <div className="text-center space-y-6">
                  <span className="text-[10px] text-accent font-black uppercase tracking-wider block">
                    AI Eyewear Assistant
                  </span>
                  <h3 className="text-2xl font-serif font-bold">1. What is your Face Shape?</h3>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    {['round', 'oval', 'square', 'heart', 'diamond'].map((sh) => (
                      <button
                        key={sh}
                        onClick={() => handleQuizAnswer('shape', sh)}
                        className="py-3.5 border border-border hover:border-accent rounded-xl font-bold capitalize bg-light-gray hover:bg-accent/10 cursor-pointer"
                      >
                        {sh} Face
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {quizStep === 2 && (
                <div className="text-center space-y-6">
                  <span className="text-[10px] text-accent font-black uppercase tracking-wider block">
                    AI Eyewear Assistant
                  </span>
                  <h3 className="text-2xl font-serif font-bold">2. Daily screen time exposure?</h3>
                  <div className="space-y-2 text-xs">
                    {['2-5 hours', '5-8 hours', '8+ hours'].map((h) => (
                      <button
                        key={h}
                        onClick={() => handleQuizAnswer('hours', h)}
                        className="w-full py-3.5 border border-border hover:border-accent rounded-xl font-bold bg-light-gray hover:bg-accent/10 cursor-pointer text-center"
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {quizStep === 3 && (
                <div className="text-center space-y-6">
                  <span className="text-[10px] text-accent font-black uppercase tracking-wider block">
                    AI Eyewear Assistant
                  </span>
                  <h3 className="text-2xl font-serif font-bold">3. Style Preference?</h3>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    {['classic', 'bold', 'minimalist', 'sports'].map((st) => (
                      <button
                        key={st}
                        onClick={() => handleQuizAnswer('style', st)}
                        className="py-3.5 border border-border hover:border-accent rounded-xl font-bold capitalize bg-light-gray hover:bg-accent/10 cursor-pointer"
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {quizStep === 4 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <span className="text-[10px] text-accent font-black uppercase tracking-wider">Matches Generated</span>
                    <h3 className="text-xl font-serif font-bold text-primary mt-1">Recommended Lenses For You</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {quizRecommendation.map((p) => (
                      <div
                        key={p.id}
                        className="p-4 border border-border rounded-2xl bg-light-gray flex flex-col justify-between h-48"
                      >
                        <div className="flex justify-center mb-2">
                          <img src={p.image} alt={p.name} className="max-h-[70px] object-contain mix-blend-multiply" />
                        </div>
                        <h4 className="font-bold text-[10px] text-primary truncate text-center">{p.name}</h4>
                        <button
                          onClick={() => {
                            addToCart(p, 1);
                            setQuizOpen(false);
                            showToast.success('Match added to cart!');
                          }}
                          className="w-full bg-primary hover:bg-[#222222] text-white py-1.5 rounded-lg text-[9px] font-bold tracking-wide uppercase mt-2"
                        >
                          Add to Cart
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="text-center pt-2">
                    <button
                      onClick={() => setQuizOpen(false)}
                      className="text-xs font-bold text-accent hover:underline cursor-pointer"
                    >
                      Close Quiz View
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 8. LENS TECHNOLOGY TIMELINE CARDS */}
      <section className="py-16 px-6 bg-light-gray/40 border-b border-border font-sans">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-lg mx-auto mb-16">
            <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
              Optical Craft
            </span>
            <h2 className="text-3xl font-serif font-bold text-primary">
              Lens Tech Layers
            </h2>
            <div className="h-0.5 w-10 bg-accent mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              { num: '01', title: 'Blue Cut Filter', desc: 'HEV blue absorption molecules infused.' },
              { num: '02', title: 'Anti Reflection', desc: 'Eliminates digital display halos.' },
              { num: '03', title: 'UV Block Shield', desc: 'Full UV400 atmospheric protection.' },
              { num: '04', title: 'Scratch Guard', desc: 'Hardened shield prevents surface marks.' },
              { num: '05', title: 'HD Vision Clarity', desc: 'Polished to perfect optical precision.' },
            ].map((step, idx) => (
              <div key={idx} className="relative p-6 bg-white border border-border rounded-2xl flex flex-col justify-between shadow-xs">
                <span className="text-3xl font-black text-accent/15 absolute top-4 right-4">{step.num}</span>
                <div className="mt-8">
                  <h3 className="font-bold text-xs text-primary mb-2">{step.title}</h3>
                  <p className="text-[10px] text-gray-400 leading-normal">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FEATURED BANNER */}
      <section className="relative w-full h-[35vh] flex items-center justify-center overflow-hidden font-sans border-b border-border">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=1200&q=80"
            alt="Office Eyewear"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70 mix-blend-multiply" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">Featured Release</span>
          <h3 className="text-2xl md:text-4xl font-serif font-bold text-white mb-4">Premium Office Collection</h3>
          <p className="text-xs text-gray-300 mb-6">Starting at ₹1,499. Includes case & cleaner.</p>
          <a href="#product-listing" className="btn-primary inline-block tracking-wider text-[10px] uppercase py-3 px-6 rounded-xl shadow-md transition-all">
            Shop Now
          </a>
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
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
            {faqs.map((faq, idx) => {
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

      {/* 11. NEWSLETTER */}
      <section className="py-16 px-6 bg-gradient-to-r from-primary to-[#222222] text-white font-sans text-center border-t border-border">
        <div className="max-w-xl mx-auto space-y-6">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block">
            Vault Club
          </span>
          <h2 className="text-3xl font-serif font-black">Join The Newsletter</h2>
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
