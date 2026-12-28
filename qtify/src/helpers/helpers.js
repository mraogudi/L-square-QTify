export function truncate(input, length = 50) {
  if (!input || input.length <= length) return input;
  return `${input.slice(0, length)}...`;
}
