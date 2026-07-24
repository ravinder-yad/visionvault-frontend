import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function ShippingPolicy() {
  return (
    <>
      <Helmet>
        <title>Shipping Policy | VisionVault</title>
      </Helmet>
      <div className="max-w-3xl mx-auto px-6 py-12 font-sans text-sm text-gray-600 leading-relaxed">
        <h1 className="text-3xl font-serif font-bold text-primary mb-6">Shipping Policy</h1>
        <p className="mb-4">VisionVault delivers frames across India. Orders above ₹999 receive free express shipping.</p>
        <p>Delivery time for standard frames is 3-5 days. Custom prescription lenses require 5-7 days for processing.</p>
      </div>
    </>
  );
}
