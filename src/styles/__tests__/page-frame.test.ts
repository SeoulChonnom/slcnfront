import { describe, expect, it } from 'vitest';
import pcStyles from '../components-pc.css?raw';
import tokens from '../tokens.css?raw';

// DESIGN.md section 5, The Page Frame Rule: a desktop page takes one of three
// frame widths (760 / 1080 / 1240px) and a 32px top offset from the tokens,
// applied by a single rule set keyed on <main data-frame>. The rule set may
// not name a width of its own.

const stylesheets = import.meta.glob('/src/**/*.css', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const FRAME_TOKENS = {
  '--frame-text': '47.5rem', // 760px
  '--frame-standard': '67.5rem', // 1080px
  '--frame-shell': '77.5rem', // 1240px
  '--page-top': '2rem', // 32px
};

const FRAME_SELECTOR = '.slcn-shell-desktop__main';

interface Rule {
  selector: string;
  declarations: Array<[property: string, value: string]>;
}

function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function parseRules(css: string): Rule[] {
  const rules: Rule[] = [];

  for (const match of stripComments(css).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const declarations = match[2]
      .split(';')
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part): [string, string] => {
        const colon = part.indexOf(':');

        return [part.slice(0, colon).trim(), part.slice(colon + 1).trim()];
      });

    rules.push({ selector: match[1].trim(), declarations });
  }

  return rules;
}

function tokenValue(name: string): string | undefined {
  const pattern = new RegExp(`${name}:\\s*([^;]+);`);

  return pattern.exec(stripComments(tokens))?.[1].trim();
}

describe('page frame tokens', () => {
  it.each(Object.entries(FRAME_TOKENS))('%s is %s', (name, value) => {
    expect(tokenValue(name)).toBe(value);
  });

  it('defines the three gutters from the layout block', () => {
    expect(tokenValue('--page-gutter-mobile')).toBe('1.25rem');
    expect(tokenValue('--page-gutter-tablet')).toBe('2rem');
    expect(tokenValue('--page-gutter-desktop')).toBe('3rem');
  });
});

describe('page frame rule set', () => {
  const frameRules = parseRules(pcStyles).filter((rule) =>
    rule.selector.includes(FRAME_SELECTOR)
  );
  const declarations = frameRules.flatMap((rule) => rule.declarations);

  it('declares one rule per frame plus the shared frame rule', () => {
    const framed = frameRules.filter((rule) =>
      rule.selector.includes('[data-frame')
    );

    expect(framed.map((rule) => rule.selector).sort()).toEqual([
      '.slcn-shell-desktop__main[data-frame="shell"]',
      '.slcn-shell-desktop__main[data-frame="standard"]',
      '.slcn-shell-desktop__main[data-frame="text"]',
      '.slcn-shell-desktop__main[data-frame]',
    ]);
  });

  it('takes every width from a frame token', () => {
    const widths = declarations.filter(([property]) =>
      /^(--frame-width|width|max-width|min-width)$/.test(property)
    );

    expect(widths.length).toBeGreaterThanOrEqual(4);

    for (const [property, value] of widths) {
      const literals = value
        .replace(/var\(--[a-z-]+\)/g, '')
        .match(/\d+(\.\d+)?(px|rem|em|vw|ch)/g);

      expect(literals, `${property}: ${value}`).toBeNull();
    }

    const frameWidths = declarations
      .filter(([property]) => property === '--frame-width')
      .map(([, value]) => value)
      .sort();

    expect(frameWidths).toEqual([
      'var(--frame-shell)',
      'var(--frame-standard)',
      'var(--frame-text)',
    ]);
  });

  it('takes the top offset from --page-top', () => {
    const paddings = declarations.filter(([property]) =>
      property.startsWith('padding')
    );

    expect(
      paddings.some(([, value]) => value.includes('var(--page-top)'))
    ).toBe(true);

    for (const [property, value] of paddings) {
      expect(value, property).toMatch(/var\(--page-top\)/);
    }
  });

  it('is the only place a stylesheet sets --frame-width', () => {
    for (const [file, css] of Object.entries(stylesheets)) {
      if (file.endsWith('/components-pc.css')) {
        continue;
      }

      expect(stripComments(css), file).not.toContain('--frame-width');
    }
  });
});
