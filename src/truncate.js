/**
 * Truncate a string to a maximum length.
 * If the text fits within maxLength, it is returned unchanged.
 * Otherwise, the string is cut to (maxLength - 1) characters and an ellipsis (U+2026) is appended.
 *
 * @param {string} text - The text to truncate.
 * @param {number} maxLength - Maximum allowed length (including the ellipsis).
 * @returns {string} - The possibly truncated string.
 */
export default function truncate(text, maxLength) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  if (typeof maxLength !== 'number' || maxLength < 0) {
    throw new TypeError('maxLength must be a non-negative number');
  }
  if (text.length <= maxLength) {
    return text;
  }
  // When maxLength is 0, slice with -1 yields empty string; we still return just ellipsis.
  if (maxLength === 0) {
    return '…';
  }
  return text.slice(0, maxLength - 1) + '…';
}
