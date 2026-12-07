export function matches(active, completion) {
  return active.token === completion.token && active.rev === completion.rev;
}
