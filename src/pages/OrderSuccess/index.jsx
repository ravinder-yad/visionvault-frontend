import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { IoCheckmarkCircleOutline, IoRocketOutline, IoBagHandleOutline } from 'react-icons/io5';

export default function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId') || 'vv-ord-827419';

  return (
    <>
      <Helmet>
        <title>Order Confirmed | Thank You | VisionVault</title>
      </Helmet>

      <div className="max-w-2xl mx-auto px-6 py-16 text-center font-sans">
        
        {/* Animated Checkmark Wrapper */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center border-4 border-green-100 shadow-inner">
            <IoCheckmarkCircleOutline size={54} className="animate-fade-in" />
          </div>
        </div>

        <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-2">
          Purchase Completed
        </span>
        
        <h1 className="text-3xl md:text-4xl font-serif font-black text-primary mb-4">
          Thank you for your order!
        </h1>
        
        <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed mb-6">
          Your payment was processed successfully. We've sent a detailed confirmation email along with invoice details to your email address.
        </p>

        {/* Order Details Panel */}
        <div className="bg-light-gray border border-border p-6 rounded-xl mb-8 max-w-sm mx-auto">
          <span className="text-[10px] text-gray-400 font-bold uppercase block mb-1">
            Order Reference
          </span>
          <p className="text-lg font-mono font-bold text-primary tracking-wide mb-3">
            {orderId}
          </p>
          <div className="h-[1px] bg-border w-full mb-3" />
          <p className="text-[10px] text-accent font-semibold">
            Estimated Delivery: Within 3 - 5 business days
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to={`/profile/track?orderId=${orderId}`}
            className="w-full sm:w-auto btn-primary flex items-center justify-center gap-2"
          >
            <IoRocketOutline size={18} />
            <span>Track Order</span>
          </Link>
          <Link
            to="/"
            className="w-full sm:w-auto btn-secondary flex items-center justify-center gap-2"
          >
            <IoBagHandleOutline size={18} />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    </>
  );
}
