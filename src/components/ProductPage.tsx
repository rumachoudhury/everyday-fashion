import { useState } from "react";
import toast from "react-hot-toast";
import { ProductCard } from "./ProductCard";
import type { Product } from "../types";

type ProductPageProps = {
  product: Product;
  products: Product[];
  wishlist: number[];
  onBack: () => void;
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
};

export function ProductPage({
  product,
  products,
  wishlist,
  onBack,
  onOpen,
  onAdd,
  onToggleWishlist,
}: ProductPageProps) {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
        Number(a.category === product.category),
    )
    .slice(0, 4);

  const toggleWishlist = () => {
    const isSaved = wishlist.includes(product.id);
    onToggleWishlist(product);
    toast(isSaved ? "Removed from wishlist" : `${product.name} saved`);
  };

  const addToBag = () => {
    onAdd(product);
    toast.success(`${product.name} added to bag`);
  };

  return (
    <>
      <section className="grid min-h-[720px] grid-cols-2 bg-[#f7f7f3] max-md:grid-cols-1">
        <div className="min-h-[720px] bg-[#dfe2d7] max-md:min-h-[520px] max-sm:min-h-[430px]">
          <img
            className="image-reveal h-full object-cover mix-blend-multiply"
            src={product.image}
            alt={product.name}
          />
        </div>
        <div className="flex flex-col justify-center px-[12%] py-16 max-sm:px-6">
          <button
            className="mb-10 self-start text-[11px] uppercase tracking-[.12em] underline"
            onClick={onBack}
          >
            ← Back to shop
          </button>
          <p className="mb-3 text-[11px] uppercase tracking-[.18em]">
            {product.category}
          </p>
          <h1 className="font-[Manrope] text-[clamp(42px,5vw,72px)] leading-none tracking-[-.05em]">
            {product.name}
          </h1>
          <p className="mt-6 max-w-[440px] leading-7 text-[#62665f]">
            Designed for everyday movement, with considered proportions and
            enduring materials.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <strong className="text-[20px]">${product.price}</strong>
            <button
              className="h-[54px] flex-1 max-w-[260px] border border-[#171916] px-6 text-[12px] uppercase tracking-[.1em] text-[#171916]"
              onClick={toggleWishlist}
            >
              {wishlist.includes(product.id)
                ? "Remove from wishlist"
                : "Add to wishlist"}
            </button>
            <button
              className="h-[54px] flex-1 max-w-[260px] bg-[#171916] px-6 text-[12px] uppercase tracking-[.1em] text-white"
              onClick={addToBag}
            >
              Add to bag
            </button>
          </div>
        </div>
      </section>

      <section className="px-[4.5%] pb-[120px] pt-[100px] max-sm:px-4 max-sm:pb-20 max-sm:pt-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.18em]">
              Complete the look
            </p>
            <h2 className="font-[Manrope] text-[clamp(38px,4vw,56px)] leading-none tracking-[-.05em]">
              You may also like
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-[#d8dad2] transition-colors hover:border-[#171916] hover:bg-[#171916] hover:text-white"
              aria-label="Previous products"
              onClick={() =>
                setCarouselIndex((current) => Math.max(0, current - 1))
              }
            >
              ←
            </button>
            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-[#d8dad2] transition-colors hover:border-[#171916] hover:bg-[#171916] hover:text-white"
              aria-label="Next products"
              onClick={() =>
                setCarouselIndex((current) =>
                  Math.min(Math.max(products.length - 5, 0), current + 1),
                )
              }
            >
              →
            </button>
          </div>
        </div>
        <div className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ transform: `translateX(-${carouselIndex * 25}%)` }}
          >
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="w-[calc(25%-12px)] shrink-0 max-md:w-[calc(50%-8px)] max-sm:w-[calc(50%-4px)]"
              >
                <ProductCard
                  product={item}
                  wishlist={wishlist}
                  onOpen={onOpen}
                  onAdd={onAdd}
                  onToggleWishlist={onToggleWishlist}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
