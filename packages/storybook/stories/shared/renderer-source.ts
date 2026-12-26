const STATEMENT_START = /^(?=(?:import|const|function|interface|type) ?)/m;
const IMPORTED_ELEMENT = /^import '.*?\/([\w-]+)(?:\/define)?';/;
const DECLARED_NAME = /^(?:import (?:type )?\{|const|function|interface|type) (\w+)/;

function findIntroducedName(statement: string): string {
  return (IMPORTED_ELEMENT.exec(statement) ?? DECLARED_NAME.exec(statement))?.[1] ?? '';
}

function prependIfUsed(code: string, statement: string): string {
  const name = findIntroducedName(statement);
  if (name === '' || !new RegExp(`\\b${name}\\b`).test(code)) {
    return code;
  }
  const separator = code.startsWith('import ') ? '\n' : '\n\n';
  return `${statement.trim()}${separator}${code}`;
}

export function buildRendererSource(source: string, renderer: string): string {
  const [shared = '', ...examples] = source.split(/^export function /m);
  const example = examples.find((snippet) => snippet.startsWith(`${renderer}(`));
  if (!example) {
    throw new Error(`Missing example for ${renderer}`);
  }
  const statements = shared.replace(/^export /gm, '').split(STATEMENT_START);
  return `${statements.reduceRight(prependIfUsed, `function ${example.trim()}`)}\n\n${renderer}();`;
}
