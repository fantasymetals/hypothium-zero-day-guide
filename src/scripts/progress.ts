/**
 * Client-side step progress and command copy.
 *
 * Progress persists in localStorage under one key, so a solo operator keeps
 * their place across reloads without an account or network. This is purely
 * additive: every step, command and stop rule is fully present in the static
 * HTML, so disabling JavaScript loses only the checkmarks and the copy button.
 */
const STORAGE_KEY = 'hypothium-zero-day-progress-v1';

function loadDone(): Set<number> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed.filter((n): n is number => typeof n === 'number') : []);
  } catch {
    return new Set();
  }
}

function saveDone(done: Set<number>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
  } catch {
    /* storage may be unavailable (private mode); progress is best-effort. */
  }
}

function initProgress(): void {
  const boxes = [...document.querySelectorAll<HTMLInputElement>('input[type="checkbox"][data-step]')];
  if (boxes.length === 0) return;
  const done = loadDone();
  const fill = document.querySelector<HTMLElement>('[data-progress-fill]');
  const count = document.querySelector<HTMLElement>('[data-progress-count]');
  const total = boxes.length;

  const render = (): void => {
    boxes.forEach((box) => {
      const id = Number(box.dataset.step);
      box.checked = done.has(id);
      box.closest('.step')?.setAttribute('data-done', String(box.checked));
    });
    const n = done.size;
    if (fill) fill.style.width = `${(n / total) * 100}%`;
    if (count) count.textContent = `${n} / ${total} steps done`;
  };

  boxes.forEach((box) => {
    box.addEventListener('change', () => {
      const id = Number(box.dataset.step);
      if (box.checked) done.add(id);
      else done.delete(id);
      saveDone(done);
      render();
    });
  });

  document.querySelector('[data-progress-reset]')?.addEventListener('click', () => {
    done.clear();
    saveDone(done);
    render();
  });

  render();
}

function initCopy(): void {
  document.querySelectorAll<HTMLButtonElement>('button[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget ?? '');
      const text = target?.textContent ?? '';
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        return;
      }
      const original = btn.textContent;
      btn.dataset.copied = 'true';
      btn.textContent = 'Copied';
      window.setTimeout(() => {
        btn.dataset.copied = 'false';
        btn.textContent = original;
      }, 1500);
    });
  });
}

function initDrawer(): void {
  const drawer = document.querySelector<HTMLDialogElement>('#nav-drawer');
  document.querySelector('[data-drawer-open]')?.addEventListener('click', () => drawer?.showModal());
  drawer?.querySelector('[data-drawer-close]')?.addEventListener('click', () => drawer.close());
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) drawer.close();
  });
}

function init(): void {
  initProgress();
  initCopy();
  initDrawer();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
