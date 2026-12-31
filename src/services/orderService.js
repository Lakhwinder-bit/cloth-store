import api, { USE_MOCK_API, delay } from './api';
import { DEMO_ORDERS } from '../data/mockData';

const STORAGE_KEY = 'arkiv_orders_v1';

const readLocalOrders = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore corrupted storage
  }
  return DEMO_ORDERS;
};

export const orderService = {
  async getOrders() {
    if (!USE_MOCK_API) {
      const { data } = await api.get('/orders');
      return data;
    }
    await delay(240);
    return readLocalOrders();
  },

  async getOrderById(orderId) {
    if (!USE_MOCK_API) {
      const { data } = await api.get(`/orders/${orderId}`);
      return data;
    }
    await delay(200);
    const list = readLocalOrders();
    const order = list.find((o) => o.id === orderId);
    if (!order) throw new Error('Order not found');
    return order;
  },

  async createOrder(payload) {
    if (!USE_MOCK_API) {
      const { data } = await api.post('/orders', payload);
      return data;
    }
    await delay(650);
    const orderId = `ARK-2612-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toISOString().slice(0, 10),
      status: 'Confirmed',
      paymentMethod: payload.paymentMethodLabel,
      total: payload.total,
      subtotal: payload.subtotal,
      discount: payload.discount,
      shipping: payload.shipping,
      trackingNumber: `BLD${Math.floor(10000000 + Math.random() * 90000000)}IN`,
      estimatedDelivery: '3–5 business days',
      address: payload.address,
      items: payload.items,
      timeline: [
        { step: 'Order Placed', date: 'Just now', done: true },
        { step: 'Quality Check & Packing', date: 'Within 24 hrs', done: false },
        { step: 'Dispatched via Express Air', date: 'Pending', done: false },
        { step: 'Delivered', date: '3–5 business days', done: false },
      ],
    };

    const existing = readLocalOrders();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([newOrder, ...existing]));
    return newOrder;
  },
};
