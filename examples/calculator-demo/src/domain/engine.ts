export type Evaluation =
  | { readonly ok: true; readonly value: number }
  | { readonly ok: false; readonly message: string };

type Token = { kind: 'number'; value: number } |
  { kind: 'operator'; value: '+' | '-' | '*' | '/' | '%' };

function tokenize(source: string): Token[] {
  if (source.length > 256) throw new Error('Expression too long');
  const tokens: Token[] = [];
  const pattern = /\s*(?:(\d+(?:\.\d*)?|\.\d+)([eE][+-]?\d+)?|([+*/%\-]))/y;
  let offset = 0;
  while (offset < source.length) {
    if (!source.slice(offset).trim()) break;
    pattern.lastIndex = offset;
    const match = pattern.exec(source);
    if (!match) throw new Error('Invalid character or number');
    offset = pattern.lastIndex;
    if (match[1] !== undefined) {
      const value = Number(match[1] + (match[2] ?? ''));
      if (!Number.isFinite(value)) throw new Error('Number out of range');
      tokens.push({ kind: 'number', value });
    } else {
      const value = match[3] as '+' | '-' | '*' | '/' | '%';
      tokens.push({ kind: 'operator', value });
    }
  }
  return tokens;
}

export function evaluate(expression: string): Evaluation {
  try {
    const tokens = tokenize(expression);
    let index = 0;
    const operator = () => {
      const t = tokens[index];
      return t?.kind === 'operator' ? t.value : undefined;
    };
    function atom(): number {
      let sign = 1;
      while (operator() === '+' || operator() === '-') {
        if (operator() === '-') sign = -sign;
        index++;
      }
      const t = tokens[index++];
      if (t?.kind !== 'number') throw new Error('Expected a number');
      return sign * t.value;
    }
    function term(): number {
      let value = atom();
      while (operator() === '*' || operator() === '/' || operator() === '%') {
        const op = operator(); index++;
        const rhs = atom();
        if ((op === '/' || op === '%') && rhs === 0) throw new Error('Division by zero');
        value = op === '*' ? value * rhs : op === '/' ? value / rhs : value % rhs;
        if (!Number.isFinite(value)) throw new Error('Result out of range');
      }
      return value;
    }
    let value = term();
    while (operator() === '+' || operator() === '-') {
      const op = operator(); index++;
      const rhs = term();
      value = op === '+' ? value + rhs : value - rhs;
      if (!Number.isFinite(value)) throw new Error('Result out of range');
    }
    if (index !== tokens.length) throw new Error('Unexpected token');
    return { ok: true, value };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : 'Invalid expression' };
  }
}

export function formatResult(value: number): string {
  // Display precision policy, not exact decimal arithmetic.
  return String(Number(value.toPrecision(12)));
}
