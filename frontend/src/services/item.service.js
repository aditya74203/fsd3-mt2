const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function getAllItems(filters = {}) {
  const params = new URLSearchParams();
  if (filters.search) params.set('search', filters.search);
  if (filters.reportType && filters.reportType !== 'All') {
    params.set('reportType', filters.reportType);
  }
  if (filters.category && filters.category !== 'All') {
    params.set('category', filters.category);
  }
  if (filters.status && filters.status !== 'All') {
    params.set('status', filters.status);
  }

  const query = params.toString();
  const url = `${API_BASE}/api/items${query ? `?${query}` : ''}`;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function getItemById(id) {
  const response = await fetch(`${API_BASE}/api/items/${id}`);
  return handleResponse(response);
}

export async function createItem(payload) {
  const response = await fetch(`${API_BASE}/api/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function updateItem(id, payload) {
  const response = await fetch(`${API_BASE}/api/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function deleteItem(id) {
  const response = await fetch(`${API_BASE}/api/items/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}
