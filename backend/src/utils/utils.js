/**
 * Generate a random short code for URL shortening
 * @param {number} length
 * @returns {string}
 */
export function generateShortCode(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Validate a URL format
 * @param {string} url
 * @returns {boolean}
 */
export function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Format log entries for your custom logger
 * @param {object} req
 * @returns {string}
 */
export function formatLogEntry(req) {
  return `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} from ${req.ip}`;
}
