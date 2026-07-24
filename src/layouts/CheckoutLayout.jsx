import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { IoLockClosedOutline } from 'react-icons/io5';

export default function CheckoutLayout() {
  const location = useLocation();
  const path = location.pathname;

  const steps = [
    { label: 'Cart', active: path === '/cart' || path === '/checkout' || path === '/order-success' },
    { label: 'Shipping & Payment', active: path === '/checkout' || path === '/order-success' },
    { label: 'Confirmation', active: path === '/order-success' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F8] flex flex-col font-sans">
      {/* Distraction Free Header */}
      <header className="bg-white border-b border-border py-4 px-6 z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link to="/" className="text-xl font-serif font-black tracking-widest text-primary">
            VISIONVAULT
          </Link>

          {/* Stepper */}
          <div className="flex items-center gap-2 text-xs md:text-sm font-medium">
            {steps.map((step, idx) => (
              <React.Fragment key={step.label}>
                <span
                  className={`${
                    step.active ? 'text-primary font-bold' : 'text-gray-400'
                  }`}
                >
                  {step.label}
                </span>
                {idx < steps.length - 1 && <span className="text-gray-300">/</span>}
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold border border-border px-3 py-1 rounded-full bg-light-gray">
            <IoLockClosedOutline className="text-accent" />
            <span>Secure Checkout</span>
          </div>
        </div>
      </header>

      {/* Main Form Content */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-8">
        <Outlet />
      </main>

      {/* Minimal Footer */}
      <footer className="bg-white border-t border-border py-6 text-center text-xs text-gray-400">
        <p>© {new Date().getFullYear()} VisionVault. DLF Phase 5, Gurgaon. Secure transactions with 256-bit encryption.</p>
      </footer>
    </div>
  );
}
