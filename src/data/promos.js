/**
 * Promo Codes Vault & Delivery Fee Rules
 * Ported verbatim from cart.js
 */

export const DELIVERY_FEE_BASE = 99;
export const FREE_DELIVERY_THRESHOLD = 1500;

export const PROMO_CODES = {
  KHALO20: {
    code: 'KHALO20',
    type: 'percent',
    value: 20,
    minSubtotal: 1500,
    title: '20% OFF (Karahi & Handi)',
    desc: '20% off orders above Rs. 1,500',
  },
  FREEDEL: {
    code: 'FREEDEL',
    type: 'free_delivery',
    value: 0,
    minSubtotal: 800,
    title: 'FREE EXPRESS DELIVERY',
    desc: 'Free doorstep delivery on orders above Rs. 800',
  },
  FEAST500: {
    code: 'FEAST500',
    type: 'flat',
    value: 500,
    minSubtotal: 2500,
    title: 'FLAT RS. 500 OFF',
    desc: 'Flat Rs. 500 off feasts above Rs. 2,500',
  },
  MIDNIGHT40: {
    code: 'MIDNIGHT40',
    type: 'percent',
    value: 40,
    minSubtotal: 500,
    title: '40% MIDNIGHT CRAVE',
    desc: '40% discount on late night orders above Rs. 500',
  },
  KHALO50: {
    code: 'KHALO50',
    type: 'flat',
    value: 150,
    minSubtotal: 500,
    title: 'RS. 150 OFF',
    desc: 'Rs. 150 off orders above Rs. 500',
  },
  WELCOME: {
    code: 'WELCOME',
    type: 'percent',
    value: 10,
    minSubtotal: 0,
    title: '10% WELCOME DISCOUNT',
    desc: '10% welcome discount on any order',
  },
};
