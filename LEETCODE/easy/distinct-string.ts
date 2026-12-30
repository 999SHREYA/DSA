
function kthDistinct(arr: string[], k: number): string {

    // Step 1: Create a frequency map
    const map = new Map<string, number>();

    // Step 2: Count frequency of each string
    for (const str of arr) {
        map.set(str, (map.get(str) || 0) + 1);
    }

    // Step 3: Traverse original array
    for (const str of arr) {

        // Check if string appears exactly once
        if (map.get(str) === 1) {

            k--;

            // Found kth distinct string
            if (k === 0) {
                return str;
            }
        }
    }

    // Step 4: If kth distinct string doesn't exist
    return "";
}
