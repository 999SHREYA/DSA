var solution = function (isBadVersion: (version: number) => boolean) {
    return function (n: number): number {
        let left = 1;
        let right = n;

        while (left < right) {
            const mid = left + Math.floor((right - left) / 2);

            if (isBadVersion(mid)) {
                right = mid;      // mid could be the first bad one
            } else {
                left = mid + 1;   // first bad one is after mid
            }
        }

        return left;
    };
};
