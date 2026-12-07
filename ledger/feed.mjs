import { ingest } from "./ingest.mjs";
import { position, after } from "./offset.mjs";
import { bookmark, resume } from "./bookmark.mjs";

export function page(entries, limit, cursor) {
  const rows = entries.map(ingest).sort((a, b) => a.stamp - b.stamp || a.id - b.id);
  const pending = cursor ? rows.filter(row => after(position(row), resume(cursor))) : rows;
  const items = pending.slice(0, limit);
  return { items, cursor: items.length ? bookmark(position(items.at(-1))) : null };
}
