import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import CheckoutLayout from '../layouts/CheckoutLayout';
import ProfileLayout from '../layouts/ProfileLayout';

import Home from '../pages/Home';
import Shop from '../pages/Shop';
import ProductDetails from '../pages/ProductDetails';
import Cart from '../pages/Cart';
import Wishlist from '../pages/Wishlist';
import Checkout from '../pages/Checkout';
import OrderSuccess from '../pages/OrderSuccess';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';
import Profile from '../pages/Profile';
import Orders from '../pages/Orders';
import TrackOrder from '../pages/TrackOrder';
import About from '../pages/About';
import Contact from '../pages/Contact';
import FAQ from '../pages/FAQ';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import TermsConditions from '../pages/TermsConditions';
import ReturnRefund from '../pages/ReturnRefund';
import ShippingPolicy from '../pages/ShippingPolicy';
import NotFound from '../pages/NotFound';
import BlogDetails from '../pages/BlogDetails';
import ComputerGlasses from '../pages/ComputerGlasses';
import BrandsPage from '../pages/BrandsPage';
import MenPage from '../pages/MenPage';
import WomenPage from '../pages/WomenPage';
import ProfileAddresses from '../pages/Profile/ProfileAddresses';
import ProfileEdit from '../pages/Profile/ProfileEdit';
import ProfileSettings from '../pages/Profile/ProfileSettings';

import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Main layout routing */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="shop/:id" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms-conditions" element={<TermsConditions />} />
        <Route path="return-refund" element={<ReturnRefund />} />
        <Route path="shipping-policy" element={<ShippingPolicy />} />
        <Route path="blog/:id" element={<BlogDetails />} />
        <Route path="computer-glasses" element={<ComputerGlasses />} />
        <Route path="brands" element={<BrandsPage />} />
        <Route path="men" element={<MenPage />} />
        <Route path="women" element={<WomenPage />} />

        {/* Profile (Protected layout subpages) */}
        <Route
          path="profile"
          element={
            <ProtectedRoute>
              <ProfileLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Profile />} />
          <Route path="orders" element={<Orders />} />
          <Route path="track" element={<TrackOrder />} />
          <Route path="addresses" element={<ProfileAddresses />} />
          <Route path="edit" element={<ProfileEdit />} />
          <Route path="settings" element={<ProfileSettings />} />
        </Route>
      </Route>

      {/* Auth layout routing */}
      <Route path="/" element={<AuthLayout />}>
        <Route
          path="login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route
          path="forgot-password"
          element={
            <PublicRoute>
              <ForgotPassword />
            </PublicRoute>
          }
        />
      </Route>

      {/* Checkout layout routing */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <CheckoutLayout />
          </ProtectedRoute>
        }
      >
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-success" element={<OrderSuccess />} />
      </Route>

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
