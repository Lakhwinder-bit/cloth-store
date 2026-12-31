import api, { USE_MOCK_API, delay } from './api';
import { COUPONS } from '../data/mockData';

export const cartService = {
  async validateCoupon(code, subtotal) {
    if (!USE_MOCK_API) {
      const { data } = await api.post('/cart/apply-coupon', { code, subtotal });
      return data;
    }

    await delay(280);
    const key = String(code || '').trim().toUpperCase();
    const coupon = COUPONS[key];
    if (!coupon) {
      throw new Error('Invalid coupon code. Try ARKIV10 or FLAT500.');
    }
    if (subtotal < coupon.minOrder) {
      throw new Error(`Add ₹${coupon.minOrder - subtotal} more to unlock ${coupon.code}.`);
    }
    return coupon;
  },

  async syncCart(items) {
    if (!USE_MOCK_API) {
      const { data } = await api.put('/cart', { items });
      return data;
    }
    return { synced: true, items };
  },
};
