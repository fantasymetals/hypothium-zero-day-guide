import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// Guards the mobile navigation drawer against the 390x844 overlap defect where
// underlying Run-page text composited through the open drawer. The open drawer
// panel and its full sidebar surface must be explicitly opaque. These checks
// read the compiled CSS so they are deterministic and need no browser.

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const shell = readFileSync(join(root, 'src/styles/shell.css'), 'utf8');
const tokens = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8');

/** Body of the first top-level rule whose selector matches `re`. */
function ruleBody(css: string, re: RegExp): string {
  return css.match(re)?.[1] ?? '';
}

const drawer = ruleBody(shell, /\.drawer\s*\{([^}]*)\}/);
const drawerSidebar = ruleBody(shell, /\.drawer\s+\.sidebar\s*\{([^}]*)\}/);
const sidebar = ruleBody(shell, /\.sidebar\s*\{([^}]*)\}/);
const opaqueBg = /background:\s*var\(--background-base\)/;

describe('mobile drawer opacity regression (390x844)', () => {
  it('paints the drawer panel with the explicitly opaque background token', () => {
    expect(drawer).toMatch(opaqueBg);
  });

  it('isolates the drawer stacking and compositing context', () => {
    expect(drawer).toMatch(/isolation:\s*isolate/);
  });

  it('fills the full sidebar surface opaquely inside the drawer', () => {
    expect(drawerSidebar).toMatch(/width:\s*100%/);
    expect(opaqueBg.test(drawerSidebar) || opaqueBg.test(sidebar)).toBe(true);
  });

  it('never makes the drawer panel translucent', () => {
    expect(drawer).not.toMatch(/rgba\(|hsla\(|transparent/);
    expect(drawer).not.toMatch(/opacity:\s*0?\.\d+/);
  });

  it('does not hide or blur the drawer navigation text', () => {
    expect(drawer).not.toMatch(/filter:\s*blur/);
    expect(drawerSidebar).not.toMatch(/filter:\s*blur|opacity:\s*0?\.\d+/);
  });

  it('fills the dynamic viewport and scrolls its overflow internally', () => {
    expect(drawer).toMatch(/[;{\s]height:\s*100dvh/);
    expect(drawer).toMatch(/max-height:\s*100dvh/);
    expect(drawer).toMatch(/overflow-y:\s*auto/);
  });

  it('keeps the source background token a full-opacity six-digit hex', () => {
    expect(tokens).toMatch(/--background-base:\s*#[0-9a-fA-F]{6}\s*;/);
  });
});
