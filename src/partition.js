/**
 * Splits an array into two arrays based on the provided predicate.
 * @param {Array} array - The array to partition.
 * @param {Function} predicate - Function that returns truthy for items to include in the first group.
 * @returns {[Array, Array]} An array where the first element is the array of items that passed the predicate,
 * and the second element contains the items that failed.
 */
function partition(array, predicate) {
  const passing = [];
  const failing = [];
  for (const item of array) {
    if (predicate(item)) {
      passing.push(item);
    } else {
      failing.push(item);
    }
  }
  return [passing, failing];
}

export default partition;
