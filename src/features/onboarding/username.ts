export function validUsername(value: string) {
  return /^[a-z0-9._]{3,30}$/.test(value);
}
export function suggestUsernames(first: string, last: string) {
  const [given, family] = [first, last].map((name) =>
    name.toLowerCase().replace(/[^a-z0-9]/g, ""),
  );
  if (!given || !family) return [];
  return [
    given.slice(0, 28) + "." + family,
    given.slice(0, 28) + "_" + family[0],
    "its" + given,
  ]
    .map((name) => name.slice(0, 30))
    .filter(validUsername);
}
