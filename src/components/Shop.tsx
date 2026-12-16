import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useShopping } from "../context/ShoppingContext";
import { ProductCard } from "./ProductCard";

export function Shop() {
  const navigate = useNavigate();

  const { products, wishlist, addToCart, toggleWishlist } = useShopping();

  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(products.map((product) => product.category))),
  ];

  const visibleProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <main className="min-h-screen bg-[#f7f7f3] text-[#171916]">
      <section className="px-[4.5%] pb-20 pt-20 max-sm:px-4 max-sm:pt-12">
        <div className="mb-12">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[.19em] text-[#777b73]">
            Everyday Fashion Collection
          </p>

          <h1 className="font-[Manrope] text-[clamp(42px,6vw,76px)] font-medium leading-none tracking-[-.05em]">
            Shop all
          </h1>

          <p className="mt-5 max-w-[500px] text-[14px] leading-7 text-[#62665f]">
            Discover considered essentials and modern pieces designed for
            everyday living.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full border px-5 py-2.5 text-[12px] transition-colors ${
                category === item
                  ? "border-[#171916] bg-[#171916] text-white"
                  : "border-[#d8dad2] bg-transparent hover:border-[#171916]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-[12px] text-[#777b73]">
            {visibleProducts.length} products
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-[12px] underline underline-offset-4"
          >
            Back to home
          </button>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-3 gap-x-4 gap-y-11 max-md:grid-cols-2 max-sm:grid-cols-2 max-sm:gap-x-2">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                wishlist={wishlist}
                onOpen={() => navigate(`/product/${product.id}`)}
                onAdd={addToCart}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="grid min-h-[300px] place-items-center text-center">
            <div>
              <h2 className="font-[Manrope] text-2xl">No products found</h2>
              <p className="mt-3 text-sm text-[#777b73]">
                There are no products in this category yet.
              </p>

              <button
                type="button"
                onClick={() => setCategory("All")}
                className="mt-6 rounded-full bg-[#171916] px-6 py-3 text-xs text-white"
              >
                View all products
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
