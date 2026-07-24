import { useState, useEffect } from 'react';

export default function useOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = () => {
    setLoading(true);
    const saved = localStorage.getItem('vv_orders');
    const parsed = saved ? JSON.parse(saved) : [];
    setOrders(parsed);
    setLoading(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchOrders();
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const placeOrder = (orderData) => {
    const saved = localStorage.getItem('vv_orders');
    const parsed = saved ? JSON.parse(saved) : [];

    const newOrder = {
      id: `vv-ord-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString(),
      status: 'Processing',
      ...orderData,
    };

    const updated = [newOrder, ...parsed];
    localStorage.setItem('vv_orders', JSON.stringify(updated));
    setOrders(updated);
    return newOrder;
  };

  return { orders, loading, placeOrder, refreshOrders: fetchOrders };
}
