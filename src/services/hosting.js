/**
 * Dr. Debuggers — Isolated Hosting & Infrastructure Service Layer
 * 
 * Provides centralized access to verified hosting products, categories,
 * external link validation, in-memory caching, and resilient fallback handling.
 */

import { hostingCategories, HOSTING_BASE_URL } from '../data/hosting-services.js';

// Cache configuration
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes cache
let memoryCache = {
  categories: null,
  timestamp: 0,
};

/**
 * Validate that an external URL strictly targets the approved hosting domain.
 * Prevents arbitrary domain injection and malicious redirects.
 * @param {string} url - Target URL to validate
 * @returns {boolean} True if the URL is a safe hosting.drdebuggers.com destination
 */
export function validateHostingUrl(url) {
  if (!url || typeof url !== 'string') return false;

  try {
    const parsed = new URL(url, HOSTING_BASE_URL);
    const allowedHostname = 'hosting.drdebuggers.com';
    return parsed.hostname === allowedHostname && (parsed.protocol === 'https:' || parsed.protocol === 'http:');
  } catch {
    return false;
  }
}

/**
 * Clean and ensure a hosting URL safely points to hosting.drdebuggers.com
 * @param {string} pathOrUrl - Relative path or full URL
 * @returns {string} Sanitized destination URL
 */
export function getSafeHostingUrl(pathOrUrl = '') {
  if (!pathOrUrl || typeof pathOrUrl !== 'string') return HOSTING_BASE_URL;

  // Disallow javascript:, data:, vbscript: or any pseudo-protocol
  if (/^[a-zA-Z0-9_-]+:/.test(pathOrUrl) && !pathOrUrl.startsWith('http://') && !pathOrUrl.startsWith('https://')) {
    return HOSTING_BASE_URL;
  }

  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return validateHostingUrl(pathOrUrl) ? pathOrUrl : HOSTING_BASE_URL;
  }

  // Validate relative path characters
  if (!/^\/?[a-zA-Z0-9_\-./?=&%#]*$/.test(pathOrUrl)) {
    return HOSTING_BASE_URL;
  }

  // Sanitize path
  const sanitizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  const fullUrl = `${HOSTING_BASE_URL}${sanitizedPath}`;
  return validateHostingUrl(fullUrl) ? fullUrl : HOSTING_BASE_URL;
}

/**
 * Retrieve all verified hosting service categories.
 * Features in-memory caching and non-blocking fallback.
 * @returns {Promise<Array>} Array of category objects
 */
export async function getHostingCategories() {
  const now = Date.now();

  // Return valid cached categories if available
  if (memoryCache.categories && (now - memoryCache.timestamp < CACHE_TTL_MS)) {
    return memoryCache.categories;
  }

  try {
    // In future, if an official backend proxy endpoint is configured, fetch here:
    // const res = await fetch('/api/hosting-products');
    // const data = await res.json();
    
    // Controlled source of truth
    const data = hostingCategories;

    memoryCache = {
      categories: data,
      timestamp: now,
    };

    return data;
  } catch (error) {
    console.warn('Hosting service fetch encountered an issue, using verified fallback data:', error);
    return hostingCategories;
  }
}

/**
 * Retrieve all verified products for a specific category ID.
 * @param {string} categoryId - Target category ID
 * @returns {Promise<Array>} Array of product objects
 */
export async function getHostingProducts(categoryId) {
  const categories = await getHostingCategories();
  if (!categoryId) {
    // Return all products flattened
    return categories.flatMap(cat => cat.products || []);
  }

  const found = categories.find(cat => cat.id === categoryId);
  return found ? found.products || [] : [];
}

/**
 * Retrieve a specific verified product by ID.
 * @param {string} productId - Target product ID
 * @returns {Promise<Object|null>} Product object or null
 */
export async function getHostingProduct(productId) {
  const allProducts = await getHostingProducts();
  return allProducts.find(prod => prod.id === productId) || null;
}

/**
 * Format starting price string consistently
 * @param {number|string} price 
 * @param {string} currency 
 * @param {string} period 
 * @returns {string} Formatted price label
 */
export function formatStartingPrice(price, currency = '₹', period = 'month') {
  if (price === undefined || price === null || price === '') {
    return 'Custom Specification';
  }
  return `Starting from ${currency}${price}/${period}`;
}
