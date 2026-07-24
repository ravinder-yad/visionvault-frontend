import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../../sections/Home/Hero';
import Categories from '../../sections/Home/Categories';
import FaceShapeGuide from '../../sections/Home/FaceShapeGuide';
import BestSellers from '../../sections/Home/BestSellers';
import NewArrivalsSlider from '../../sections/Home/NewArrivalsSlider';
import Brands from '../../sections/Home/Brands';
import LuxuryBanner from '../../sections/Home/LuxuryBanner';
import FlashSale from '../../sections/Home/FlashSale';
import TrendingProducts from '../../sections/Home/TrendingProducts';
import WhyUs from '../../sections/Home/WhyUs';
import VirtualTryOn from '../../sections/Home/VirtualTryOn';
import Testimonials from '../../sections/Home/Testimonials';
import Instagram from '../../sections/Home/Instagram';
import Blog from '../../sections/Home/Blog';
import Newsletter from '../../sections/Home/Newsletter';
import QuickViewModal from '../../components/modals/QuickViewModal';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const handleOpenQuickView = (product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const handleCloseQuickView = () => {
    setIsQuickViewOpen(false);
    setSelectedProduct(null);
  };

  return (
    <>
      <Helmet>
        <title>VisionVault | Premium Handcrafted Eyewear & Sunglasses</title>
        <meta
          name="description"
          content="Buy premium, hand-finished eyewear crafted from cotton-based Italian acetates and block titanium. Custom prescription lenses, polarized sunglasses, and digital filters."
        />
      </Helmet>

      {/* 3. Hero Slider */}
      <Hero />

      {/* 4. Curated Categories */}
      <Categories />

      {/* 5. Interactive Shop by Face Shape Advisor */}
      <FaceShapeGuide />

      {/* 6. Best Sellers Grid */}
      <BestSellers onQuickView={handleOpenQuickView} />

      {/* 7. New Arrivals Horizontal Slider */}
      <NewArrivalsSlider onQuickView={handleOpenQuickView} />

      {/* 8. Partner Brand Marquee Scroll */}
      <Brands />

      {/* 9. Full Width Luxury Banner */}
      <LuxuryBanner />

      {/* 10. Countdown Clock Flash Sale */}
      <FlashSale onQuickView={handleOpenQuickView} />

      {/* 11. Trending Tab Filter grids */}
      <TrendingProducts onQuickView={handleOpenQuickView} />

      {/* 12. Animated Brand Us Cards */}
      <WhyUs />

      {/* 13. Virtual Try-On Mirror room demo */}
      <VirtualTryOn />

      {/* 14. Customer review logs auto scroll */}
      <Testimonials />

      {/* 15. Instagram social block */}
      <Instagram />

      {/* 16. Journal & Eyewear Fashion blogs */}
      <Blog />

      {/* 17. Vault newsletter circle */}
      <Newsletter />

      {/* Global Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={handleCloseQuickView}
      />
    </>
  );
}
