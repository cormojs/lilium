import { expect, spyOn, test } from 'bun:test';
import { createStatus } from './statuses.ts';

test('Web設定に従う場合は投稿先の認証情報を使い、本文のみでもメディア付きでも公開範囲を省略する', async () => {
  const requests: Request[] = [];
  const fetchSpy = spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
    requests.push(new Request(input, init));
    return Response.json({});
  });
  try {
    const url = 'https://example.social';
    await createStatus(url, 'first', 'text', undefined, undefined);
    await createStatus(url, 'second', '', undefined, undefined, undefined, undefined, ['123']);
    await createStatus(url, 'second', 'text', undefined, 'private');
    expect(requests.map((request) => request.headers.get('authorization'))).toEqual([
      'Bearer first',
      'Bearer second',
      'Bearer second',
    ]);
    const bodies = await Promise.all(requests.map((request) => request.json()));
    expect(bodies[0]).not.toHaveProperty('visibility');
    expect(bodies[1]).not.toHaveProperty('visibility');
    expect(bodies[1]).toHaveProperty('media_ids', ['123']);
    expect(bodies[2]).toHaveProperty('visibility', 'private');
  } finally {
    fetchSpy.mockRestore();
  }
});
