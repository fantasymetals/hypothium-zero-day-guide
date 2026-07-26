import { describe, it, expect, beforeAll } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parseHTML } from 'linkedom';
import Nav from '../src/components/Nav.astro';
import StatusBadge from '../src/components/StatusBadge.astro';
import CommandBlock from '../src/components/CommandBlock.astro';
import DataTable from '../src/components/DataTable.astro';
import StepCard from '../src/components/StepCard.astro';
import { STEPS } from '../src/data/steps';

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const dom = (html: string) => parseHTML(`<body>${html}</body>`).document;

describe('Nav', () => {
  it('is a labelled landmark with a real link list', async () => {
    const doc = dom(await container.renderToString(Nav, { props: { current: '/run/' } }));
    const nav = doc.querySelector('nav');
    expect(nav).not.toBeNull();
    expect(nav?.getAttribute('aria-label')).toBeTruthy();
    expect(doc.querySelectorAll('nav a').length).toBeGreaterThanOrEqual(5);
  });

  it('marks exactly one item as the current page', async () => {
    const doc = dom(await container.renderToString(Nav, { props: { current: '/run/' } }));
    const current = doc.querySelectorAll('[aria-current="page"]');
    expect(current).toHaveLength(1);
    expect(current[0]?.getAttribute('href')).toContain('/run/');
  });

  it('exposes every destination as a plain href, not a JS handler', async () => {
    const doc = dom(await container.renderToString(Nav, { props: { current: '/' } }));
    for (const anchor of [...doc.querySelectorAll('nav a')]) {
      expect(anchor.getAttribute('href')).toMatch(/^\/|^https?:/);
    }
  });
});

describe('StatusBadge', () => {
  it('carries its meaning as text, never as colour alone', async () => {
    const doc = dom(
      await container.renderToString(StatusBadge, {
        props: { tone: 'danger', label: 'Blocked' },
      }),
    );
    const badge = doc.querySelector('.hx-badge');
    expect(badge?.textContent?.trim()).toContain('Blocked');
  });

  it('keeps a decorative status dot out of the accessibility tree', async () => {
    const doc = dom(
      await container.renderToString(StatusBadge, {
        props: { tone: 'success', label: 'Passing', dot: true },
      }),
    );
    const dotEl = doc.querySelector('.hx-dot');
    expect(dotEl).not.toBeNull();
    expect(dotEl?.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('CommandBlock', () => {
  it('renders the command as selectable text so nothing hides behind JS', async () => {
    const command = 'hermes -p hypothium gateway status';
    const doc = dom(
      await container.renderToString(CommandBlock, { props: { command, id: 'c1' } }),
    );
    const code = doc.querySelector('code');
    expect(code?.textContent).toContain(command);
  });

  it('gives the copy control a descriptive accessible name', async () => {
    const doc = dom(
      await container.renderToString(CommandBlock, {
        props: { command: 'hermes --version', id: 'c2' },
      }),
    );
    const button = doc.querySelector('button');
    expect(button).not.toBeNull();
    expect(button?.getAttribute('aria-label')?.toLowerCase()).toContain('copy');
    expect(button?.getAttribute('type')).toBe('button');
  });

  it('binds the control to the command it copies', async () => {
    const doc = dom(
      await container.renderToString(CommandBlock, {
        props: { command: 'hermes --version', id: 'c3' },
      }),
    );
    const target = doc.querySelector('button')?.getAttribute('data-copy-target');
    expect(target).toBe('c3');
    expect(doc.querySelector('#c3')).not.toBeNull();
  });
});

describe('DataTable', () => {
  it('associates every column header with its scope', async () => {
    const doc = dom(
      await container.renderToString(DataTable, {
        props: {
          caption: 'Stop conditions',
          columns: ['If', 'Then'],
          rows: [['An update is available', 'Stop.']],
        },
      }),
    );
    const headers = [...doc.querySelectorAll('th')];
    expect(headers).toHaveLength(2);
    for (const th of headers) {
      expect(th.getAttribute('scope')).toBe('col');
    }
  });

  it('names the table for screen readers and lets it scroll on a phone', async () => {
    const doc = dom(
      await container.renderToString(DataTable, {
        props: { caption: 'Stop conditions', columns: ['If'], rows: [['x']] },
      }),
    );
    expect(doc.querySelector('caption')?.textContent).toContain('Stop conditions');
    const scroller = doc.querySelector('.hx-table-scroll');
    expect(scroller?.getAttribute('tabindex')).toBe('0');
    expect(scroller?.getAttribute('role')).toBe('region');
  });
});

describe('StepCard', () => {
  const step = STEPS[1]!;

  it('exposes the step as a titled section with a heading', async () => {
    const doc = dom(await container.renderToString(StepCard, { props: { step } }));
    const section = doc.querySelector('section');
    expect(section).not.toBeNull();
    const heading = doc.querySelector('h2, h3');
    expect(heading?.textContent).toContain(step.title);
  });

  it('shows expected result and stop condition without requiring interaction', async () => {
    const html = await container.renderToString(StepCard, { props: { step } });
    const doc = dom(html);
    const openDetails = [...doc.querySelectorAll('details')].every((d) => d.hasAttribute('open'));
    expect(openDetails).toBe(true);
    const text = doc.documentElement.textContent ?? '';
    expect(text).toContain(step.expect[0]);
    expect(text).toContain(step.stopIf[0]);
  });

  it('offers a progress control that is a real labelled checkbox', async () => {
    const doc = dom(await container.renderToString(StepCard, { props: { step } }));
    const input = doc.querySelector('input[type="checkbox"]');
    expect(input).not.toBeNull();
    const id = input?.getAttribute('id');
    expect(id).toBeTruthy();
    expect(doc.querySelector(`label[for="${id}"]`)).not.toBeNull();
  });
});
