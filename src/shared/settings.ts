import type { AppSettings } from './types.ts';

export const DEFAULT_SETTINGS: AppSettings = {
  avatarSize: 48,
  boostAvatarSize: 25,
  postFontSize: 14,
  uiFontSize: 14,
  compactFontSize: 12,
  compactTextLimit: 1500,
  wrapCompactText: false,
  disableCompactDisplay: false,
  mastodonLikeExpandedDisplay: false,
  disableAutoScrollWhenExpanded: false,
};
