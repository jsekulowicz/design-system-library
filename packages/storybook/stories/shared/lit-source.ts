interface LitExample {
  imports: string[];
  declarations?: string[];
  markup: string;
}

export function buildLitSource({ imports, declarations = [], markup }: LitExample): string {
  return [
    "import { html } from 'lit';",
    ...imports.map((path) => `import '@jsekulowicz/ds-components/${path}';`),
    ...declarations.map((declaration) => `\n${declaration}`),
    `\nhtml\`\n${markup}\n\`;`,
  ].join('\n');
}

export function buildRowsSource(name: string, rows: readonly object[]): string {
  const entries = rows.map((row) => `  ${JSON.stringify(row)},`);
  return `const ${name} = [\n${entries.join('\n')}\n];`;
}
