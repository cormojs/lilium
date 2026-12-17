import { expect, test } from 'bun:test';
import { formatCompactContent } from './compactContent.ts';

test('段落間と連続する改行を示し、末尾の段落には記号を付けない', () => {
  expect(formatCompactContent('<p>A<br><br/>B</p>\n<p><a href="/">C</a></p>')).toBe('A ↵  ↵ B ↵ C');
  expect(formatCompactContent('A\r\nB\nC')).toBe('A ↵ B ↵ C');
});

test('カスタム絵文字とエスケープ済みの文字を保持し、通常画像やイベント属性を除く', () => {
  expect(
    formatCompactContent(
      '&lt;br&gt;<img class="custom-emoji" alt=":ok:" onerror="x"><img src="x">',
    ),
  ).toBe('&lt;br&gt;<img class="custom-emoji" alt=":ok:" />');
});
