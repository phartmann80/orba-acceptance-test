/**
 * Convert a string to camelCase.
 * Supports spaces, hyphens and underscores as word separators.
 * Non‑string values cause a TypeError.
 */
export default function camelCase(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string');
  }
  // Replace hyphens and underscores with spaces, remove other non‑alphanumeric chars
  const cleaned = str
    .replace(/[_-]+/g, ' ')
    .replace(/[^\w\s]/g, ' ')
    .trim()
    .toLowerCase();
  const words = cleaned.split(/\s+/);
  if (words.length === 0) return '';
  return words
    .map((word, i) => {
      if (i === 0) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join('');
}
