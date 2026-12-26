import { buildRendererSource } from '../../shared/renderer-source';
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
  return buildRendererSource(source, renderer, buildDeclarations);
}
