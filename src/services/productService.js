import api, { USE_MOCK_API, delay } from './api';
import { PRODUCTS, CATEGORIES, COLLECTIONS, REVIEWS_SEED } from '../data/mockData';

export const productService = {
  async getProducts(params = {}) {
    if (!USE_MOCK_API) {
      const { data } = await api.get('/products', { params });
      return data;
    }

    await delay(280);
    let list = [...PRODUCTS];

    if (params.category && params.category !== 'all') {
      list = list.filter((p) => p.category === params.category);
    }
    if (params.collection && params.collection !== 'all') {
      list = list.filter((p) => p.collection === params.collection);
    }
    if (params.gender && params.gender !== 'all') {
      list = list.filter((p) => p.gender === params.gender || p.gender === 'unisex');
    }
    if (params.search) {
      const q = params.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    }
    if (params.sizes && params.sizes.length > 0) {
      list = list.filter((p) => params.sizes.some((s) => p.sizes.includes(s)));
    }
    if (params.colors && params.colors.length > 0) {
      list = list.filter((p) =>
        p.colors.some((c) => params.colors.includes(c.name.toLowerCase()))
      );
    }
    if (typeof params.minPrice === 'number') {
      list = list.filter((p) => p.price >= params.minPrice);
    }
    if (typeof params.maxPrice === 'number') {
      list = list.filter((p) => p.price <= params.maxPrice);
    }
    if (params.filter === 'new') {
      list = list.filter((p) => p.isNew);
    } else if (params.filter === 'trending') {
      list = list.filter((p) => p.isTrending);
    } else if (params.filter === 'bestsellers') {
      list = list.filter((p) => p.isBestSeller);
    }

    switch (params.sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => Number(b.isTrending) - Number(a.isTrending) || b.reviewCount - a.reviewCount);
    }

    return {
      items: list,
      total: list.length,
    };
  },

  async getProductBySlug(slugOrId) {
    if (!USE_MOCK_API) {
      const { data } = await api.get(`/products/${slugOrId}`);
      return data;
    }

    await delay(220);
    const product = PRODUCTS.find((p) => p.slug === slugOrId || p.id === slugOrId);
    if (!product) {
      throw new Error('Product not found');
    }
    const related = PRODUCTS.filter(
      (p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection)
    ).slice(0, 4);

    return {
      product,
      related,
      reviews: REVIEWS_SEED,
    };
  },

  async getCategories() {
    if (!USE_MOCK_API) {
      const { data } = await api.get('/categories');
      return data;
    }
    await delay(120);
    return CATEGORIES;
  },

  async getCollections() {
    if (!USE_MOCK_API) {
      const { data } = await api.get('/collections');
      return data;
    }
    await delay(120);
    return COLLECTIONS;
  },

  async checkPincode(pincode) {
    if (!USE_MOCK_API) {
      const { data } = await api.get(`/shipping/check-pincode/${pincode}`);
      return data;
    }

    await delay(400);
    const clean = String(pincode).trim();
    if (!/^\d{6}$/.test(clean)) {
      return { serviceable: false, message: 'Enter a valid 6-digit Indian PIN code.' };
    }
    const metroPrefixes = ['11', '40', '56', '50', '60', '70', '16', '30', '38', '41'];
    const isMetro = metroPrefixes.some((pref) => clean.startsWith(pref));
    return {
      serviceable: true,
      codAvailable: true,
      days: isMetro ? '2–3 business days' : '4–6 business days',
      cityHint: isMetro ? 'Express Air Dispatch' : 'Standard Surface Dispatch',
      message: isMetro
        ? 'Express delivery in 2–3 business days. COD & Free Exchange available.'
        : 'Delivery in 4–6 business days. COD & Free Exchange available.',
    };
  },
};
