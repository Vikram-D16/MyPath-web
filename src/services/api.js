const configuredApiUrl = import.meta.env.VITE_API_URL || '/api';

function normalizeApiBase(value) {
  const base = String(value || '/api').trim().replace(/\/+$/, '');
  if (!base) return '/api';
  const withoutRepeatedPrefixes = base.replace(/(?:\/api){2,}$/i, '/api');
  return /\/api$/i.test(withoutRepeatedPrefixes)
    ? withoutRepeatedPrefixes
    : `${withoutRepeatedPrefixes}/api`;
}

export const API_BASE = normalizeApiBase(configuredApiUrl);

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function apiRequest(path, options = {}, allowRefresh = true) {
  const route = String(path).replace(/^\/+/, '');
  const requestOptions = {
    ...options,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  };
  let response;
  try {
    response = await fetch(`${API_BASE}/${route}`, requestOptions);
    const endpoint = route.split('?')[0];
    if (response.status === 401 && allowRefresh && endpoint !== 'auth/login' && endpoint !== 'auth/refresh') {
      const refresh = await fetch(`${API_BASE}/auth/refresh`, { method: 'POST', credentials: 'include', headers: { Accept: 'application/json' } });
      if (refresh.ok) response = await fetch(`${API_BASE}/${route}`, requestOptions);
    }
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError(`Could not reach the CommerceOS API at ${API_BASE}. Check the API deployment and try again.`);
  }

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    const detail = Array.isArray(payload?.message)
      ? payload.message.join(', ')
      : payload?.message || payload?.error;
    throw new ApiError(detail || `CommerceOS API request failed (HTTP ${response.status}).`, response.status);
  }
  return payload;
}
