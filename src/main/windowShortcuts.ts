import type { Event, Input } from 'electron';

export function preventCtrlW(
  event: Pick<Event, 'preventDefault'>,
  input: Pick<Input, 'type' | 'key' | 'control' | 'alt' | 'shift' | 'meta'>,
): void {
  if (
    input.type === 'keyDown' &&
    input.control &&
    !input.alt &&
    !input.shift &&
    !input.meta &&
    input.key.toLowerCase() === 'w'
  ) {
    event.preventDefault();
  }
}
