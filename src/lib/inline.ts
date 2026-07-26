/**
 * Minimal, safe inline formatter.
 *
 * The content modules use Markdown-style `backticks` for inline code, the one
 * convention carried over from the source guides. This escapes all HTML first,
 * then promotes only `code` spans and **bold**, so nothing user-authored can
 * inject markup, and cells passed to DataTable's set:html stay safe.
 */
function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function inline(text: string): string {
  const escaped = escapeHtml(text);
  return escaped
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
