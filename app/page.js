
"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffdf9]">
      <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-4 border-b bg-white px-6 py-5 shadow-sm md:px-16">
        <Link href="/" className="text-2xl font-bold text-green-800">
          🌸 BloomMarket
        </Link>

        <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
          <Link href="/" className="hover:text-green-700">Home</Link>
          <Link href="/buyer" className="hover:text-green-700">Marketplace</Link>
          <Link href="#about" className="hover:text-green-700">About</Link>
          <Link href="/farmer" className="hover:text-green-700">Farmer</Link>
          <Link href="/buyer" className="hover:text-green-700">Buyer</Link>
        </div>
      </nav>

      <section className="grid items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-20 md:py-28">
        <div>
          <p className="mb-4 font-semibold uppercase tracking-widest text-green-700">
            Fresh flowers. Fair prices.
          </p>

          <h1 className="mb-6 text-5xl font-bold leading-tight text-green-950 md:text-6xl">
            From Flower Farms to Your Doorstep.
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-8 text-stone-600">
            BloomMarket connects flower farmers directly with buyers.
            Discover fresh flowers, support local farmers and enjoy
            transparent pricing.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/buyer"
              className="rounded-lg bg-green-800 px-7 py-3 font-semibold text-white hover:bg-green-900"
            >
              Explore Flowers →
            </Link>

            <Link
              href="/farmer"
              className="rounded-lg border border-green-800 px-7 py-3 font-semibold text-green-800 hover:bg-green-50"
            >
              Sell Your Flowers
            </Link>
          </div>
        </div>

        <div className="rounded-3xl bg-green-100 p-10 text-center">
          <div className="text-9xl">💐</div>
          <h2 className="mt-5 text-3xl font-bold text-green-900">
            Freshness in Every Bloom
          </h2>
          <p className="mt-3 text-green-800">
            A better marketplace for farmers and flower lovers.
          </p>
        </div>
      </section>

      <section className="bg-green-50 px-6 py-16 md:px-20">
        <h2 className="mb-3 text-center text-3xl font-bold text-green-950">
          Why BloomMarket?
        </h2>

        <p className="mb-12 text-center text-stone-600">
          Making flower trading simpler, fairer and more accessible.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["🌱", "Direct Selling", "Farmers can sell directly to customers without unnecessary middlemen."],
            ["💰", "Fair Pricing", "Transparent prices help farmers receive better value for their flowers."],
            ["🌸", "Fresh Flowers", "Buyers can discover a variety of flowers from local farms."],
          ].map((item) => (
            <div key={item[1]} className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <div className="mb-4 text-5xl">{item[0]}</div>
              <h3 className="mb-3 text-xl font-bold text-green-900">{item[1]}</h3>
              <p className="leading-7 text-stone-600">{item[2]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="px-6 py-20 text-center md:px-20">
        <h2 className="mb-5 text-3xl font-bold text-green-950">
          About BloomMarket
        </h2>

        <p className="mx-auto max-w-3xl leading-8 text-stone-600">
          BloomMarket is a digital selling platform for floriculture.
          It aims to connect flower farmers and buyers through one
          convenient platform. By reducing dependency on intermediaries,
          the platform helps farmers reach customers directly while
          allowing buyers to explore fresh flowers at transparent prices.
        </p>
      </section>

      <section className="bg-green-900 px-6 py-16 text-center text-white">
        <h2 className="mb-4 text-3xl font-bold">
          Be a Part of BloomMarket
        </h2>
        <p className="mb-7 text-green-100">
          Whether you grow flowers or love buying them, there's a place for you.
        </p>

        <Link
          href="/farmer"
          className="rounded-lg bg-white px-7 py-3 font-bold text-green-900 hover:bg-green-100"
        >
          Get Started
        </Link>
      </section>

      <footer className="bg-stone-950 px-6 py-8 text-center text-sm text-white">
        © 2026 BloomMarket. Connecting Farmers and Buyers.
      </footer>
    </main>
  );
}
