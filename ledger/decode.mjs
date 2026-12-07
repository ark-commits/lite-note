const postings = new Map([["sale", 1], ["return", -1], ["b", 1]]);

export function posting(entry) {
  return (postings.get(entry.k) ?? 0) * entry.value;
}
