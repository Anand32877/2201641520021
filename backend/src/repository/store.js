// Simple in-memory store for shortened URLs
const urlStore = new Map();

/**
 * Save a shortened URL mapping
 * @param {string} shortCode - The generated short code
 * @param {string} originalUrl - The original long URL
 */
export function saveUrl(shortCode, originalUrl) {
  urlStore.set(shortCode, {
    originalUrl,
    createdAt: new Date()
  });
}

/**
 * Retrieve the original URL by short code
 * @param {string} shortCode
 * @returns {string|null}
 */
export function getUrl(shortCode) {
  const entry = urlStore.get(shortCode);
  return entry ? entry.originalUrl : null;
}

/**
 * Check if a short code exists
 * @param {string} shortCode
 * @returns {boolean}
 */
export function exists(shortCode) {
  return urlStore.has(shortCode);
}
