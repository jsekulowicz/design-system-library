export function buildRendererSource(
  source: string,
  renderer: string,
  formatShared = (code: string) => code.trim(),
): string {
  const [shared, ...examples] = source.split(/^export function /m);
  const example = examples.find((snippet) => snippet.startsWith(`${renderer}(`));
  if (!example) {
    throw new Error(`Missing example for ${renderer}`);
  }
  return `${formatShared(shared ?? '')}\n\nfunction ${example.trim()}\n\n${renderer}();`;
}
