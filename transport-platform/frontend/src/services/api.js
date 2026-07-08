const BASE_URL = '/api';

async function handleResponse(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Erro ${res.status}`);
  }
  return res.json();
}

export async function searchTransport({ origin, destination, serviceType, preferences }) {
  const res = await fetch(`${BASE_URL}/transport`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ origin, destination, serviceType, preferences }),
  });
  return handleResponse(res);
}

export async function searchDelivery({ origin, destination, itemSize, preferences }) {
  const res = await fetch(`${BASE_URL}/delivery`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ origin, destination, itemSize, preferences }),
  });
  return handleResponse(res);
}

export async function geocodeAddress(address) {
  const res = await fetch(`${BASE_URL}/transport/geocode`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ address }),
  });
  return handleResponse(res);
}

export async function checkHealth() {
  const res = await fetch(`${BASE_URL}/health`);
  return handleResponse(res);
}
