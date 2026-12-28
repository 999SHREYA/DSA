
function minAdditionalBulbs(lights: number[]): number {
    const n = lights.length;

    // Difference array to track illumination
    const diff = new Array(n + 1).fill(0);

    // Add coverage from existing working bulbs
    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            const left = Math.max(0, i - lights[i]);
            const right = Math.min(n - 1, i + lights[i]);

            diff[left]++;
            diff[right + 1]--;
        }
    }

    let active = 0;
    let answer = 0;
    let newBulbRight = -1;

    for (let i = 0; i < n; i++) {

        active += diff[i];

        // Already illuminated by an existing bulb
        // or an additional bulb
        if (active > 0 || i <= newBulbRight) {
            continue;
        }

        // Current position is not illuminated.
        // Install a new bulb at i + 1, if possible.
        answer++;

        const bulbPosition = Math.min(i + 1, n - 1);

        newBulbRight = Math.min(n - 1, bulbPosition + 1);
    }

    return answer;
}
