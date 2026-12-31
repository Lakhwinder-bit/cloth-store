import api, { USE_MOCK_API, delay } from './api';

export const authService = {
  async login({ email, password }) {
    if (!USE_MOCK_API) {
      const { data } = await api.post('/auth/login', { email, password });
      return data;
    }
    await delay(450);
    if (!email || !password) {
      throw new Error('Please enter both email and password.');
    }
    return {
      token: 'demo_jwt_arkiv_token',
      user: {
        id: 'usr-101',
        name: 'Arjun Sharma',
        email,
        phone: '+91 98765 43210',
        memberSince: '2025',
        tier: 'ARCHIVE MEMBER',
        addresses: [
          {
            id: 'addr-1',
            label: 'Home',
            name: 'Arjun Sharma',
            phone: '+91 98765 43210',
            line1: 'Flat 402, Atelier Heights, 12th Main Indiranagar',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560038',
            isDefault: true,
          },
        ],
      },
    };
  },

  async register({ name, email, phone, password }) {
    if (!USE_MOCK_API) {
      const { data } = await api.post('/auth/register', { name, email, phone, password });
      return data;
    }
    await delay(500);
    if (!name || !email || !password) {
      throw new Error('Please fill in all required fields.');
    }
    return {
      token: 'demo_jwt_arkiv_token',
      user: {
        id: 'usr-' + Date.now(),
        name,
        email,
        phone: phone || '+91 98000 00000',
        memberSince: '2026',
        tier: 'ARCHIVE MEMBER',
        addresses: [],
      },
    };
  },
};
