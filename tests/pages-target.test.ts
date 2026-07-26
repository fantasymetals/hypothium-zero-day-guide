import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

const owner = 'fantasymetals';
const repo = 'hypothium-zero-day-guide';
const origin = `https://${owner}.github.io`;
const base = `/${repo}`;

describe('GitHub Pages target', () => {
  it('uses the approved organization and repository path', () => {
    const config = read('astro.config.mjs');
    const layout = read('src/layouts/Base.astro');
    const verifier = read('scripts/verify-dist.mjs');

    expect(config).toContain(`'${origin}'`);
    expect(config).toContain(`'${base}'`);
    expect(layout).toContain(`'${origin}'`);
    expect(verifier).toContain(`const BASE = '${base}'`);
  });

  it('documents the exact public URL', () => {
    const readme = read('README.md');
    expect(readme).toContain(`${origin}${base}/`);
    expect(readme).not.toContain('srinitude.github.io/hypothium');
  });
});

describe('Pages deployment gate', () => {
  it('runs local CI before building the Pages artifact', () => {
    const workflow = read('.github/workflows/deploy-pages.yml');
    expect(workflow).toMatch(/^  quality:\n/m);
    expect(workflow).toContain('run: mise run ci');
    expect(workflow).toMatch(/^  build:\n    needs: quality\n/m);
    expect(workflow).toMatch(/^  deploy:\n    needs: build\n/m);
  });
});
