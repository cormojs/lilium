import { expect, mock, test } from 'bun:test';
import { preventCtrlW } from './windowShortcuts.ts';

const ctrlW = { type: 'keyDown', key: 'w', control: true, alt: false, shift: false, meta: false };

test.each(['w', 'W'])('Ctrl+%s でウィンドウが閉じるのを防ぐ', (key) => {
  const preventDefault = mock(() => {});
  preventCtrlW({ preventDefault }, { ...ctrlW, key });
  expect(preventDefault).toHaveBeenCalledTimes(1);
});

test('通常入力、他のショートカット、キーを離す操作は妨げない', () => {
  const preventDefault = mock(() => {});
  for (const override of [
    { control: false },
    { control: false, meta: true },
    { shift: true },
    { alt: true },
    { meta: true },
    { key: 'r' },
    { type: 'keyUp' },
  ]) {
    preventCtrlW({ preventDefault }, { ...ctrlW, ...override });
  }
  expect(preventDefault).not.toHaveBeenCalled();
});
