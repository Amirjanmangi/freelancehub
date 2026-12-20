/**
 * Obfuscated route paths — not guessable (/admin, /wallet blocked via redirects).
 * Change ADMIN_PATH / WALLET_PATH in production via Vite env if needed.
 */
export const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || '/p/h4r8t2v6k9m3x7q5n1w8c2l6';
export const WALLET_PATH = import.meta.env.VITE_WALLET_PATH || '/p/z7k9m2x4f8w3n6q1b5h8r2t4v9k3';

export const ROUTES = {
  home: '/',
  inbox: '/inbox',
  console: ADMIN_PATH,
  wallet: WALLET_PATH,
  dashboard: '/dashboard',
  orders: '/orders',
  login: '/login',
};

export const consolePath = (segment = '') =>
  segment ? `${ADMIN_PATH}/${segment.replace(/^\//, '')}` : ADMIN_PATH;

export const LEGACY_BLOCKED = ['/admin', '/console', '/wallet'];
