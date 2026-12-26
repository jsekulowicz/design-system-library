import people from './people.ts?raw';

function buildDeclarations(source: string): string {
  const modules = source.includes("from './people'") ? [people, source] : [source];
  const lines = modules
    .join('\n')
    .split('\n')
    .filter((line) => !line.includes("from './people'"));
  const imports = new Set(lines.filter((line) => line.startsWith('import ')));
  const declarations = lines
    .filter((line) => !imports.has(line))
    .join('\n')
    .trim();
  return [...imports, '', declarations].join('\n');
}

export function buildTableSource(source: string, renderer: string): string {
  const [shared, ...examples] = source.split(/^export function /m);
  const example = examples.find((snippet) => snippet.startsWith(`${renderer}(`));
  if (!example) {
    throw new Error(`Missing table example for ${renderer}`);
  }
  return `${buildDeclarations(shared!)}\n\nfunction ${example.trim()}\n\n${renderer}();`;
}
