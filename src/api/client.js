// Generated Oryqen Backend Client (Credentials stay AES-256 encrypted on server)
const BASE_URL = 'https://oryqen.live/app-api/6b2b90ef5a67e06e6e1e5948';

export async function callApi(endpoint, method = 'GET', body = null, token = '') {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body && method !== 'GET' ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const authLogin = (email, password) => callApi('/auth/login', 'POST', { email, password });
export const authSignup = (email, password, name) => callApi('/auth/signup', 'POST', { email, password, name });
export const trackEvent = (event, props = {}) => callApi('/analytics/track', 'POST', { event, props }).catch(() => {});
