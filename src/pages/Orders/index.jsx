import React from 'react';
import { Link } from 'react-router-dom';
import useOrders from '../../hooks/useOrders';
import formatCurrency from '../../utils/formatCurrency';
import { formatDate } from '../../utils/date';

export default function Orders() {
  const { orders, loading } = useOrders();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-serif font-bold text-primary mb-2">My Orders</h2>
      <p className="text-xs text-gray-500 mb-6">View and track your previous purchases.</p>

      {orders.length === 0 ? (
        <div className="text-center py-12 bg-light-gray rounded-xl border border-border">
          <span className="text-2xl mb-2 block">📦</span>
          <p className="text-xs font-semibold text-primary mb-1">No Orders Found</p>
          <p className="text-[10px] text-gray-400 mb-4">You haven't placed any orders yet.</p>
          <Link to="/shop" className="btn-primary py-2 px-4 text-xs">
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border border-border rounded-xl p-5 hover:shadow-sm transition-all">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-border pb-3 mb-4 text-xs font-sans">
                <div>
                  <span className="text-gray-400 block">Order Reference</span>
                  <span className="font-mono font-bold text-primary">{order.id}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-left sm:text-right">Order Date</span>
                  <span className="font-semibold text-primary">{formatDate(order.date)}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-left sm:text-right">Status</span>
                  <span className="inline-block bg-accent/20 text-primary text-[10px] font-bold px-2 py-0.5 rounded tracking-wider uppercase mt-0.5">
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Order Items list */}
              <div className="space-y-3 mb-4">
                {order.items.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-10 h-10 object-contain bg-light-gray border border-border p-0.5 rounded mix-blend-multiply"
                      />
                      <div>
                        <h4 className="font-bold text-primary">{item.product.name}</h4>
                        <span className="text-gray-400">Quantity: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-semibold text-primary">{formatCurrency(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Summary and Tracking Link */}
              <div className="flex flex-col sm:flex-row justify-between items-center pt-3 border-t border-border gap-3 text-xs">
                <div className="font-sans">
                  <span className="text-gray-500 font-medium">Grand Total: </span>
                  <span className="font-bold text-primary">{formatCurrency(order.total)}</span>
                </div>
                
                <Link
                  to={`/profile/track?orderId=${order.id}`}
                  className="btn-secondary py-2 px-4 text-[10px] font-bold tracking-wider uppercase rounded-lg cursor-pointer"
                >
                  Track Order
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
