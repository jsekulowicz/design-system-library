import { describe, expect, it } from 'vitest';

const styleSources = import.meta.glob<string>(
  ['./*/*/*styles.ts', './shared/*styles.ts', '!./data-display/icon/icon.styles.ts'],
  {
    eager: true,
    query: '?raw',
    import: 'default',
  },
);

function findDeclarations(pattern: RegExp): string[] {
  return Object.entries(styleSources).flatMap(([path, source]) =>
    source
      .split('\n')
      .filter((line) => pattern.test(line))
      .map((line) => `${path}: ${line.trim()}`),
  );
}

describe('the component styles', () => {
  it('set the 1px, 1.5px and 2px border widths with the border tokens, so a theme can change every border at once', () => {
    expect(findDeclarations(/^\s*(border|outline)[a-z-]*:\s*(1|1\.5|2)px (solid|dashed|dotted)/)).toEqual([]);
  });

  it('set body text sizes with the font size tokens', () => {
    expect(findDeclarations(/^\s*font-size:\s*(0\.75rem|0\.875rem|1rem|12px|14px|16px)\s*;/)).toEqual([]);
  });

  it('draw success, warning and danger borders with the status text colors, since the base ones fall below 3:1 in the dark theme', () => {
    expect(findDeclarations(/^\s*border[a-z-]*:.*var\(--ds-color-(success|warning|danger)\)/)).toEqual([]);
  });

  it('round pills with the full radius token', () => {
    expect(findDeclarations(/^\s*border-radius:\s*9{3,}px/)).toEqual([]);
  });
});
