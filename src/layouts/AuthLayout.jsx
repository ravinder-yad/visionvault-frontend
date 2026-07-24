import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white font-sans">
      {/* Left side: Premium Branding Visual */}
      <div className="w-full md:w-1/2 bg-primary text-white flex flex-col justify-between p-8 md:p-16 relative overflow-hidden h-72 md:h-auto">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1000&q=80"
            alt="VisionVault Premium Eyewear"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary/80 to-transparent" />
        </div>

        <div className="relative z-10">
          <Link to="/" className="text-2xl font-serif font-black tracking-widest text-white">
            VISIONVAULT
          </Link>
        </div>

        <div className="relative z-10 max-w-md my-auto pt-12 md:pt-0">
          <span className="text-xs font-bold tracking-widest text-accent uppercase block mb-3">
            Handcrafted Luxury
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-4">
            See the world in high definition.
          </h2>
          <p className="text-sm text-gray-300 leading-relaxed">
            Join VisionVault to access members-only releases, virtual sizing guides, and customized prescription lens assemblies.
          </p>
        </div>

        <div className="relative z-10 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} VisionVault. DLF Phase 5, Gurgaon.</p>
        </div>
      </div>

      {/* Right side: Auth Form Content */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16">
        <div className="max-w-md w-full animate-fade-in-up">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
