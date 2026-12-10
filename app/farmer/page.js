
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  readStore,
  writeStore,
  subscribeToStore,
} from "../lib/bloommarket";

export default function FarmerDashboard() {
  const [store, setStore] = useState({ products: [], orders: [] });
  const [form, setForm] = useState({
    name: "",
    farmer: "",
    category: "Roses",
    price: "",
    stock: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const refresh = () => setStore(readStore());

    refresh();
    return subscribeToStore(refresh);
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function addProduct(e) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.farmer.trim() ||
      Number(form.price) <= 0 ||
      Number(form.stock) <= 0
    ) {
      setMessage("Please enter valid product details.");
      return;
    }

    const current = readStore();

    const newProduct = {
      id: Date.now(),
      name: form.name.trim(),
      farmer: form.farmer.trim(),
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      emoji: "🌸",
    };

    writeStore({
      ...current,
      products: [...current.products, newProduct],
    });

    setForm({
      name: "",
      farmer: "",
      category: "Roses",
      price: "",
      stock: "",
    });

    setMessage("Your flower listing was added successfully!");
  }

  function deleteProduct(id) {
    const current = readStore();

    writeStore({
      ...current,
      products: current.products.filter((p) => p.id !== id),
    });

    setMessage("Product deleted.");
  }

  const totalStock = store.products.reduce(
    (total, product) => total + Number(product.stock),
    0
  );

  const totalSales = store.orders.reduce(
    (total, order) => total + Number(order.total),
    0
  );

  return (
    <main className="min-h-screen bg-stone-50">
      <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-16">
        <Link href="/" className="text-2xl font-bold text-green-800">
          🌸 BloomMarket
        </Link>
        <div className="flex gap-5 text-sm font-semibold">
          <Link href="/" className="hover:text-green-700">Home</Link>
          <Link href="/buyer" className="hover:text-green-700">Marketplace</Link>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <h1 className="text-3xl font-bold text-green-950">
          Farmer Dashboard 🌱
        </h1>
        <p className="mt-2 text-stone-600">
          Manage your flower listings and view buyer orders.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-stone-500">Listed Products</p>
            <h2 className="mt-2 text-3xl font-bold text-green-800">
              {store.products.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-stone-500">Total Stock</p>
            <h2 className="mt-2 text-3xl font-bold text-green-800">
              {totalStock}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-stone-500">Total Order Value</p>
            <h2 className="mt-2 text-3xl font-bold text-green-800">
              ₹{totalSales}
            </h2>
          </div>
        </div>

        <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm md:p-8">
          <h2 className="mb-6 text-2xl font-bold text-green-950">
            Add a Flower Listing
          </h2>

          <form onSubmit={addProduct} className="grid gap-4 sm:grid-cols-2">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Flower name"
              className="rounded-lg border p-3"
              required
            />

            <input
              name="farmer"
              value={form.farmer}
              onChange={handleChange}
              placeholder="Farm / Farmer name"
              className="rounded-lg border p-3"
              required
            />

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="rounded-lg border p-3"
            >
              <option>Roses</option>
              <option>Jasmine</option>
              <option>Marigold</option>
              <option>Others</option>
            </select>

            <input
              name="price"
              type="number"
              min="1"
              value={form.price}
              onChange={handleChange}
              placeholder="Price per unit (₹)"
              className="rounded-lg border p-3"
              required
            />

            <input
              name="stock"
              type="number"
              min="1"
              value={form.stock}
              onChange={handleChange}
              placeholder="Available quantity"
              className="rounded-lg border p-3"
              required
            />

            <button
              type="submit"
              className="rounded-lg bg-green-800 p-3 font-semibold text-white hover:bg-green-900"
            >
              + Add Product
            </button>
          </form>

          {message && (
            <p className="mt-4 font-medium text-green-800">{message}</p>
          )}
        </section>

        <section className="mt-10">
          <h2 className="mb-5 text-2xl font-bold text-green-950">
            Your Flower Listings
          </h2>

          {store.products.length === 0 ? (
            <p className="rounded-xl bg-white p-6 text-stone-500">
              No products listed yet.
            </p>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {store.products.map((product) => (
                <div key={product.id} className="rounded-xl bg-white p-6 shadow-sm">
                  <div className="text-5xl">{product.emoji}</div>
                  <h3 className="mt-4 text-xl font-bold">{product.name}</h3>
                  <p className="mt-1 text-stone-500">{product.farmer}</p>
                  <p className="mt-3 font-semibold text-green-800">
                    ₹{product.price}
                  </p>
                  <p className="mt-1 text-sm text-stone-500">
                    Stock: {product.stock} | {product.category}
                  </p>

                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="mt-5 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                  >
                    Delete Listing
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="mt-12">
          <h2 className="mb-5 text-2xl font-bold text-green-950">
            Buyer Orders 📦
          </h2>

          {store.orders.length === 0 ? (
            <div className="rounded-xl bg-white p-6 text-stone-500">
              No orders have been placed yet.
            </div>
          ) : (
            <div className="space-y-4">
              {store.orders.slice().reverse().map((order) => (
                <div key={order.id} className="rounded-xl bg-white p-6 shadow-sm">
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <h3 className="font-bold">Order #{order.id}</h3>
                      <p className="mt-1 text-sm text-stone-500">
                        Buyer: {order.buyer}
                      </p>
                    </div>
                    <p className="font-bold text-green-800">
                      ₹{order.total}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2">
                    {order.items.map((item, index) => (
                      <p key={index} className="text-sm text-stone-600">
                        {item.name} × {item.quantity} — ₹{item.price * item.quantity}
                      </p>
                    ))}
                  </div>

                  <p className="mt-4 text-xs text-stone-400">
                    {order.date}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
