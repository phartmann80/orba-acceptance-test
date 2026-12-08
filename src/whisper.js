/**
 * Convert a string to lowercase.
 * @param {string} str - The string to transform.
 * @returns {string} The lowercased string.
 * @throws {TypeError} If the provided argument is not a string.
 */
export function whisper(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Argument must be a string');
  }
  return str.toLowerCase();
}
