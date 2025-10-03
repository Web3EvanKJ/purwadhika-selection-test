type Domino = [number, number];

// Count doubles
export function countDoubles(dominoes: Domino[]): number {
  return dominoes.filter(([a, b]) => a === b).length;
}

// Sort ascending
export function sortAsc(dominoes: Domino[]): Domino[] {
  return [...dominoes].sort((a, b) => {
    const sumA = a[0] + a[1];
    const sumB = b[0] + b[1];

    if (sumA === sumB) {
      // convert to decimal
      const decA = parseFloat(`${a[0]}.${a[1]}`);
      const decB = parseFloat(`${b[0]}.${b[1]}`);
      return decA - decB;
    }
    return sumA - sumB;
  });
}

// Sort descending
export function sortDesc(dominoes: Domino[]): Domino[] {
  return [...dominoes].sort((a, b) => {
    const sumA = a[0] + a[1];
    const sumB = b[0] + b[1];

    if (sumA === sumB) {
      // convert to decimal
      const decA = parseFloat(`${a[0]}.${a[1]}`);
      const decB = parseFloat(`${b[0]}.${b[1]}`);
      return decB - decA;
    }
    return sumB - sumA;
  });
}

// Remove Duplicate
export function removeDuplicate(dominoes: Domino[]): Domino[] {
  const counts: Record<string, number> = {};

  // Count each domino
  for (const [a, b] of dominoes) {
    const key = a <= b ? `${a},${b}` : `${b},${a}`;
    counts[key] = (counts[key] || 0) + 1;
  }

  // Keep only those that appear once
  return dominoes.filter(([a, b]) => {
    const key = a <= b ? `${a},${b}` : `${b},${a}`;
    return counts[key] === 1;
  });
}

// Flip cards
export function flipCard(dominoes: Domino[]): Domino[] {
  return dominoes.map(([a, b]) => [b, a]);
}

// Remove by total
export function removeByTotal(dominoes: Domino[], total: number): Domino[] {
  return dominoes.filter(([a, b]) => a + b !== total);
}
