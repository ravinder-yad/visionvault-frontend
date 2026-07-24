import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import useProducts from '../../hooks/useProducts';
import ProductCard from '../../components/cards/ProductCard';
import QuickViewModal from '../../components/modals/QuickViewModal';
import { categories, faceShapes } from '../../data/categories';
import { brands } from '../../data/brands';
import { IoFilterOutline, IoCloseOutline } from 'react-icons/io5';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // URL States
  const categoryFilter = searchParams.get('category') || '';
  const brandFilter = searchParams.get('brand') || '';
  const genderFilter = searchParams.get('gender') || '';
  const faceShapeFilter = searchParams.get('faceShape') || '';
  const searchFilter = searchParams.get('search') || '';
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Quick View States
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const { data: rawProducts, loading } = useProducts({
    category: categoryFilter,
    brand: brandFilter,
    gender: genderFilter,
    faceShape: faceShapeFilter,
    search: searchFilter,
  });

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isFiltering, setIsFiltering] = useState(false);

  useEffect(() => {
    setIsFiltering(true);
    const timer = setTimeout(() => {
      setIsFiltering(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [categoryFilter, brandFilter, genderFilter, faceShapeFilter, searchFilter, sortBy]);

  useEffect(() => {
    let sorted = [...rawProducts];
    if (sortBy === 'price-low') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    setFilteredProducts(sorted);
  }, [rawProducts, sortBy]);

  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchParams({});
    setSortBy('featured');
  };

  const handleOpenQuickView = (product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Shop Luxury Eyewear & Frames Online | VisionVault</title>
        <meta name="description" content="Browse our luxury eyewear catalog. Filter by gender, frame categories, top brands, or face shapes to find your ideal glasses match." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-6 py-8 font-sans">
        {/* Page Title */}
        <div className="border-b border-border pb-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-black text-primary">SHOP FRAMES</h1>
            {searchFilter && (
              <p className="text-xs text-gray-500 mt-1">
                Showing results for "<span className="font-semibold">{searchFilter}</span>"
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 border border-border px-4 py-2 rounded-xl text-xs font-semibold hover:border-primary transition-all cursor-pointer bg-white"
            >
              <IoFilterOutline size={16} />
              <span>Filters</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-border rounded-xl px-4 py-2 text-xs font-semibold focus:outline-none bg-white cursor-pointer"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Content Columns */}
        <div className="flex gap-8 relative items-start">
          
          {/* FILTER PANEL (Desktop Sidebar) */}
          <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-24 bg-white border border-border rounded-xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-border mb-6">
              <h3 className="font-serif font-bold text-sm text-primary tracking-wide">Filters</h3>
              <button
                onClick={clearAllFilters}
                className="text-xs text-accent hover:underline font-semibold cursor-pointer"
              >
                Clear All
              </button>
            </div>

            {/* Filter Section: Categories */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Categories</h4>
              <ul className="space-y-1.5 text-xs text-gray-500">
                <li>
                  <button
                    onClick={() => updateFilter('category', '')}
                    className={`text-left w-full py-1 hover:text-accent font-medium ${!categoryFilter ? 'text-accent font-bold' : ''}`}
                  >
                    All Categories
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => updateFilter('category', cat.slug)}
                      className={`text-left w-full py-1 hover:text-accent font-medium ${categoryFilter === cat.slug ? 'text-accent font-bold' : ''}`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Filter Section: Gender */}
            <div className="mb-6 border-t border-border pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Gender</h4>
              <ul className="space-y-1.5 text-xs text-gray-500">
                {['', 'men', 'women', 'unisex'].map((gender) => (
                  <li key={gender}>
                    <button
                      onClick={() => updateFilter('gender', gender)}
                      className={`text-left w-full py-1 hover:text-accent font-medium capitalize ${
                        genderFilter === gender ? 'text-accent font-bold' : ''
                      }`}
                    >
                      {gender === '' ? 'All Genders' : gender}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Filter Section: Face Shapes */}
            <div className="mb-6 border-t border-border pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Face Shape</h4>
              <ul className="space-y-1.5 text-xs text-gray-500">
                <li>
                  <button
                    onClick={() => updateFilter('faceShape', '')}
                    className={`text-left w-full py-1 hover:text-accent font-medium ${!faceShapeFilter ? 'text-accent font-bold' : ''}`}
                  >
                    All Shapes
                  </button>
                </li>
                {faceShapes.map((shape) => (
                  <li key={shape.id}>
                    <button
                      onClick={() => updateFilter('faceShape', shape.id)}
                      className={`text-left w-full py-1 hover:text-accent font-medium ${faceShapeFilter === shape.id ? 'text-accent font-bold' : ''}`}
                    >
                      {shape.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Filter Section: Brands */}
            <div className="border-t border-border pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Brands</h4>
              <ul className="space-y-1.5 text-xs text-gray-500">
                <li>
                  <button
                    onClick={() => updateFilter('brand', '')}
                    className={`text-left w-full py-1 hover:text-accent font-medium ${!brandFilter ? 'text-accent font-bold' : ''}`}
                  >
                    All Brands
                  </button>
                </li>
                {brands.map((brand) => (
                  <li key={brand.id}>
                    <button
                      onClick={() => updateFilter('brand', brand.id)}
                      className={`text-left w-full py-1 hover:text-accent font-medium ${brandFilter === brand.id ? 'text-accent font-bold' : ''}`}
                    >
                      {brand.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* PRODUCT GRID */}
          <div className="flex-1">
            {loading || isFiltering ? (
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
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-light-gray rounded-xl border border-border px-6">
                <span className="text-3xl mb-4 block">🕶️</span>
                <h3 className="text-lg font-serif font-bold text-primary mb-2">No Frames Found</h3>
                <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">
                  We couldn't find any eyewear styles that match your exact filter combination. Try clearing some selections.
                </p>
                <button onClick={clearAllFilters} className="btn-primary text-xs font-semibold py-2 px-5 cursor-pointer">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onQuickView={handleOpenQuickView} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE FILTERS DRAWER */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileFiltersOpen(false)} />
          <div className="relative w-4/5 max-w-xs h-full bg-white shadow-xl z-10 p-6 flex flex-col font-sans">
            <div className="flex items-center justify-between pb-4 border-b border-border mb-6">
              <h3 className="font-serif font-bold text-sm text-primary tracking-wide">Filters</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    clearAllFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="text-xs text-accent hover:underline font-semibold cursor-pointer"
                >
                  Clear All
                </button>
                <button onClick={() => setMobileFiltersOpen(false)} className="text-primary hover:text-accent cursor-pointer">
                  <IoCloseOutline size={24} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-6 text-sm">
              {/* Category */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Categories</h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => updateFilter('category', '')}
                    className={`px-3 py-1.5 border text-xs rounded-full ${
                      !categoryFilter ? 'border-primary bg-primary text-white' : 'border-border text-gray-500'
                    }`}
                  >
                    All
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => updateFilter('category', cat.slug)}
                      className={`px-3 py-1.5 border text-xs rounded-full ${
                        categoryFilter === cat.slug ? 'border-primary bg-primary text-white' : 'border-border text-gray-500'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gender */}
              <div className="border-t border-border pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Gender</h4>
                <div className="flex flex-wrap gap-2">
                  {['', 'men', 'women', 'unisex'].map((g) => (
                    <button
                      key={g}
                      onClick={() => updateFilter('gender', g)}
                      className={`px-3 py-1.5 border text-xs rounded-full capitalize ${
                        genderFilter === g ? 'border-primary bg-primary text-white' : 'border-border text-gray-500'
                      }`}
                    >
                      {g === '' ? 'All' : g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Face Shape */}
              <div className="border-t border-border pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Face Shape</h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => updateFilter('faceShape', '')}
                    className={`px-3 py-1.5 border text-xs rounded-full ${
                      !faceShapeFilter ? 'border-primary bg-primary text-white' : 'border-border text-gray-500'
                    }`}
                  >
                    All Shapes
                  </button>
                  {faceShapes.map((shape) => (
                    <button
                      key={shape.id}
                      onClick={() => updateFilter('faceShape', shape.id)}
                      className={`px-3 py-1.5 border text-xs rounded-full ${
                        faceShapeFilter === shape.id ? 'border-primary bg-primary text-white' : 'border-border text-gray-500'
                      }`}
                    >
                      {shape.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="border-t border-border pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Brands</h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => updateFilter('brand', '')}
                    className={`px-3 py-1.5 border text-xs rounded-full ${
                      !brandFilter ? 'border-primary bg-primary text-white' : 'border-border text-gray-500'
                    }`}
                  >
                    All Brands
                  </button>
                  {brands.map((brand) => (
                    <button
                      key={brand.id}
                      onClick={() => updateFilter('brand', brand.id)}
                      className={`px-3 py-1.5 border text-xs rounded-full ${
                        brandFilter === brand.id ? 'border-primary bg-primary text-white' : 'border-border text-gray-500'
                      }`}
                    >
                      {brand.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="btn-primary w-full text-xs font-bold py-3 mt-6 cursor-pointer"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}

      {/* Global Quick View */}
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
