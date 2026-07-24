import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { COMPANY_DETAILS } from '../../utils/constants';
import { IoMailOutline, IoCallOutline, IoLocationOutline } from 'react-icons/io5';
import { showToast } from '../../utils/toast';

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    // Simulate sending delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    showToast.success('Message sent successfully! Our advisor will email you shortly.');
    reset();
  };

  return (
    <>
      <Helmet>
        <title>Contact Customer Care | VisionVault</title>
      </Helmet>

      <div className="font-sans max-w-7xl mx-auto px-6 py-12">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-3">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-black text-primary mb-4">
            Contact Support.
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed">
            Need advice on frame sizes, lens configurations, or prescription uploads? Our styling experts are ready to assist.
          </p>
          <div className="h-0.5 w-10 bg-accent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Column 1: Contact details */}
          <div className="space-y-6">
            <div className="bg-[#F8F8F8] border border-border p-6 rounded-xl flex items-start gap-4">
              <IoMailOutline className="text-accent flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="font-serif font-bold text-sm text-primary mb-1">Email Support</h4>
                <p className="text-xs text-gray-500 mb-2">Our team responds within 12 hours.</p>
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-xs font-semibold text-primary hover:underline">
                  {COMPANY_DETAILS.email}
                </a>
              </div>
            </div>

            <div className="bg-[#F8F8F8] border border-border p-6 rounded-xl flex items-start gap-4">
              <IoCallOutline className="text-accent flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="font-serif font-bold text-sm text-primary mb-1">Stylist Hotlines</h4>
                <p className="text-xs text-gray-500 mb-2">Available Mon - Sat (9 AM - 6 PM IST).</p>
                <a href={`tel:${COMPANY_DETAILS.phone}`} className="text-xs font-semibold text-primary hover:underline">
                  {COMPANY_DETAILS.phone}
                </a>
              </div>
            </div>

            <div className="bg-[#F8F8F8] border border-border p-6 rounded-xl flex items-start gap-4">
              <IoLocationOutline className="text-accent flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h4 className="font-serif font-bold text-sm text-primary mb-1">Headquarters</h4>
                <p className="text-xs text-gray-500 leading-relaxed max-w-[200px]">
                  {COMPANY_DETAILS.address}
                </p>
              </div>
            </div>
          </div>

          {/* Columns 2-3: Message Form */}
          <div className="lg:col-span-2 bg-white border border-border p-8 rounded-xl shadow-sm">
            <h3 className="font-serif font-bold text-lg text-primary border-b border-border pb-3 mb-6">
              Write to Our Advisor
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    {...register('name', { required: true })}
                    required
                    className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    {...register('email', { required: true })}
                    required
                    className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Subject</label>
                <input
                  type="text"
                  {...register('subject', { required: true })}
                  required
                  className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Message / Inquiry</label>
                <textarea
                  rows={5}
                  {...register('message', { required: true })}
                  required
                  className="w-full border border-border focus:border-accent outline-none px-4 py-2.5 rounded-lg text-sm bg-white resize-none"
                  placeholder="Describe your request..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary text-xs font-semibold py-3 px-6 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
