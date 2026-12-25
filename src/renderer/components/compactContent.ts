import render from 'dom-serializer';
import { DomUtils, parseDocument } from 'htmlparser2';
import sanitizeHtml from 'sanitize-html';
import { DEFAULT_SETTINGS } from '../../shared/settings.ts';

const graphemes = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

function truncateContent(html: string, limit: number): string {
  if (html.length <= limit) return html;

  // 整形後に残るのはテキストとカスタム絵文字のみ。文字参照を復号して数える。
  const nodes = parseDocument(html).children;
  let remaining = limit;
  for (const [index, node] of nodes.entries()) {
    if (remaining === 0) {
      return render(nodes.slice(0, index), { encodeEntities: 'utf8', selfClosingTags: true }) + '…';
    }
    if (!DomUtils.isText(node)) {
      remaining--;
      continue;
    }
    for (const segment of graphemes.segment(node.data)) {
      if (remaining === 0) {
        node.data = node.data.slice(0, segment.index);
        return (
          render(nodes.slice(0, index + 1), { encodeEntities: 'utf8', selfClosingTags: true }) + '…'
        );
      }
      remaining--;
    }
  }
  return html;
}

export function formatCompactContent(
  html: string,
  limit = DEFAULT_SETTINGS.compactTextLimit,
): string {
  const sanitized = sanitizeHtml(html, {
    allowedTags: ['p', 'br', 'img'],
    allowedAttributes: { img: ['src', 'alt', 'title', 'class'] },
    exclusiveFilter: (frame) =>
      frame.tag === 'img' && !frame.attribs.class?.split(/\s+/).includes('custom-emoji'),
  });

  // サニタイズで属性や表記を統一してから、段落間と改行だけを記号にする。
  const flat = sanitized
    .replace(/<\/p>\s*<p>/g, '\n')
    .replace(/<\/?p>/g, '')
    .replace(/<br \/>|\r\n?|\n/g, '\n');
  return truncateContent(flat, limit).replace(/\n/g, ' ↵ ');
}
