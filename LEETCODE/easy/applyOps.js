let nums = [1, 2, 2, 1, 1, 0];

function applyOps(nums) {
    let j = 0; // next position for a non-zero value

    for (let i = 0; i < nums.length; i++) {
        // Apply the operation (only if there is a next element)
        if (i < nums.length - 1 && nums[i] === nums[i + 1]) {
            nums[i] *= 2;
            nums[i + 1] = 0;
        }

        // Move non-zero values to the front
        if (nums[i] !== 0) {
            [nums[i], nums[j]] = [nums[j], nums[i]];
            j++;
        }
    }

    return nums;
}

console.log(applyOps(nums)); // [1, 4, 2, 0, 0, 0]
