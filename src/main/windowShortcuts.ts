import type { Event, Input } from 'electron';

export function preventWindowCloseShortcut(
  event: Pick<Event, 'preventDefault'>,
  input: Pick<Input, 'type' | 'key' | 'control' | 'alt' | 'shift' | 'meta'>,
  platform = process.platform,
): void {
  if (
    input.type === 'keyDown' &&
    ((input.control && !input.meta) || (platform === 'darwin' && input.meta && !input.control)) &&
    !input.alt &&
    !input.shift &&
    input.key.toLowerCase() === 'w'
  ) {
    event.preventDefault();
  }
}
