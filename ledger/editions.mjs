const halfDay = 12 * 60;

export function edition(minute) {
  return Math.floor(minute / halfDay);
}

export function multiplier(editionId) {
  return [2, 3, 4][editionId % 3];
}
