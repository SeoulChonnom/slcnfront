import { describe, expect, it } from 'vitest';

// DESIGN.md 8.7: typed text is 16px on every device, and a textarea grows with
// its content from a min-height instead of sitting in a fixed-height window.
// Source-level checks only: what a browser then paints is measured separately.

const stylesheets = import.meta.glob('/src/**/*.css', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const sources = import.meta.glob(['/src/**/*.tsx', '!/src/**/__tests__/**'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// Selectors whose text is not typed into a field, or that are out of scope of
// the form-fields task. Keep each entry with its reason.
const ALLOWED_PATH_PREFIXES = [
  // The house finder's budget and map forms have their own design.
  '/src/domains/house/',
];
const ALLOWED_SELECTOR_FRAGMENTS = [
  // The login page is restyled by its own task.
  '.slcn-login-page',
];

const FIELD_SELECTOR =
  /(^|[\s,>+~(])(input|textarea|select)\b|__input\b|__textarea\b|-input\b|photo-manager__caption|color-code|choice-editor__code|choice-editor__label|-edit-input|rename-input/;
const TEXTAREA_SELECTOR = /(^|[\s,>+~(])textarea\b|__textarea\b/;

interface Rule {
  file: string;
  selector: string;
  declarations: Record<string, string>;
}

function stripComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

/** Flat collection of `selector { declarations }` leaf blocks, at any nesting. */
function collectRules(): Rule[] {
  const rules: Rule[] = [];

  for (const [file, raw] of Object.entries(stylesheets)) {
    const css = stripComments(raw);
    const leaf = /([^{}]+)\{([^{}]*)\}/g;

    for (const match of css.matchAll(leaf)) {
      const selector = match[1].trim().replace(/\s+/g, ' ');
      const declarations: Record<string, string> = {};

      for (const declaration of match[2].split(';')) {
        const colon = declaration.indexOf(':');

        if (colon > 0) {
          declarations[declaration.slice(0, colon).trim()] = declaration
            .slice(colon + 1)
            .trim()
            .replace(/\s+/g, ' ');
        }
      }

      rules.push({ file, selector, declarations });
    }
  }

  return rules;
}

function isAllowed(rule: Rule): boolean {
  return (
    ALLOWED_PATH_PREFIXES.some((prefix) => rule.file.startsWith(prefix)) ||
    ALLOWED_SELECTOR_FRAGMENTS.some((fragment) =>
      rule.selector.includes(fragment)
    )
  );
}

function targetsFieldText(selector: string): boolean {
  // Checkbox, radio and file inputs show no typed text and keep their own size.
  const typed = selector
    .split(',')
    .map((part) => part.trim())
    .filter(
      (part) => !/\[type="(checkbox|radio|file|color|range)"\]/.test(part)
    );

  return typed.some(
    (part) =>
      FIELD_SELECTOR.test(part) &&
      !part.includes('::') &&
      !/hidden|sr-only|-file-input/.test(part)
  );
}

const rules = collectRules().filter((rule) => !isAllowed(rule));

describe('input text size', () => {
  it('finds field rules to check', () => {
    expect(
      rules.filter((rule) => targetsFieldText(rule.selector)).length
    ).toBeGreaterThan(10);
  });

  it('sets every input, textarea and select font-size to var(--text-body)', () => {
    const offenders = rules
      .filter((rule) => targetsFieldText(rule.selector))
      .filter((rule) => 'font-size' in rule.declarations)
      .filter((rule) => rule.declarations['font-size'] !== 'var(--text-body)')
      .map(
        (rule) =>
          `${rule.file} ${rule.selector} { font-size: ${rule.declarations['font-size']} }`
      );

    expect(offenders).toEqual([]);
  });

  it('gives every input, textarea and select 16px by default in globals.css', () => {
    const base = collectRules().find(
      (rule) =>
        rule.file === '/src/styles/globals.css' &&
        rule.selector === 'input, textarea, select' &&
        'font-size' in rule.declarations
    );

    expect(base?.declarations['font-size']).toBe('var(--text-body)');
  });
});

describe('textareas grow with their content', () => {
  const textareaRules = rules.filter((rule) =>
    TEXTAREA_SELECTOR.test(rule.selector)
  );

  it('finds the textarea rules', () => {
    expect(
      textareaRules.some((rule) => rule.selector === '.slcn-field__textarea')
    ).toBe(true);
  });

  it('puts field-sizing: content and a min-height on the base textarea', () => {
    const base = textareaRules.find(
      (rule) => rule.selector === '.slcn-field__textarea'
    );

    expect(base?.declarations['field-sizing']).toBe('content');
    expect(base?.declarations['min-height']).toBeTruthy();
  });

  it('never gives a textarea a fixed height', () => {
    const offenders = textareaRules
      .filter((rule) => 'height' in rule.declarations)
      .map((rule) => `${rule.file} ${rule.selector}`);

    expect(offenders).toEqual([]);
  });

  it('only sets min-height on a textarea together with field-sizing: content', () => {
    // A modifier of the base class (e.g. [data-lines="list"]) inherits it.
    const offenders = textareaRules
      .filter((rule) => 'min-height' in rule.declarations)
      .filter((rule) => !rule.selector.startsWith('.slcn-field__textarea'))
      .filter((rule) => rule.declarations['field-sizing'] !== 'content')
      .map((rule) => `${rule.file} ${rule.selector}`);

    expect(offenders).toEqual([]);
  });

  it('keeps every textarea at least four lines tall (1.5rem lines, 2rem padding)', () => {
    const minimums = textareaRules
      .filter((rule) => rule.selector.startsWith('.slcn-field__textarea'))
      .map((rule) => rule.declarations['min-height'])
      .filter((value): value is string => Boolean(value));

    for (const value of minimums) {
      expect(value).toMatch(/rem$/);
      expect(Number.parseFloat(value)).toBeGreaterThanOrEqual(8);
    }
  });

  it('does not size a textarea with the rows attribute', () => {
    const offenders = Object.entries(sources)
      .filter(([, source]) =>
        /<(textarea|TextareaField)\b[^>]*\brows=/s.test(source)
      )
      .map(([file]) => file);

    expect(offenders).toEqual([]);
  });
});
