const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function getDashboardStats() {
  const response = await fetch(`${API_BASE}/api/dashboard`);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}
