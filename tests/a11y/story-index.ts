import { existsSync, readFileSync } from 'node:fs';

interface IndexEntry {
  type: string;
  id: string;
}

interface StorybookIndex {
  entries: Record<string, IndexEntry>;
}

const storybookIndexUrl = new URL('../../packages/storybook/storybook-static/index.json', import.meta.url);

function readIndex(): StorybookIndex {
  if (!existsSync(storybookIndexUrl)) {
    throw new Error('The Storybook index is missing. Run `pnpm --filter @ds/storybook build` first.');
  }
  return JSON.parse(readFileSync(storybookIndexUrl, 'utf8')) as StorybookIndex;
}

export function readStoryIds(): string[] {
  return Object.values(readIndex().entries)
    .filter((entry) => entry.type === 'story')
    .map((entry) => entry.id);
}
