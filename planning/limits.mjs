export function descriptor(zone, day) {
  return { zone, edition: Math.floor(day / 7) };
}

export function slots(book) {
  const base = book.zone === "lake" ? 14 : 23;
  return base + book.edition;
}
