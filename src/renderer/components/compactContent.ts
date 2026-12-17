import sanitizeHtml from 'sanitize-html';

export function formatCompactContent(html: string): string {
  const sanitized = sanitizeHtml(html, {
    allowedTags: ['p', 'br', 'img'],
    allowedAttributes: { img: ['src', 'alt', 'title', 'class'] },
    exclusiveFilter: (frame) =>
      frame.tag === 'img' && !frame.attribs.class?.split(/\s+/).includes('custom-emoji'),
  });

  // サニタイズで属性や表記を統一してから、段落間と改行だけを記号にする。
  return sanitized
    .replace(/<\/p>\s*<p>/g, ' ↵ ')
    .replace(/<\/?p>/g, '')
    .replace(/<br \/>|\r\n?|\n/g, ' ↵ ');
}
