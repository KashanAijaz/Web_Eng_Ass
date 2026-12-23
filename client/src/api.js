const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function fetchMenu() {
  const res = await fetch(`${API_BASE}/api/menu`);
  if (!res.ok) {
    throw new Error(`Failed to fetch menu (HTTP ${res.status})`);
  }
  return res.json();
}

export async function placeOrder(customerName, items) {
  const res = await fetch(`${API_BASE}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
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

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Could not place your order');
  }
  return data;
}
