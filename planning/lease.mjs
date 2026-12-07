export function openLease(sequence) {
  return { token: sequence, rev: 1 };
}

export function renewLease(old, sequence) {
  return { token: old.token, rev: old.rev + 1 };
}
