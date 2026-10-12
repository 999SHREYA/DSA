/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxSum = function(nums, k) {
    const MOD = 1000000007n;
    const cnt = new Array(30).fill(0);

    // Count set bits at each position
    for (const x of nums) {
        for (let b = 0; b < 30; b++) {
            if ((x >> b) & 1) cnt[b]++;
        }
    }

    let result = 0n;
    for (let i = 0; i < k; i++) {
        let cur = 0;
        for (let b = 0; b < 30; b++) {
            if (cnt[b] > 0) {
                cur |= (1 << b);
                cnt[b]--;
            }
        }
        if (cur === 0) break; // no bits left, remaining numbers are 0
        const v = BigInt(cur);
        result = (result + v * v) % MOD;
    }

    return Number(result);
};

// Complexity: O(30·n + 30·k) time, O(1) extra space.