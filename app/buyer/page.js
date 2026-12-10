
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  readStore,
  writeStore,
  subscribeToStore,
} from "../lib/bloommarket";

export default function BuyerDashboard() {
  const [store, setStore] = useState({ products: [], orders: [] });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState({});
  const [buyer, setBuyer] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const refresh = () => setStore(readStore());

    refresh();
    return subscribeToStore(refresh);
  }, []);

  const filteredProducts = store.products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.farmer.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  function addToCart(product) {
    const quantity = cart[product.id] || 0;

    if (quantity >= product.stock) {
      setMessage("Sorry, the available stock has been reached.");
      return;
    }

    setCart({ ...cart, [product.id]: quantity + 1 });
    setMessage("");
  }

  function removeFromCart(productId) {
    const updated = { ...cart };

    if (updated[productId] > 1) {
      updated[productId] -= 1;
    } else {
      delete updated[productId];
    }

    setCart(updated);
  }

  const cartItems = store.products
    .filter((product) => cart[product.id])
    .map((product) => ({
      ...product,
      quantity: cart[product.id],
    }));

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function placeOrder() {
    if (!buyer.trim()) {
      setMessage("Please enter your name before placing an order.");
      return;
    }

    if (cartItems.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    const current = readStore();

    const valid = cartItems.every((item) => {
      const latest = current.products.find((p) => p.id === item.id);
      return latest && latest.stock >= item.quantity;
    });

    if (!valid) {
      setStore(current);
      setMessage("Stock changed. Please check your cart and try again.");
      return;
    }

    const orderItems = cartItems.map((item) => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    const updatedProducts = current.products.map((product) => {
      const ordered = cart[product.id] || 0;

      return {
        ...product,
        stock: product.stock - ordered,
      };
    });

    const newOrder = {
      id: Date.now(),
      buyer: buyer.trim(),
      items: orderItems,
      total,
      date: new Date().toLocaleString(),
      status: "Placed",
    };

    writeStore({
      products: updatedProducts,
      orders: [...current.orders, newOrder],
    });

    setCart({});
    setBuyer("");
    setMessage("🎉 Your order has been placed successfully!");
  }

  return (
    <main className="min-h-screen bg-stone-50">
      <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-16">
        <Link href="/" className="text-2xl font-bold text-green-800">
          🌸 BloomMarket
        </Link>

        <div className="flex gap-5 text-sm font-semibold">
          <Link href="/" className="hover:text-green-700">Home</Link>
          <Link href="/farmer" className="hover:text-green-700">Farmer Dashboard</Link>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="text-3xl font-bold text-green-950">
          Flower Marketplace 🌷
        </h1>

        <p className="mt-2 text-stone-600">
          Discover fresh flowers directly from farmers.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search flowers or farmers..."
            className="rounded-lg border bg-white p-3"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border bg-white p-3"
          >
            <option>All</option>
            <option>Roses</option>
            <option>Jasmine</option>
            <option>Marigold</option>
            <option>Others</option>
          </select>
        </div>

        <section className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div key={product.id} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex h-36 items-center justify-center rounded-xl bg-green-50 text-7xl">
                {product.emoji}
              </div>

              <h2 className="mt-5 text-xl font-bold text-stone-900">
                {product.name}
              </h2>

              <p className="mt-1 text-sm text-stone-500">
                Sold by {product.farmer}
              </p>

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-bold text-green-800">
                  ₹{product.price}
                </span>
                <span className="text-sm text-stone-500">
                  Stock: {product.stock}
                </span>
              </div>

              <p className="mt-2 text-sm text-stone-500">
                Category: {product.category}
              </p>

              <button
                onClick={() => addToCart(product)}
                disabled={product.stock === 0}
                className="mt-5 w-full rounded-lg bg-green-800 py-3 font-semibold text-white hover:bg-green-900 disabled:cursor-not-allowed disabled:bg-stone-400"
              >
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          ))}
        </section>

        {filteredProducts.length === 0 && (
          <p className="mt-8 rounded-xl bg-white p-8 text-center text-stone-500">
            No flowers found. Try another search.
          </p>
        )}

        <section className="mt-14 rounded-2xl bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-2xl font-bold text-green-950">
            Your Shopping Cart 🛒
          </h2>

          {cartItems.length === 0 ? (
            <p className="mt-5 text-stone-500">Your cart is empty.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 border-b pb-4"
                >
                  <div>
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="text-sm text-stone-500">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="rounded bg-stone-100 px-3 py-1"
                    >
                      −
                    </button>

                    <span className="font-semibold">{item.quantity}</span>

                    <button
                      onClick={() => addToCart(item)}
                      disabled={item.quantity >= item.stock}
                      className="rounded bg-stone-100 px-3 py-1 disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  <p className="font-bold text-green-800">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex justify-between text-xl font-bold">
            <span>Total</span>
            <span className="text-green-800">₹{total}</span>
          </div>

          <input
            value={buyer}
            onChange={(e) => setBuyer(e.target.value)}
            placeholder="Enter your name"
            className="mt-6 w-full rounded-lg border p-3"
          />

          <button
            onClick={placeOrder}
            disabled={cartItems.length === 0}
            className="mt-4 w-full rounded-lg bg-green-800 py-3 font-semibold text-white hover:bg-green-900 disabled:cursor-not-allowed disabled:bg-stone-400"
          >
            Place Order
          </button>

          {message && (
            <p className="mt-4 font-medium text-green-800">{message}</p>
          )}
        </section>
      </div>
    </main>
  );
}
