/** Vectors are L2-normalized at embedding time, so the dot product is the cosine similarity. */
export function dot(a: readonly number[], b: readonly number[]): number {
  let sum = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) sum += a[i] * b[i];
  return sum;
}

/**
 * Brute-force top-k. Fine up to ~10k chunks; beyond that move to a vector DB.
 * With several query vectors (rephrasings of one question), an item scores its best match.
 */
export function topK<T extends { vector: readonly number[] }>(
  query: readonly number[] | readonly (readonly number[])[],
  items: readonly T[],
  k: number
): { item: T; score: number }[] {
  const queries = (Array.isArray(query[0]) ? query : [query]) as readonly (readonly number[])[];
  return items
    .map((item) => ({ item, score: Math.max(...queries.map((q) => dot(q, item.vector))) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

/** Scales a vector to length 1. */
export function normalize(v: readonly number[]): number[] {
  const length = Math.sqrt(dot(v, v));
  return length === 0 ? [...v] : v.map((x) => x / length);
}
