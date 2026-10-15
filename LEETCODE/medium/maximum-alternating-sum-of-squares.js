var maxAlternatingSum = function(nums) {
    let squares = nums.map(num => num * num);

    squares.sort((a, b) => a - b);

    let score = 0;
    let n = nums.length;

    for (let i = 0; i < n; i++) {
        if (i < Math.ceil(n / 2)) {
            score += squares[n - 1 - i];
        } else {
            score -= squares[n - 1 - i];
        }
    }

    return score;
};