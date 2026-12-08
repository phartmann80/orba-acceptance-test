export function shout(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Argument must be a string');
  }
  return `${str.toUpperCase()}!`;
}
