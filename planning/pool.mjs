export function pool(fetch) {
  const byEdition = new Map();
  return function receive(book) {
    const key = book.edition;
    if (!byEdition.has(key)) byEdition.set(key, fetch(book));
    return byEdition.get(key);
  };
}
