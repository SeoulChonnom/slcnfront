import { describe, expect, it } from 'vitest';
import tokens from '../tokens.css?raw';

// DESIGN.md section 4: six sizes (40 hero only, 28, 21, 16, 14, 12px) and two
// weights (400, 600). Every stylesheet under src/ is loaded as raw text so a
// literal size or weight cannot creep back in unnoticed.

const stylesheets = import.meta.glob('/src/**/*.css', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const SIZE_TOKENS = [
  '--text-display-xl',
  '--text-display-md',
  '--text-tagline',
  '--text-body',
  '--text-caption',
  '--text-fine',
];

// Built from suffixes so the retired names never appear literally in src/.
const RETIRED_TOKENS = [
  'display-lg',
  'display-sm',
  'lead',
  'body-lg',
  'nav',
].map((name) => `--text-${name}`);

// The home hero headline is the only fluid size.
const HERO_CLAMP = 'clamp(1.75rem, 3.4vw, 2.5rem)';

// Relative sizes tied to the parent element. Nothing needs them today; add a
// value here, with the reason, if a rule genuinely has to follow its parent.
const ALLOWED_RELATIVE_SIZES: string[] = [];

// Selectors whose size is dictated by a third party and cannot use a token.
// Keep empty unless a rule genuinely cannot comply, and say why.
const ALLOWED_SELECTORS: string[] = [];

interface Declaration {
  file: string;
  selector: string;
  property: string;
  value: string;
}

function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

/** Collects every `font-size` / `font-weight` declaration with its selector. */
function collectDeclarations(): Declaration[] {
  const found: Declaration[] = [];

  for (const [file, raw] of Object.entries(stylesheets)) {
    const css = stripComments(raw);
    const stack: string[] = [];
    let buffer = '';

    for (const char of css) {
      if (char === '{') {
        stack.push(buffer.trim().replace(/\s+/g, ' '));
        buffer = '';
      } else if (char === '}') {
        stack.pop();
        buffer = '';
      } else if (char === ';') {
        const match = buffer
          .trim()
          .match(/^(font-size|font-weight)\s*:\s*([\s\S]*)$/);

        if (match) {
          found.push({
            file,
            selector: stack[stack.length - 1] ?? '',
            property: match[1],
            value: match[2].trim().replace(/\s+/g, ' '),
          });
        }
        buffer = '';
      } else {
        buffer += char;
      }
    }
  }

  return found;
}

const declarations = collectDeclarations();

describe('type ramp tokens', () => {
  it('defines exactly the six size tokens', () => {
    const defined = [...tokens.matchAll(/^\s*(--text-[a-z-]+)\s*:/gm)].map(
      (match) => match[1]
    );

    expect([...defined].sort()).toEqual([...SIZE_TOKENS].sort());
  });

  it('defines none of the retired size tokens', () => {
    for (const token of RETIRED_TOKENS) {
      expect(tokens).not.toContain(`${token}:`);
    }
  });

  it('sets --text-body to 1rem', () => {
    expect(tokens).toMatch(/--text-body:\s*1rem\s*;/);
  });

  it('is not referenced by any retired token anywhere under src/', () => {
    for (const [file, css] of Object.entries(stylesheets)) {
      for (const token of RETIRED_TOKENS) {
        expect(
          new RegExp(`${token}(?![a-z-])`).test(css),
          `${file} still mentions ${token}`
        ).toBe(false);
      }
    }
  });
});

describe('type ramp usage', () => {
  it('finds stylesheets and declarations to check', () => {
    expect(Object.keys(stylesheets).length).toBeGreaterThan(10);
    expect(declarations.length).toBeGreaterThan(100);
  });

  it('uses only ramp tokens, the hero clamp or an allow-listed relative size for font-size', () => {
    const allowedTokens = SIZE_TOKENS.map((token) => `var(${token})`);
    const offenders = declarations
      .filter((d) => d.property === 'font-size')
      .filter((d) => !ALLOWED_SELECTORS.includes(d.selector))
      .filter(
        (d) =>
          !allowedTokens.includes(d.value) &&
          d.value !== HERO_CLAMP &&
          !ALLOWED_RELATIVE_SIZES.includes(d.value)
      )
      .map((d) => `${d.file} ${d.selector}: font-size: ${d.value}`);

    expect(offenders).toEqual([]);
  });

  it('keeps the hero clamp to a single selector', () => {
    const clamps = declarations.filter(
      (d) => d.property === 'font-size' && d.value.startsWith('clamp(')
    );

    expect(clamps).toHaveLength(1);
    expect(clamps[0].selector).toBe('.slcn-home__title');
  });

  it('declares font-weight only through --weight-body or --weight-strong', () => {
    const allowed = ['var(--weight-body)', 'var(--weight-strong)'];
    const offenders = declarations
      .filter((d) => d.property === 'font-weight')
      .filter((d) => !allowed.includes(d.value))
      .map((d) => `${d.file} ${d.selector}: font-weight: ${d.value}`);

    expect(offenders).toEqual([]);
  });
});
