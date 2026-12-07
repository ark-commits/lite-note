export function openLease(sequence) {
  return { token: sequence, rev: 1 };
}

export function renewLease(old, sequence) {
  return { token: sequence, rev: old.rev + 1 };
}
