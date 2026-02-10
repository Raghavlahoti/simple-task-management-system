const API_URL = 'http://localhost:5000';

export const api = async (
  endpoint: string,
  method: string = 'GET',
  body?: any,
  token?: string | null
) => {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {}

  if (res.status === 401) {
    localStorage.removeItem('accessToken');
    window.location.href = '/login';
    return;
  }

  if (!res.ok) {
    throw new Error(data?.message || 'Something went wrong');
  }

  return data;
};
