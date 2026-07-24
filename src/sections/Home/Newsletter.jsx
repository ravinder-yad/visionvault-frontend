import React from 'react';
import { showToast } from '../../utils/toast';

export default function Newsletter() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.elements.newsletter_email_section.value;
    if (email) {
      showToast.success('Subscription successful! Exclusive codes sent to ' + email);
      e.target.reset();
    }
  };

  return (
    <section className="py-20 px-6 bg-white border-b border-border font-sans text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#F8F8F8] w-[600px] h-[600px] rounded-full scale-75 opacity-40 z-0 pointer-events-none" />
      
      <div className="max-w-2xl mx-auto relative z-10">
        <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-3">
          Visionary Circle
        </span>
        <h2 className="text-3xl md:text-5xl font-serif font-black text-primary mb-4">
          Join the Vault
        </h2>
        <p className="text-sm text-gray-500 leading-relaxed max-w-md mx-auto mb-8">
          Sign up to receive 15% off your first purchase, invitations to private showroom events, and advanced access to new frame drops.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            name="newsletter_email_section"
            placeholder="Enter your email address"
            required
            className="flex-grow bg-white border border-border focus:border-accent outline-none px-4 py-3.5 rounded-xl text-sm font-sans placeholder:text-gray-400 text-primary shadow-sm transition-all"
          />
          <button
            type="submit"
            className="btn-primary py-3.5 px-6 font-semibold text-sm cursor-pointer whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
