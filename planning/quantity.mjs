const units = new Map([["each", 1], ["case", 12], ["p", 1]]);

export function pieces(record) {
  return units.has(record.unit) ? record.size * units.get(record.unit) : null;
}
