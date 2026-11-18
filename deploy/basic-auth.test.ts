import { describe, expect, test } from 'vitest';

import { checkBasicAuth, parseBasicAuth } from './basic-auth.js';

const env = { STORYBOOK_USER: 'design', STORYBOOK_PASSWORD: 'correct horse' };

function request(authorization?: string) {
  return new Request('https://storybook.example/', {
    headers: authorization ? { authorization } : {},
  });
}

const basic = (credentials: string) => `Basic ${Buffer.from(credentials).toString('base64')}`;

describe('parseBasicAuth', () => {
  test('reads the user and password', () => {
    expect(parseBasicAuth(basic('design:correct horse'))).toEqual({
      user: 'design',
      password: 'correct horse',
    });
  });

  test('keeps colons that belong to the password', () => {
    expect(parseBasicAuth(basic('design:pass:word'))?.password).toBe('pass:word');
  });

  test('accepts the scheme in any case', () => {
    const header = basic('a:b').replace('Basic', 'basic');
    expect(parseBasicAuth(header)).toEqual({ user: 'a', password: 'b' });
  });

  test.each([null, '', 'Bearer abc', 'Basic', basic('no-colon')])('rejects %j', (header) => {
    expect(parseBasicAuth(header)).toBeNull();
  });
});

describe('checkBasicAuth', () => {
  test('lets the right login through', () => {
    expect(checkBasicAuth(request(basic('design:correct horse')), env)).toBeNull();
  });

  test('asks for a login when there is none', async () => {
    const res = checkBasicAuth(request(), env);
    expect(res?.status).toBe(401);
    expect(res?.headers.get('www-authenticate')).toMatch(/^Basic realm=/);
    expect(res?.headers.get('cache-control')).toBe('no-store');
  });

  test.each([
    ['wrong password', 'design:wrong'],
    ['wrong user', 'someone:correct horse'],
    ['empty credentials', ':'],
    ['a longer password with the right prefix', 'design:correct horse and more'],
  ])('refuses %s', (_name, credentials) => {
    expect(checkBasicAuth(request(basic(credentials)), env)?.status).toBe(401);
  });

  test.each([
    ['no variables', {}],
    ['no password', { STORYBOOK_USER: 'design' }],
    ['no user', { STORYBOOK_PASSWORD: 'correct horse' }],
    ['empty values', { STORYBOOK_USER: '', STORYBOOK_PASSWORD: '' }],
  ])('refuses everything when the login is not configured (%s)', (_name, config) => {
    // Even a request that sends matching empty credentials must not get in.
    expect(checkBasicAuth(request(basic(':')), config)?.status).toBe(503);
    expect(checkBasicAuth(request(basic('design:correct horse')), config)?.status).toBe(503);
  });
});
