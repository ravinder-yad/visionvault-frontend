import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import useOrders from '../../hooks/useOrders';
import { IoCheckmarkCircle, IoEllipseOutline } from 'react-icons/io5';
import { formatDate } from '../../utils/date';

export default function TrackOrder() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId') || '';
  const { orders, loading } = useOrders();

  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-12 font-sans">
        <span className="text-2xl mb-2 block">🔍</span>
        <h3 className="font-bold text-sm text-primary mb-1">No Orders to Track</h3>
        <p className="text-xs text-gray-400 mb-4">You have no active orders in your account record.</p>
        <Link to="/shop" className="btn-primary py-2 px-4 text-xs">
          Shop Now
        </Link>
      </div>
    );
  }

  // Steps definitions
  const trackingSteps = [
    { label: 'Order Placed', desc: 'Your order has been registered.', done: true },
    { label: 'Processing', desc: 'Prescription verifications and frame assemblies.', done: true },
    { label: 'Shipped', desc: 'Handed over to Bluedart logistics.', done: order.status === 'Shipped' || order.status === 'Delivered' },
    { label: 'Delivered', desc: 'Item successfully delivered.', done: order.status === 'Delivered' },
  ];

  return (
    <div>
      <h2 className="text-xl font-serif font-bold text-primary mb-2">Track Order</h2>
      <p className="text-xs text-gray-500 mb-6">Real-time status updates for reference: <span className="font-mono font-bold text-accent">{order.id}</span></p>

      {/* Stepper Grid */}
      <div className="space-y-8 font-sans mb-8">
        {trackingSteps.map((step, index) => (
          <div key={step.label} className="flex gap-4 items-start relative">
            
            {/* Visual Line connector */}
            {index < trackingSteps.length - 1 && (
              <div
                className={`absolute left-[11px] top-6 w-[2px] h-[calc(100%+8px)] ${
                  step.done && trackingSteps[index + 1].done ? 'bg-green-600' : 'bg-gray-200'
                }`}
              />
            )}

            {/* Step Icon */}
            <div className="z-10 bg-white">
              {step.done ? (
                <IoCheckmarkCircle className="text-green-600" size={24} />
              ) : (
                <IoEllipseOutline className="text-gray-300" size={24} />
              )}
            </div>

            {/* Step detail text */}
            <div>
              <h4 className={`text-sm font-semibold ${step.done ? 'text-primary' : 'text-gray-400'}`}>
                {step.label}
              </h4>
              <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Delivery details sheet */}
      {order.shippingDetails && (
        <div className="border-t border-border pt-6 mt-6 bg-[#F8F8F8] p-5 rounded-xl text-xs font-sans">
          <h3 className="font-bold text-primary uppercase mb-3">Delivery Destination</h3>
          <p className="font-semibold text-primary mb-1">{order.shippingDetails.name}</p>
          <p className="text-gray-500 mb-0.5">{order.shippingDetails.address}</p>
          <p className="text-gray-500 mb-2">
            {order.shippingDetails.city}, {order.shippingDetails.state} - {order.shippingDetails.pincode}
          </p>
          <p className="text-gray-400">Phone: {order.shippingDetails.phone}</p>
        </div>
      )}
    </div>
  );
}
