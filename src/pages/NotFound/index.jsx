import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 Page Not Found | VisionVault</title>
      </Helmet>

      <div className="max-w-md mx-auto px-6 py-24 text-center font-sans">
        <span className="text-5xl mb-4 block">🕶️</span>
        <h1 className="text-4xl font-serif font-black text-primary mb-3">404</h1>
        <h2 className="text-lg font-serif font-bold text-gray-500 mb-4">Out of Focus</h2>
        <p className="text-xs text-gray-400 mb-8 leading-relaxed">
          The eyewear collection or page details you are trying to visit do not exist or have been relocated.
        </p>
        <Link to="/" className="btn-primary py-2.5 px-6 text-xs inline-block">
          Return Home
        </Link>
      </div>
    </>
  );
}
