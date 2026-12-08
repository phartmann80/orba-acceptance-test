function chunk(array, size) {
  if (!Number.isInteger(size) || size <= 0) {
    throw new TypeError('size must be a positive integer');
  }
  if (!Array.isArray(array)) return [];
  const result = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}
export default chunk;
