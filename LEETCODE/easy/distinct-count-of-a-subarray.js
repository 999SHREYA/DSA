var sumCounts = function(nums) {
    let ans = 0;

    for (let i = 0; i < nums.length; i++) {
        const set = new Set();

        for (let j = i; j < nums.length; j++) {
            set.add(nums[j]);

            const distinct = set.size;
            ans += distinct * distinct;
        }
    }

    return ans;
};