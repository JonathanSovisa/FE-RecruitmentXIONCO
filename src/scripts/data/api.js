import CONFIG from '../config';

const ENDPOINTS = {
  PURCHASES: `${CONFIG.BASE_URL}/purchases`,
  CANCEL_PURCHASE: (id) =>
    `${CONFIG.BASE_URL}/purchases/cancel/${id}`,
};


export async function getAllProducts() {
  const response = await fetch(`${CONFIG.BASE_URL}/products`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
}


export async function addPurchase(data) {
  const response = await fetch(`${CONFIG.BASE_URL}/purchases`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
}


export async function getAllPurchases() {
  const response = await fetch(ENDPOINTS.PURCHASES);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
}

export async function cancelPurchaseById(id) {
  const response = await fetch(
    ENDPOINTS.CANCEL_PURCHASE(id),
    { method: 'PATCH' }
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
}
