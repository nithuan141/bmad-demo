async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (res.status === 204) return null;

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message = data?.error?.message || 'Request failed.';
    throw new Error(message);
  }
  return data;
}

export const api = {
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  me: () => request('/auth/me'),
  getProfile: () => request('/me/profile'),
  updateProfile: (profile) =>
    request('/me/profile', { method: 'PUT', body: JSON.stringify(profile) }),
  getDrives: () => request('/drives'),
};
