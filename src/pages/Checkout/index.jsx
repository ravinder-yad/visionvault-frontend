import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import useCart from '../../hooks/useCart';
import useOrders from '../../hooks/useOrders';
import { checkoutSchema } from '../../utils/validators';
import formatCurrency from '../../utils/formatCurrency';
import { SHIPPING_THRESHOLD, SHIPPING_FEE, TAX_RATE } from '../../utils/constants';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { placeOrder } = useOrders();

  const isFreeShipping = subtotal >= SHIPPING_THRESHOLD;
  const shipping = subtotal === 0 ? 0 : isFreeShipping ? 0 : SHIPPING_FEE;
  const gstTax = subtotal * TAX_RATE;
  const total = subtotal + shipping + gstTax;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'COD',
    },
  });

  const onSubmit = (data) => {
    const orderData = {
      items,
      subtotal,
      shipping,
      gstTax,
      total,
      shippingDetails: {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone,
        address: data.address,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
      },
      paymentMethod: data.paymentMethod,
    };

    const newOrder = placeOrder(orderData);
    clearCart();
    navigate(`/order-success?orderId=${newOrder.id}`);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center font-sans">
        <h2 className="text-xl font-serif font-bold text-primary mb-4">Your cart is empty</h2>
        <button onClick={() => navigate('/shop')} className="btn-primary">
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout | Secure Billing | VisionVault</title>
      </Helmet>

      <div className="font-sans max-w-7xl mx-auto py-8">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Form Details (Col span 2) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Delivery details card */}
            <div className="bg-white border border-border p-6 rounded-xl shadow-sm">
              <h2 className="font-serif font-bold text-lg text-primary border-b border-border pb-3 mb-6">
                Shipping Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">First Name</label>
                  <input
                    type="text"
                    {...register('firstName')}
                    className="w-full border border-border focus:border-accent outline-none px-3.5 py-2.5 rounded-lg text-sm bg-white"
                  />
                  {errors.firstName && <span className="text-[10px] text-red-500 mt-1 block">{errors.firstName.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Last Name</label>
                  <input
                    type="text"
                    {...register('lastName')}
                    className="w-full border border-border focus:border-accent outline-none px-3.5 py-2.5 rounded-lg text-sm bg-white"
                  />
                  {errors.lastName && <span className="text-[10px] text-red-500 mt-1 block">{errors.lastName.message}</span>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    {...register('email')}
                    className="w-full border border-border focus:border-accent outline-none px-3.5 py-2.5 rounded-lg text-sm bg-white"
                  />
                  {errors.email && <span className="text-[10px] text-red-500 mt-1 block">{errors.email.message}</span>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Phone Number</label>
                  <input
                    type="text"
                    {...register('phone')}
                    className="w-full border border-border focus:border-accent outline-none px-3.5 py-2.5 rounded-lg text-sm bg-white"
                    placeholder="10-digit mobile number"
                  />
                  {errors.phone && <span className="text-[10px] text-red-500 mt-1 block">{errors.phone.message}</span>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Street Address</label>
                  <input
                    type="text"
                    {...register('address')}
                    className="w-full border border-border focus:border-accent outline-none px-3.5 py-2.5 rounded-lg text-sm bg-white"
                  />
                  {errors.address && <span className="text-[10px] text-red-500 mt-1 block">{errors.address.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">City</label>
                  <input
                    type="text"
                    {...register('city')}
                    className="w-full border border-border focus:border-accent outline-none px-3.5 py-2.5 rounded-lg text-sm bg-white"
                  />
                  {errors.city && <span className="text-[10px] text-red-500 mt-1 block">{errors.city.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">State</label>
                  <input
                    type="text"
                    {...register('state')}
                    className="w-full border border-border focus:border-accent outline-none px-3.5 py-2.5 rounded-lg text-sm bg-white"
                  />
                  {errors.state && <span className="text-[10px] text-red-500 mt-1 block">{errors.state.message}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Pincode</label>
                  <input
                    type="text"
                    {...register('pincode')}
                    className="w-full border border-border focus:border-accent outline-none px-3.5 py-2.5 rounded-lg text-sm bg-white"
                    placeholder="6-digit PIN"
                  />
                  {errors.pincode && <span className="text-[10px] text-red-500 mt-1 block">{errors.pincode.message}</span>}
                </div>
              </div>
            </div>

            {/* Payment Options card */}
            <div className="bg-white border border-border p-6 rounded-xl shadow-sm">
              <h2 className="font-serif font-bold text-lg text-primary border-b border-border pb-3 mb-6">
                Payment Option
              </h2>

              <div className="space-y-3">
                <label className="flex items-center gap-3 border border-border rounded-lg p-4 cursor-pointer hover:bg-light-gray transition-colors">
                  <input type="radio" value="COD" {...register('paymentMethod')} className="accent-accent" />
                  <div>
                    <span className="font-semibold text-sm text-primary block">Cash on Delivery (COD)</span>
                    <span className="text-xs text-gray-400">Pay cash upon delivery. Safe and zero advance fees.</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 border border-border rounded-lg p-4 cursor-pointer hover:bg-light-gray transition-colors">
                  <input type="radio" value="UPI" {...register('paymentMethod')} className="accent-accent" />
                  <div>
                    <span className="font-semibold text-sm text-primary block">Instant UPI payment</span>
                    <span className="text-xs text-gray-400">Pay instantly using any UPI app (GPay, PhonePe, Paytm).</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 border border-border rounded-lg p-4 cursor-pointer hover:bg-light-gray transition-colors opacity-70">
                  <input type="radio" value="CARD" {...register('paymentMethod')} className="accent-accent" disabled />
                  <div>
                    <span className="font-semibold text-sm text-primary block">Credit / Debit Card (Maintenance)</span>
                    <span className="text-xs text-red-500">Temporarily offline for integration upgrades.</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column: Summaries info */}
          <div className="bg-white border border-border rounded-xl p-6 shadow-sm sticky top-24 self-start">
            <h3 className="font-serif font-bold text-lg text-primary pb-3 border-b border-border mb-4">
              Order Details
            </h3>

            {/* Product short list */}
            <div className="space-y-3 mb-6 max-h-48 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between items-center gap-4 py-1.5 border-b border-border last:border-b-0 text-xs">
                  <div className="flex items-center gap-3">
                    <img src={item.product.image} alt={item.product.name} className="w-8 h-8 object-contain bg-light-gray rounded border p-0.5 mix-blend-multiply" />
                    <div>
                      <h4 className="font-bold text-primary truncate max-w-[140px]">{item.product.name}</h4>
                      <span className="text-gray-400">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-semibold text-primary">{formatCurrency(item.product.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            {/* Calculations billing */}
            <div className="space-y-3 text-xs text-gray-500 pb-4 border-b border-border mb-4 font-sans">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-primary font-semibold">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span className="text-primary font-semibold">{formatCurrency(gstTax)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                {shipping === 0 ? (
                  <span className="text-green-600 font-bold uppercase text-[10px]">FREE</span>
                ) : (
                  <span className="text-primary font-semibold">{formatCurrency(shipping)}</span>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center text-sm font-bold text-primary mb-6">
              <span>Grand Total</span>
              <span>{formatCurrency(total)}</span>
            </div>

            <button
              type="submit"
              className="w-full btn-primary py-3.5 text-sm font-semibold cursor-pointer"
            >
              Place Order
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
