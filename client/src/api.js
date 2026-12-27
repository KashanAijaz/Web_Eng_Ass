const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the Express server on port 4000. Make sure backend and MySQL are running.');
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    throw new Error((data && data.error) || `Request failed (HTTP ${res.status})`);
  }
  return data;
}

export function fetchMenu() {
  return request('/api/menu');
}

export function createDish(payload) {
  return request('/api/menu', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateDish(id, payload) {
  return request(`/api/menu/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteDish(id) {
  return request(`/api/menu/${id}`, {
    method: 'DELETE',
  });
}

export function fetchOrders() {
  return request('/api/orders');
}

export function updateOrderStatus(id, status) {
  return request(`/api/orders/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  });
}

export function fetchStats() {
  return request('/api/stats');
}

export function placeOrder(customerName, items) {
  return request('/api/orders', {
    method: 'POST',
    body: JSON.stringify({
      customer_name: customerName,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
    }),
  });
}
