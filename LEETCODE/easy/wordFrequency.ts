function mostFrequentTwoPass(words: string[]): string {
  if (words.length === 0) return "";

  const freq = new Map<string, number>();

  // Phase 1: Sirf counting
  for (const word of words) {
    freq.set(word, (freq.get(word) ?? 0) + 1);
  }

  // Phase 2: Sirf winner chunna
  let maxCount = 0;
  let winner = "";

  for (const [word, count] of freq) {
    if (count > maxCount) {
      maxCount = count;
      winner = word;
    }
  }

  return winner;
}
