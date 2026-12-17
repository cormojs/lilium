import { createRestAPIClient } from 'masto';
import type { PostPoll, PostVisibility, UploadedMedia } from '../shared/types.ts';
import { convertPoll } from './mastodonConverters.ts';

function resolveMediaUrl(
  preferred: string | null | undefined,
  fallback: string | null | undefined,
): string {
  return preferred ?? fallback ?? '';
}

export async function createStatus(
  serverUrl: string,
  accessToken: string,
  status: string,
  spoilerText: string | undefined,
  visibility: PostVisibility | undefined,
  inReplyToId?: string,
  quotedStatusId?: string,
  mediaIds?: string[],
): Promise<void> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  const normalizedSpoilerText = spoilerText?.trim() || undefined;

  if (mediaIds && mediaIds.length > 0) {
    await client.v1.statuses.create({
      status: status.trim().length > 0 ? status : null,
      spoilerText: normalizedSpoilerText,
      visibility,
      inReplyToId,
      quotedStatusId,
      mediaIds,
    });
    return;
  }

  await client.v1.statuses.create({
    status,
    spoilerText: normalizedSpoilerText,
    visibility,
    inReplyToId,
    quotedStatusId,
  });
}

export async function uploadMedia(
  serverUrl: string,
  accessToken: string,
  fileName: string,
  mimeType: string,
  data: Uint8Array,
): Promise<UploadedMedia> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  const file = new Blob([data], { type: mimeType || 'application/octet-stream' });
  const uploaded = await client.v2.media.create({
    file,
    description: fileName,
  });

  return {
    id: uploaded.id,
    type: uploaded.type,
    previewUrl: resolveMediaUrl(uploaded.previewUrl, uploaded.url),
    url: resolveMediaUrl(uploaded.url, uploaded.previewUrl),
    description: uploaded.description ?? null,
  };
}

export async function favouriteStatus(
  serverUrl: string,
  accessToken: string,
  statusId: string,
): Promise<void> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  await client.v1.statuses.$select(statusId).favourite();
}

export async function unfavouriteStatus(
  serverUrl: string,
  accessToken: string,
  statusId: string,
): Promise<void> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  await client.v1.statuses.$select(statusId).unfavourite();
}

export async function reblogStatus(
  serverUrl: string,
  accessToken: string,
  statusId: string,
): Promise<void> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  await client.v1.statuses.$select(statusId).reblog();
}

export async function unreblogStatus(
  serverUrl: string,
  accessToken: string,
  statusId: string,
): Promise<void> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  await client.v1.statuses.$select(statusId).unreblog();
}

export async function bookmarkStatus(
  serverUrl: string,
  accessToken: string,
  statusId: string,
): Promise<void> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  await client.v1.statuses.$select(statusId).bookmark();
}

export async function unbookmarkStatus(
  serverUrl: string,
  accessToken: string,
  statusId: string,
): Promise<void> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  await client.v1.statuses.$select(statusId).unbookmark();
}

export async function votePoll(
  serverUrl: string,
  accessToken: string,
  pollId: string,
  choices: number[],
): Promise<PostPoll> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  const poll = await client.v1.polls.$select(pollId).votes.create({ choices });
  return convertPoll(poll);
}

export async function refreshPoll(
  serverUrl: string,
  accessToken: string,
  pollId: string,
): Promise<PostPoll> {
  const client = createRestAPIClient({ url: serverUrl, accessToken });
  const poll = await client.v1.polls.$select(pollId).fetch();
  return convertPoll(poll);
}
