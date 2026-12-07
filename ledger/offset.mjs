export function position(row) {
  return [row.stamp, row.id];
}

export function after(left, right) {
  return left[0] > right[0] || (left[0] === right[0] && left[1] > right[1]);
}
