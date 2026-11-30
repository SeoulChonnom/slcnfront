import { describe, expect, it } from 'vitest';

// DESIGN.md section 6, "The Glass Legibility Rule". Every Seoul Glass surface
// needs a plain backdrop blur of at least 12px in every engine, with the SVG
// refraction layered on only as an enhancement.
//
// Why the structure is fixed: when a rule carries both a plain blur and a
// `... url(#slcnLiquidGlass)` variant of backdrop-filter, the production CSS
// minifier (Lightning CSS) collapses them and deletes the plain blur, so
// Chrome computed `backdrop-filter: none` while `pnpm dev` looked fine. The
// refraction therefore lives in its own @supports block, never in the same
// rule as the plain blur. Run against raw source so it fails before a build.

const stylesheets = import.meta.glob('/src/**/*.css', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const MIN_BLUR_PX = 12;
const URL_REF = 'url(#slcnLiquidGlass)';
const SUPPORTS_OPEN = '@supports (backdrop-filter: url(#slcnLiquidGlass))';

type Rule = { selector: string; body: string };

function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

/** Returns the index just past the brace that closes the one at `open`. */
function findBlockEnd(css: string, open: number): number {
  let depth = 0;
  for (let i = open; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}') {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  throw new Error('Unbalanced braces in stylesheet');
}

/** Splits CSS into the enhancement blocks and everything outside them. */
function splitEnhancementBlocks(css: string) {
  const blocks: string[] = [];
  let rest = '';
  let cursor = 0;
  let start = css.indexOf(SUPPORTS_OPEN, cursor);
  while (start !== -1) {
    const open = css.indexOf('{', start);
    const end = findBlockEnd(css, open);
    rest += css.slice(cursor, start);
    blocks.push(css.slice(open + 1, end - 1));
    cursor = end;
    start = css.indexOf(SUPPORTS_OPEN, cursor);
  }
  rest += css.slice(cursor);
  return { blocks, rest };
}

function leafRules(css: string): Rule[] {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((match) => ({
    selector: match[1].trim().replace(/\s+/g, ' '),
    body: match[2],
  }));
}

function blurOf(body: string, property: string): number | null {
  const declaration = new RegExp(`(?:^|[;\\s])${property}:([^;]+)`, 'g');
  let found: number | null = null;
  for (const match of body.matchAll(declaration)) {
    const blur = match[1].match(/blur\(\s*([\d.]+)px\s*\)/);
    if (blur) found = Number(blur[1]);
  }
  return found;
}

function plainBlurRules(css: string, selector: string): Rule[] {
  return leafRules(css).filter(
    (rule) =>
      rule.selector === selector &&
      !rule.body.includes(URL_REF) &&
      blurOf(rule.body, 'backdrop-filter') !== null
  );
}

const glassSheets = Object.entries(stylesheets)
  .map(([path, raw]) => ({ path, css: stripComments(raw) }))
  .filter(({ css }) => css.includes(URL_REF));

describe('Seoul Glass legibility rule', () => {
  it('finds the glass surfaces under test', () => {
    expect(glassSheets.length).toBeGreaterThan(0);
  });

  for (const { path, css } of glassSheets) {
    describe(path, () => {
      const { blocks, rest } = splitEnhancementBlocks(css);

      it('references the refraction filter only inside its @supports block', () => {
        expect(rest).not.toContain(URL_REF);
      });

      const enhanced = blocks.flatMap(leafRules);

      for (const rule of enhanced) {
        describe(rule.selector, () => {
          it('keeps the blur inside the refraction declaration at 12px or more', () => {
            expect(blurOf(rule.body, 'backdrop-filter')).toBeGreaterThanOrEqual(
              MIN_BLUR_PX
            );
          });

          it('has a plain unprefixed backdrop blur of 12px or more outside the url() rule', () => {
            const plain = plainBlurRules(rest, rule.selector);
            expect(plain.length).toBeGreaterThan(0);
            for (const plainRule of plain) {
              expect(
                blurOf(plainRule.body, 'backdrop-filter')
              ).toBeGreaterThanOrEqual(MIN_BLUR_PX);
            }
          });

          it('has a matching -webkit-backdrop-filter blur of 12px or more', () => {
            const plain = plainBlurRules(rest, rule.selector);
            expect(
              plain.some(
                (plainRule) =>
                  (blurOf(plainRule.body, '-webkit-backdrop-filter') ?? 0) >=
                  MIN_BLUR_PX
              )
            ).toBe(true);
          });
        });
      }
    });
  }
});
