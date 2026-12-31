function kthDistinct(arr: string[], k: number): string {
    const frequency = new Map<string, number>();

    // Step 1: Count frequency of every string
    for (const str of arr) {
        frequency.set(str, (frequency.get(str) || 0) + 1);
    }

    // Step 2: Find the kth string occurring exactly once
    for (const str of arr) {
        if (frequency.get(str) === 1) {
            k--;

            if (k === 0) {
                return str;
            }
        }
    }

    return "";
}
