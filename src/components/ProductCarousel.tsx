import { useRef } from "react";
import type { Product } from "../types";
import { ProductCard } from "./ProductCard";

type ProductCarouselProps = {
  products: Product[];
  wishlist: number[];
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
};

export function ProductCarousel({
  products,
  wishlist,
  onOpenProduct,
  onAddToCart,
  onToggleWishlist,
}: ProductCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    carouselRef.current?.scrollBy({
      left: direction === "right" ? 320 : -320,
      behavior: "smooth",
    });
  };

  return (
    <section className="px-[4.5%] py-20 max-sm:px-4">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
            Everyday Fashion Collection
          </p>
          <h2 className="font-[Manrope] text-[clamp(38px,4vw,56px)] leading-none tracking-[-.05em]">
            Modern essentials
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous products"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#d8dad2] transition-colors hover:border-[#171916] hover:bg-[#171916] hover:text-white"
          >
            ←
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next products"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#d8dad2] transition-colors hover:border-[#171916] hover:bg-[#171916] hover:text-white"
          >
            →
          </button>
        </div>
      </div>

      {products.length > 0 ? (
        <div
          ref={carouselRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[78%] shrink-0 snap-start sm:w-[48%] lg:w-[calc(25%-12px)]"
            >
              <ProductCard
                product={product}
                wishlist={wishlist}
                onOpen={onOpenProduct}
                onAdd={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="py-12 text-sm text-[#777b73]">
          No products available yet.
        </p>
      )}
    </section>
  );
}
