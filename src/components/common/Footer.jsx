import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS, SOCIAL_LINKS } from '../../utils/constants';
import {
  IoLogoInstagram,
  IoLogoFacebook,
  IoLogoTwitter,
  IoMailOutline,
  IoGlassesOutline,
} from 'react-icons/io5';
import { showToast } from '../../utils/toast';

export default function Footer() {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = e.target.elements.newsletter_email.value;
    if (email) {
      showToast.success('Thank you for subscribing to VisionVault updates!');
      e.target.reset();
    }
  };

  return (
    <footer className="bg-primary text-[#A0A0A0] pt-16 pb-8 px-6 border-t border-[#222222] font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#222222]">
        
        {/* Column 1: Logo & Mission */}
        <div className="lg:col-span-2">
          <Link to="/" className="text-xl font-serif font-black tracking-widest text-white mb-4 flex items-center gap-2 group">
            <IoGlassesOutline className="text-accent group-hover:rotate-12 transition-transform duration-300" size={24} />
            <span>VISIONVAULT</span>
          </Link>
          <p className="text-sm leading-relaxed max-w-sm mb-6">
            Designing premium, hand-finished eyewear that balances modern elegance with clinical excellence. See beyond limitations.
          </p>
          <div className="flex gap-4">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-accent transition-colors p-2 bg-[#222222] rounded-full"
              aria-label="Instagram"
            >
              <IoLogoInstagram size={18} />
            </a>
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-accent transition-colors p-2 bg-[#222222] rounded-full"
              aria-label="Facebook"
            >
              <IoLogoFacebook size={18} />
            </a>
            <a
              href={SOCIAL_LINKS.twitter}
              target="_blank"
              rel="noreferrer"
              className="text-white hover:text-accent transition-colors p-2 bg-[#222222] rounded-full"
              aria-label="Twitter"
            >
              <IoLogoTwitter size={18} />
            </a>
          </div>
        </div>

        {/* Column 2: Shop */}
        <div>
          <h4 className="text-white font-serif font-bold text-sm tracking-widest uppercase mb-4">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/shop?category=sunglasses" className="hover:text-white transition-colors">
                Sunglasses
              </Link>
            </li>
            <li>
              <Link to="/shop?category=computer-glasses" className="hover:text-white transition-colors">
                Computer Glasses
              </Link>
            </li>
            <li>
              <Link to="/shop?category=reading-glasses" className="hover:text-white transition-colors">
                Reading Glasses
              </Link>
            </li>
            <li>
              <Link to="/shop?category=sports-glasses" className="hover:text-white transition-colors">
                Sports Glasses
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Support & Information */}
        <div>
          <h4 className="text-white font-serif font-bold text-sm tracking-widest uppercase mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact & Support
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-white transition-colors">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/shipping-policy" className="hover:text-white transition-colors">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link to="/return-refund" className="hover:text-white transition-colors">
                Returns & Refunds
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h4 className="text-white font-serif font-bold text-sm tracking-widest uppercase mb-4">Newsletter</h4>
          <p className="text-sm leading-relaxed mb-4">
            Subscribe to receive premium collection updates and private sale access.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="relative">
            <input
              type="email"
              name="newsletter_email"
              placeholder="Enter your email"
              required
              className="w-full bg-[#1A1A1A] border border-[#333333] text-white placeholder:text-gray-600 rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:border-accent font-sans"
            />
            <button
              type="submit"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
              aria-label="Subscribe"
            >
              <IoMailOutline size={18} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs gap-4 text-gray-500">
        <p>© {new Date().getFullYear()} VisionVault. All Rights Reserved.</p>
        <div className="flex gap-6">
          <Link to="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms-conditions" className="hover:text-white transition-colors">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
