const API = "https://2ae61cde2e21f8bf.mokky.dev/products";

export const getProducts = async () => {
  const response = await fetch(API);

  if (!response.ok) {
    throw new Error("Ошибка при получении товаров");
  }

  return response.json();
};

export const createProduct = async (product) => {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  if (!response.ok) {
    throw new Error("Ошибка при создании товара");
  }

  return response.json();
};

export const deleteProduct = async (id) => {
  const response = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Ошибка при удалении товара");
  }

  return response.json();
};

// Старался сделать современно!