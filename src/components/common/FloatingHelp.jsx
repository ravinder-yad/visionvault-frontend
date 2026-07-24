import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoHelpCircleOutline, IoLogoWhatsapp, IoCloseOutline, IoMailOutline } from 'react-icons/io5';
import { COMPANY_DETAILS } from '../../utils/constants';

export default function FloatingHelp() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-20 lg:bottom-8 right-6 z-35 font-sans flex flex-col items-end">
      
      {/* Help Dialog Box */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="bg-white border border-border text-primary p-6 rounded-2xl shadow-xl w-64 mb-3 font-sans relative"
          >
            <button
              onClick={() => setExpanded(false)}
              className="absolute top-3 right-3 text-primary hover:text-accent cursor-pointer"
              aria-label="Close assistance dialog"
            >
              <IoCloseOutline size={18} />
            </button>

            <h4 className="font-serif font-bold text-sm text-primary mb-1">Stylist Assistance</h4>
            <p className="text-[10px] text-gray-500 mb-4 leading-relaxed">
              Confused about frame fits or prescription lens packages? Write directly to our assistant.
            </p>

            <div className="space-y-2 text-xs">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-2 bg-[#25D366]/10 text-green-700 rounded-lg hover:bg-[#25D366]/20 transition-all font-semibold"
              >
                <IoLogoWhatsapp size={16} />
                <span>Chat on WhatsApp</span>
              </a>
              
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="flex items-center gap-2.5 p-2 bg-primary/5 text-primary rounded-lg hover:bg-primary/10 transition-all font-semibold"
              >
                <IoMailOutline size={16} />
                <span>Email Support</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setExpanded((prev) => !prev)}
        className="w-12 h-12 rounded-full bg-primary hover:bg-[#222222] text-white flex items-center justify-center shadow-lg border border-[#333333] transition-all hover:scale-105 cursor-pointer relative"
        aria-label="Toggle stylist support dialog"
      >
        {expanded ? <IoCloseOutline size={24} /> : <IoHelpCircleOutline size={24} />}
        {/* Soft pulsing notify ring */}
        {!expanded && (
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-accent rounded-full border-2 border-white animate-ping" />
        )}
      </button>

    </div>
  );
}
