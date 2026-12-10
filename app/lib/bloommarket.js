
export const initialProducts = [
  {
    id: 1,
    name: "Fresh Red Roses",
    farmer: "Lakshmi Farms",
    category: "Roses",
    price: 120,
    stock: 100,
    emoji: "🌹",
  },
  {
    id: 2,
    name: "White Jasmine",
    farmer: "Green Valley",
    category: "Jasmine",
    price: 180,
    stock: 80,
    emoji: "🌼",
  },
  {
    id: 3,
    name: "Yellow Marigold",
    farmer: "Sunshine Farms",
    category: "Marigold",
    price: 90,
    stock: 150,
    emoji: "🌻",
  },
  {
    id: 4,
    name: "Pink Gerberas",
    farmer: "Flora Garden",
    category: "Others",
    price: 150,
    stock: 60,
    emoji: "🌸",
  },
  {
    id: 5,
    name: "Lotus Flowers",
    farmer: "Nature Farms",
    category: "Others",
    price: 200,
    stock: 40,
    emoji: "🪷",
  },
  {
    id: 6,
    name: "Mixed Flower Bunch",
    farmer: "Bloom Fields",
    category: "Others",
    price: 250,
    stock: 50,
    emoji: "💐",
  },
];

const STORAGE_KEY = "bloommarket-data";

export function readStore() {
  if (typeof window === "undefined") {
    return { products: initialProducts, orders: [] };
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      const initial = {
        products: initialProducts,
        orders: [],
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }

    return JSON.parse(saved);
  } catch {
    return { products: initialProducts, orders: [] };
  }
}

export function writeStore(data) {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("bloommarket-update"));
}

export function subscribeToStore(callback) {
  if (typeof window === "undefined") return () => {};

  window.addEventListener("bloommarket-update", callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("bloommarket-update", callback);
    window.removeEventListener("storage", callback);
  };
}
