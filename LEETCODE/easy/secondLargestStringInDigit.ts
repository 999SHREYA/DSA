function secondHighest(s: string): number {
  let largest = -1;
  let secondLargest = -1;

  for (let i = 0; i < s.length; i++) {
    const ch = s[i];

    if (ch >= "0" && ch <= "9") {
      const digit = ch.charCodeAt(0) - 48;

      if (digit > largest) {
        secondLargest = largest;
        largest = digit;
      } else if (digit < largest && digit > secondLargest) {
        secondLargest = digit;
      }
    }
  }

  return secondLargest;
}
