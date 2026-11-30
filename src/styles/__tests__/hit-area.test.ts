import { describe, expect, it } from 'vitest';
import rawHitArea from '../hit-area.css?raw';

// DESIGN.md 13, The Hit Area Rule: controls drawn below 44px extend their hit
// area with a pseudo-element on touch devices. This guards two ways the rule
// quietly rots: a selector that no longer matches any markup (the control was
// renamed and silently lost its hit area), and a pseudo-element that is not
// 44px or is not scoped to touch.

const sources = import.meta.glob(['/src/**/*.tsx', '!/src/**/__tests__/**'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const hitArea = rawHitArea.replace(/\/\*[\s\S]*?\*\//g, '');

const markup = Object.values(sources).join('\n');

function touchBlock(): string {
  const start = hitArea.indexOf('@media (max-width: 640px), (pointer: coarse)');
  expect(start).toBeGreaterThan(-1);
  return hitArea.slice(start);
}

function pseudoSelectors(block: string): string[] {
  const rule = block.match(/([^{}]*?)\{\s*content: ""/);
  expect(rule).not.toBeNull();
  return (rule?.[1] ?? '')
    .split(',')
    .map((selector) => selector.trim())
    .filter(Boolean);
}

describe('hit-area.css', () => {
  it('scopes the pseudo-element hit areas to touch', () => {
    const outsideTouchQuery = hitArea.slice(
      0,
      hitArea.indexOf('@media (max-width: 640px), (pointer: coarse)')
    );

    expect(outsideTouchQuery).not.toContain('::after');
  });

  it('draws every hit area at least 44px square, centred on the control', () => {
    const block = touchBlock();

    expect(block).toContain('width: max(100%, 44px);');
    expect(block).toContain('height: max(100%, 44px);');
    expect(block).toContain('translate(-50%, -50%)');
  });

  it('only targets classes that exist in the markup', () => {
    const classes = pseudoSelectors(touchBlock()).flatMap((selector) =>
      [...selector.matchAll(/\.(slcn-[\w-]+)/g)].map((match) => match[1])
    );

    expect(classes.length).toBeGreaterThan(5);
    for (const name of new Set(classes)) {
      expect(markup, `no markup uses .${name}`).toContain(name);
    }
  });

  it('gives each pseudo-element host a positioning context', () => {
    const block = touchBlock();
    const hosts = pseudoSelectors(block).map((selector) =>
      selector.replace(/::after$/, '')
    );
    const positioned = block.slice(0, block.indexOf('::after'));

    for (const host of hosts) {
      expect(positioned, `${host} is not position: relative`).toContain(host);
    }
  });
});
