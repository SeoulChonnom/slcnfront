import { expect } from 'vitest';

type ActionBarExpectation = {
  /** Visible label of the Ghost cancel / back / exit button, when the screen has one. */
  exit?: string;
  /** Visible label of the Danger-quiet delete button, when the screen has one. */
  remove?: string;
  /** Visible label of the one Primary button. */
  primary: string;
};

function findButton(bar: Element, label: string) {
  const button = Array.from(bar.querySelectorAll('button')).find(
    (candidate) => candidate.textContent?.trim() === label
  );

  if (!button) {
    throw new Error(`No "${label}" button inside the action bar`);
  }

  return button;
}

/**
 * Asserts the shared authoring action-bar contract (DESIGN.md 8.15): one bar,
 * a Ghost exit and a Danger-quiet delete in the leading cluster, exactly one
 * Primary, and no filled Danger button.
 */
export function expectAuthoringActionBar(
  root: ParentNode,
  { exit, remove, primary }: ActionBarExpectation
) {
  const bars = root.querySelectorAll('.slcn-form-action-bar');

  expect(bars).toHaveLength(1);

  const [bar] = Array.from(bars);
  const primaries = bar.querySelectorAll('button[data-variant="primary"]');

  expect(primaries).toHaveLength(1);
  expect(primaries[0]?.textContent?.trim()).toBe(primary);
  expect(bar.querySelectorAll('button[data-variant="danger"]')).toHaveLength(0);

  if (exit) {
    const exitButton = findButton(bar, exit);

    expect(exitButton.getAttribute('data-variant')).toBe('ghost');
    expect(exitButton.closest('.slcn-form-action-bar__start')).not.toBeNull();
  }

  if (remove) {
    const removeButton = findButton(bar, remove);

    expect(removeButton.getAttribute('data-variant')).toBe('danger-quiet');
    expect(removeButton.closest('.slcn-form-action-bar__start')).not.toBeNull();
  }

  return bar;
}
