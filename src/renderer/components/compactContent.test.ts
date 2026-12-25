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

test('既定では1500文字まで表示し、超えた場合だけ省略記号を付ける', () => {
  const body = 'あ'.repeat(1500);
  expect(formatCompactContent(body)).toBe(body);
  expect(formatCompactContent(`<p>${body}い</p>`)).toBe(`${body}…`);
});

test('指定文字数で改行と文字参照を各1文字として数え、絵文字を分割しない', () => {
  expect(formatCompactContent('<p>&amp;<br>👩‍💻続き</p>', 3)).toBe('&amp; ↵ 👩‍💻…');
  expect(formatCompactContent('&lt;👩‍💻', 2)).toBe('&lt;👩‍💻');
});

test('カスタム絵文字は1文字として数え、タグを途中で切らない', () => {
  const emoji = '<img class="custom-emoji" alt=":ok:" />';
  expect(formatCompactContent(`A${emoji}B`, 1)).toBe('A…');
  expect(formatCompactContent(`A${emoji}B`, 2)).toBe(`A${emoji}…`);
  expect(formatCompactContent(`A${emoji}B`, 3)).toBe(`A${emoji}B`);
});
