import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function ReturnRefund() {
  return (
    <>
      <Helmet>
        <title>Return & Refund Policy | VisionVault</title>
      </Helmet>
      <div className="max-w-3xl mx-auto px-6 py-12 font-sans text-sm text-gray-600 leading-relaxed">
        <h1 className="text-3xl font-serif font-bold text-primary mb-6">Return & Refund Policy</h1>
        <p className="mb-4">We offer a 30-day, no-questions-asked refund policy on all frame orders.</p>
        <p>Custom prescription assemblies are covered under our fitting warranty. Reverse pickup is fully free of cost.</p>
      </div>
    </>
  );
}
