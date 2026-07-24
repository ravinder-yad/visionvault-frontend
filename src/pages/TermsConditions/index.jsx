import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function TermsConditions() {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions | VisionVault</title>
      </Helmet>
      <div className="max-w-3xl mx-auto px-6 py-12 font-sans text-sm text-gray-600 leading-relaxed">
        <h1 className="text-3xl font-serif font-bold text-primary mb-6">Terms & Conditions</h1>
        <p className="mb-4">Welcome to VisionVault. By accessing our platform, you agree to our term guidelines.</p>
        <p className="mb-4">
          All catalog frames, logo markers, and marketing assets are proprietary elements of VisionVault Eyewear.
        </p>
      </div>
    </>
  );
}
