import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | VisionVault</title>
      </Helmet>
      <div className="max-w-3xl mx-auto px-6 py-12 font-sans text-sm text-gray-600 leading-relaxed">
        <h1 className="text-3xl font-serif font-bold text-primary mb-6">Privacy Policy</h1>
        <p className="mb-4">Last Updated: July 2026</p>
        <p className="mb-4">
          At VisionVault, we value your privacy. We collect billing details, prescription parameters, and delivery information to complete transactions.
        </p>
        <p>Your secure account login parameters are fully encrypted using standard secure shell hashes.</p>
      </div>
    </>
  );
}
