export function pool(fetch) {
  const byEdition = new Map();
  return function receive(book) {
    const key = JSON.stringify([book.zone, book.edition]);
    if (!byEdition.has(key)) byEdition.set(key, fetch(book));
    return byEdition.get(key);
  };
}
