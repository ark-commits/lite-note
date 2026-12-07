const units = new Map([["each", 1], ["case", 12]]);

export function pieces(record) {
  return units.has(record.unit) ? record.size * units.get(record.unit) : null;
}
