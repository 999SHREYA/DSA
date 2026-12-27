/**
 * @param {number[]} nums
 * @return {string}
 */
var largestNumber = function(nums) {
    const result = nums
        .map(String)
        .sort((a, b) => (b + a).localeCompare(a + b))
        .join('');

    // If the largest element is "0", all elements are zero
    return result[0] === '0' ? '0' : result;
};
