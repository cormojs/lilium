import { expect, mock, test } from 'bun:test';
import { preventWindowCloseShortcut } from './windowShortcuts.ts';

const ctrlW = { type: 'keyDown', key: 'w', control: true, alt: false, shift: false, meta: false };

test.each(['w', 'W'])('Ctrl+%s でウィンドウが閉じるのを防ぐ', (key) => {
  const preventDefault = mock(() => {});
  preventWindowCloseShortcut({ preventDefault }, { ...ctrlW, key });
  expect(preventDefault).toHaveBeenCalledTimes(1);
});

test('通常入力、他のショートカット、キーを離す操作は妨げない', () => {
  const preventDefault = mock(() => {});
  for (const override of [
    { control: false },
    { shift: true },
    { alt: true },
    { meta: true },
    { key: 'r' },
    { type: 'keyUp' },
  ]) {
    preventWindowCloseShortcut({ preventDefault }, { ...ctrlW, ...override });
  }
  expect(preventDefault).not.toHaveBeenCalled();
});

const cmdW = { ...ctrlW, control: false, meta: true };

test.each(['w', 'W'])('macOS で Cmd+%s による終了を防ぐ', (key) => {
  const preventDefault = mock(() => {});
  preventWindowCloseShortcut({ preventDefault }, { ...cmdW, key }, 'darwin');
  expect(preventDefault).toHaveBeenCalledTimes(1);
});

test('macOS の他の Cmd 操作や Windows・Linux の Meta+W は妨げない', () => {
  const preventDefault = mock(() => {});
  for (const override of [{ shift: true }, { alt: true }, { control: true }, { key: 'q' }]) {
    preventWindowCloseShortcut({ preventDefault }, { ...cmdW, ...override }, 'darwin');
  }
  preventWindowCloseShortcut({ preventDefault }, cmdW, 'win32');
  preventWindowCloseShortcut({ preventDefault }, cmdW, 'linux');
  expect(preventDefault).not.toHaveBeenCalled();
});
