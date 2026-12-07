
"use client";

import { useState } from "react";

const categories = ["All", "For Him", "For Her", "Unisex", "Perfume Oils", "Body Sprays"];

const products = [
  { name: "Amber Oud", type: "For Him", note: "Warm • Woody • Rich", color: "from-amber-900 to-stone-950" },
  { name: "Velvet Rose", type: "For Her", note: "Floral • Soft • Elegant", color: "from-rose-950 to-stone-950" },
  { name: "Musk Elixir", type: "Unisex", note: "Clean • Smooth • Timeless", color: "from-stone-600 to-stone-950" },
  { name: "Citrus Noir", type: "For Him", note: "Fresh • Bright • Bold", color: "from-yellow-900 to-stone-950" },
];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "All" || product.type === category;
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.note.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#11100e] text-[#f5efe4]">
      <div className="bg-[#c6a46a] px-4 py-2 text-center text-xs font-medium tracking-widest text-[#17130d]">
        DISCOVER YOUR SIGNATURE SCENT
      </div>

      <header className="border-b border-white/10 px-5 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a href="#" className="text-2xl font-serif tracking-[0.22em] text-[#d7b77e]">
            I ESSENCE
          </a>
          <nav className="hidden items-center gap-8 text-sm text-stone-300 md:flex">
            <a href="#collections" className="hover:text-[#d7b77e]">Collections</a>
            <a href="#discover" className="hover:text-[#d7b77e]">Discover</a>
            <a href="#suppliers" className="hover:text-[#d7b77e]">Become a supplier</a>
          </nav>
          <a href="#collections" className="border border-[#c6a46a] px-4 py-2 text-xs tracking-widest text-[#d7b77e] hover:bg-[#c6a46a] hover:text-black">
            EXPLORE
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden px-6 py-24 md:py-36">
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#a77a3d]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div>
            <p className="mb-6 text-xs tracking-[0.4em] text-[#d7b77e]">
              THE ART OF FRAGRANCE
            </p>
            <h1 className="max-w-2xl font-serif text-5xl leading-tight md:text-7xl">
              A scent that
              <span className="block italic text-[#d7b77e]">speaks for you.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-8 text-stone-400">
              Discover fragrances, explore trusted perfume suppliers and find
              the scent that feels unmistakably yours.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#collections" className="bg-[#c6a46a] px-7 py-4 text-xs font-semibold tracking-widest text-[#17130d] hover:bg-[#e0c18a]">
                EXPLORE COLLECTIONS
              </a>
              <a href="#discover" className="border border-white/25 px-7 py-4 text-xs tracking-widest hover:border-[#d7b77e] hover:text-[#d7b77e]">
                FIND YOUR SCENT
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex h-80 w-full max-w-md items-center justify-center overflow-hidden border border-[#c6a46a]/20 bg-gradient-to-br from-[#40301e] via-[#211b15] to-[#11100e] md:h-[430px]">
            <div className="absolute h-64 w-64 rounded-full bg-[#c6a46a]/10 blur-3xl" />
            <div className="relative flex h-56 w-36 flex-col items-center justify-center rounded-t-2xl border border-[#d7b77e]/60 bg-gradient-to-br from-[#b18a52]/70 to-[#302315] shadow-2xl">
              <div className="absolute -top-10 h-10 w-12 rounded-t-md border border-[#d7b77e]/50 bg-[#c6a46a]" />
              <div className="mt-8 border-y border-[#e4c995]/50 px-4 py-5 text-center">
                <p className="font-serif text-xl tracking-widest text-[#f5e6c7]">IE</p>
                <p className="mt-2 text-[8px] tracking-[0.3em] text-[#f5e6c7]">ESSENCE</p>
              </div>
            </div>
            <p className="absolute bottom-6 text-xs tracking-[0.35em] text-[#d7b77e]">
              YOUR SCENT. YOUR STORY.
            </p>
          </div>
        </div>
      </section>

      <section id="discover" className="border-y border-white/10 bg-[#191713] px-5 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs tracking-[0.35em] text-[#d7b77e]">DISCOVER SOMETHING PERSONAL</p>
          <h2 className="font-serif text-3xl md:text-4xl">Find a fragrance that feels like you.</h2>
          <p className="mt-4 text-sm text-stone-400">Search by fragrance name or scent character.</p>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search fragrances, notes and scent styles..."
            className="mt-8 w-full border border-white/15 bg-[#11100e] px-5 py-4 text-sm text-white outline-none placeholder:text-stone-500 focus:border-[#c6a46a]"
          />
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs tracking-[0.35em] text-[#d7b77e]">THE COLLECTION</p>
            <h2 className="font-serif text-4xl">Explore fragrances</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-stone-400">
            Explore different scent families and discover your next favourite.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`border px-4 py-3 text-xs tracking-wide transition ${
                category === item
                  ? "border-[#c6a46a] bg-[#c6a46a] text-[#17130d]"
                  : "border-white/15 text-stone-300 hover:border-[#c6a46a]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <article key={product.name} className="group border border-white/10 bg-[#191713]">
              <div className={`relative flex h-64 items-center justify-center overflow-hidden bg-gradient-to-br ${product.color}`}>
                <div className="absolute h-40 w-40 rounded-full bg-white/5 blur-2xl" />
                <div className="relative flex h-36 w-24 flex-col items-center justify-center rounded-t-xl border border-[#e0c18a]/50 bg-gradient-to-br from-[#c6a46a]/60 to-[#211a11] shadow-xl transition duration-500 group-hover:-translate-y-2">
                  <div className="absolute -top-6 h-6 w-8 bg-[#c6a46a]" />
                  <span className="font-serif text-xl tracking-widest text-[#fff0d3]">IE</span>
                  <span className="mt-1 text-[7px] tracking-widest text-[#fff0d3]">ESSENCE</span>
                </div>
                <span className="absolute bottom-4 left-4 text-[10px] tracking-[0.2em] text-white/60">COLLECTION PREVIEW</span>
              </div>
              <div className="p-5">
                <p className="text-[10px] tracking-[0.2em] text-[#d7b77e]">{product.type.toUpperCase()}</p>
                <h3 className="mt-2 font-serif text-2xl">{product.name}</h3>
                <p className="mt-2 text-xs text-stone-400">{product.note}</p>
                <p className="mt-5 border-t border-white/10 pt-4 text-[10px] tracking-widest text-stone-500">
                  PRODUCT DETAILS COMING SOON
                </p>
              </div>
            </article>
          ))}
          {filteredProducts.length === 0 && (
            <p className="col-span-full py-12 text-center text-stone-400">
              No preview fragrances match that search. Try another name or category.
            </p>
          )}
        </div>
      </section>

      <section id="suppliers" className="border-y border-[#c6a46a]/20 bg-[#1c1914] px-6 py-20 text-center">
        <p className="mb-4 text-xs tracking-[0.35em] text-[#d7b77e]">GROW WITH I ESSENCE</p>
        <h2 className="font-serif text-4xl md:text-5xl">Are you a perfume supplier?</h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-stone-400">
          Bring your fragrance business to a growing marketplace built to
          connect trusted suppliers with customers.
        </p>
        <a href="mailto:iessenceweb@gmail.com" className="mt-9 inline-block border border-[#c6a46a] px-8 py-4 text-xs tracking-widest text-[#d7b77e] hover:bg-[#c6a46a] hover:text-black">
          REGISTER YOUR INTEREST
        </a>
      </section>

      <footer className="px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="font-serif text-2xl tracking-[0.2em] text-[#d7b77e]">I ESSENCE</p>
            <p className="mt-3 text-sm text-stone-500">Your scent. Your story.</p>
          </div>
          <div className="text-sm leading-8 text-stone-400">
            <p>Kaduna, Nigeria</p>
            <p>0906 111 9987</p>
            <p>iessenceweb@gmail.com</p>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs text-stone-600">
          © {new Date().getFullYear()} I ESSENCE. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
