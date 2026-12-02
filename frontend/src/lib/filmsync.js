import { useRef, useState } from 'react';

export const userUrl = (name) => '/user/' + encodeURIComponent(name);
export const commentsUrl = (id) => '/review/' + id + '/comments';
export function poster(path, size = 200) {
  const filename = (path ?? '').replace(/^\/+/, '');
  if (filename === 'yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg')
    return '/images/demo/interstellar.jpg';
  return 'https://image.tmdb.org/t/p/w' + size + '/' + filename;
}

export async function request(url, method, body, signal) {
  const upload = body instanceof FormData;
  const response = await fetch(url, {
    method,
    signal,
    headers: body && !upload ? { 'Content-Type': 'application/json' } : undefined,
    body: upload ? body : JSON.stringify(body),
  });
  const data = response.headers.get('content-type')?.includes('application/json')
    ? await response.json()
    : await response.text();
  if (!response.ok || response.redirected) {
    throw new Error(data?.message || 'Request failed. Please try again.');
  }
  return data;
}

export function useAction() {
  const active = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function run(action) {
    if (active.current) return;
    active.current = true;
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (e) {
      setError(e.message);
    } finally {
      active.current = false;
      setBusy(false);
    }
  }
  return { busy, error, run };
}
