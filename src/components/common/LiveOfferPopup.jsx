import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoCloseOutline, IoCopyOutline, IoCheckmarkOutline } from 'react-icons/io5';
import { showToast } from '../../utils/toast';

export default function LiveOfferPopup() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Show only if not closed during current browser session
    const closed = sessionStorage.getItem('vv_popup_closed');
    if (!closed) {
      const timer = setTimeout(() => {
        setOpen(true);
      }, 4000); // 4-second delay
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    sessionStorage.setItem('vv_popup_closed', 'true');
    setOpen(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText('VAULT15');
    setCopied(true);
    showToast.success('Coupon code VAULT15 copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, cubicBezier: [0.16, 1, 0.3, 1] }}
            className="relative bg-white text-primary max-w-sm w-full p-8 rounded-2xl shadow-2xl border border-accent/20 font-sans"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-primary hover:text-accent cursor-pointer"
              aria-label="Close offer"
            >
              <IoCloseOutline size={24} />
            </button>

            <div className="text-center">
              <span className="text-[10px] text-accent uppercase font-black tracking-widest block mb-2">
                Exclusive Invitation
              </span>
              <h3 className="text-xl font-serif font-black mb-3">
                Unlock 15% Off
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-6">
                Receive private collections early, styling advices, and save 15% on your first eyewear order.
              </p>

              {/* Coupon Code Block */}
              <div className="flex items-center justify-between bg-light-gray border border-border p-3.5 rounded-xl mb-6">
                <span className="font-mono font-bold text-sm tracking-wider">VAULT15</span>
                <button
                  onClick={handleCopy}
                  className="text-primary hover:text-accent transition-colors flex items-center gap-1 text-xs font-semibold cursor-pointer"
                >
                  {copied ? (
                    <>
                      <IoCheckmarkOutline size={16} className="text-green-600" />
                      <span className="text-green-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <IoCopyOutline size={16} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <button
                onClick={handleClose}
                className="w-full btn-primary text-xs font-semibold py-3 cursor-pointer"
              >
                Claim Offer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
