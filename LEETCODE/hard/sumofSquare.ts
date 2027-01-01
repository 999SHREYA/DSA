
function maxSum(nums: number[], k: number): number {
    const MOD = 1000000007n;

    const bitCount = new Array(32).fill(0);

    // Step 1: Count set bits
    for (const num of nums) {
        for (let bit = 0; bit < 32; bit++) {
            if ((num & (1 << bit)) !== 0) {
                bitCount[bit]++;
            }
        }
    }

    let answer = 0n;

    // Step 2: Construct k numbers greedily
    for (let i = 0; i < k; i++) {
        let current = 0n;

        for (let bit = 0; bit < 32; bit++) {
            if (bitCount[bit] > 0) {
                current += (1n << BigInt(bit));
                bitCount[bit]--;
            }
        }

        // Step 3: Square safely using BigInt
        answer = (answer + current * current) % MOD;
    }

    return Number(answer);
}
