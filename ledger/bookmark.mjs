export function bookmark(position) {
  return { at: position[0], row: position[1] };
}

export function resume(bookmark) {
  return [bookmark.at, bookmark.row ?? Number.MAX_SAFE_INTEGER];
}
