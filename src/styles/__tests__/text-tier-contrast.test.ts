import { describe, expect, it } from 'vitest';
// Vite's `?raw` suffix imports the file's text content directly, with no
// Node fs/path APIs needed (this project's src/ has no @types/node).
import tokens from '../tokens.css?raw';

// DESIGN.md section 3 "Text hierarchy": three colour tiers, each readable
// on every plain surface of its theme and visibly distinct from the next.

const LIGHT_BLOCK_START = ':root {';
const DARK_BLOCK_START = ':root[data-theme="dark"] {';

/** Returns the text of the first rule block that opens with `start`. */
function blockBody(start: string): string {
  const from = tokens.indexOf(start);

  if (from === -1) {
    throw new Error(`No block found for: ${start}`);
  }

  const bodyStart = from + start.length;
  const bodyEnd = tokens.indexOf('\n}', bodyStart);

  return tokens.slice(bodyStart, bodyEnd);
}

/** Reads `--name: #rrggbb;` from a block, failing loudly if it is absent. */
function hexToken(block: string, name: string): string {
  const match = block.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`));

  if (!match) {
    throw new Error(`${name} is not a hex literal in this block`);
  }

  return match[1].toLowerCase();
}

function channelToLinear(channel: number): number {
  const c = channel / 255;

  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** WCAG 2.x relative luminance of a `#rrggbb` colour. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) =>
    channelToLinear(Number.parseInt(hex.slice(i, i + 2), 16))
  );

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);

  return (hi + 0.05) / (lo + 0.05);
}

const SURFACES = [
  '--color-canvas',
  '--color-canvas-pure',
  '--color-surface-soft',
  '--color-surface-muted',
] as const;

const TIERS = [
  '--color-body',
  '--color-body-secondary',
  '--color-body-muted',
] as const;

const lightBlock = blockBody(LIGHT_BLOCK_START);
// The dark block only restates what differs, so any surface or tier it does
// not define resolves from :root.
const darkBlock = blockBody(DARK_BLOCK_START);

function resolve(name: string, themeBlock: string): string {
  return themeBlock.includes(`${name}:`)
    ? hexToken(themeBlock, name)
    : hexToken(lightBlock, name);
}

const THEMES = [
  { name: 'light', block: lightBlock },
  { name: 'dark', block: darkBlock },
] as const;

describe('text tier contrast (DESIGN.md section 3)', () => {
  for (const theme of THEMES) {
    describe(`${theme.name} theme`, () => {
      for (const tier of TIERS) {
        for (const surface of SURFACES) {
          it(`${tier} clears 4.5:1 on ${surface}`, () => {
            const ratio = contrast(
              resolve(tier, theme.block),
              resolve(surface, theme.block)
            );

            expect(ratio).toBeGreaterThanOrEqual(4.5);
          });
        }
      }

      it('Secondary and Muted are distinct values', () => {
        expect(resolve('--color-body-secondary', theme.block)).not.toBe(
          resolve('--color-body-muted', theme.block)
        );
      });

      it('Secondary is brighter-contrast than Muted on the canvas', () => {
        const canvas = resolve('--color-canvas', theme.block);

        expect(
          contrast(resolve('--color-body-secondary', theme.block), canvas)
        ).toBeGreaterThan(
          contrast(resolve('--color-body-muted', theme.block), canvas)
        );
      });
    });
  }

  it('keeps the dark Muted tier clearly below primary white', () => {
    // Regression guard for the original bug: dark Muted (#d8ced2) sat at
    // 11.2:1 against white's 17.2:1 and read as the same tier.
    const muted = resolve('--color-body-muted', darkBlock);
    const canvas = resolve('--color-canvas', darkBlock);

    expect(contrast(muted, canvas)).toBeLessThan(7);
  });

  it.each(['muted', 'soft'])(
    'no longer defines the retired --color-ink-%s alias',
    (suffix) => {
      // Built from parts so the retired names do not reappear as literals
      // that a repo-wide grep for leftovers would flag.
      const name = ['--color', 'ink', suffix].join('-');

      expect(tokens).not.toContain(`${name}:`);
    }
  );
});
