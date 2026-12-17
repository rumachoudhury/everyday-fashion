import type { Product } from "../types";

type WishlistProps = {
  wishlist: number[];
  products: Product[];
  onNavigate: (page: string) => void;
  onOpenProduct: (product: Product) => void;
  onPersistWishlist: (productIds: number[]) => void;
};

export function Wishlist({
  wishlist,
  products,
  onNavigate,
  onOpenProduct,
  onPersistWishlist,
}: WishlistProps) {
  return (
    <section className="min-h-[650px] px-[4.5%] py-20 max-sm:px-4">
      <div className="mb-12">
        <p className="mb-3 text-[11px] uppercase tracking-[.18em]">
          Your saved edit
        </p>
        <h1 className="font-[Manrope] text-[clamp(42px,6vw,72px)] leading-none tracking-[-.05em]">
          Wishlist
        </h1>
      </div>
      {wishlist.length === 0 ? (
        <div className="grid min-h-[300px] place-items-center text-center">
          <div>
            <p className="mb-6 text-[#62665f]">
              You haven’t saved any pieces yet.
            </p>
            <button
              className="h-[54px] bg-[#171916] px-8 text-[12px] uppercase tracking-[.1em] text-white"
              onClick={() => onNavigate("shop")}
            >
              Explore the collection
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-x-4 gap-y-10 max-md:grid-cols-2 max-sm:grid-cols-2 max-sm:gap-x-2">
          {wishlist.map((id) => {
            const product = products.find((item) => item.id === id)!;
            return (
              <article key={id}>
                <button
                  className="relative aspect-[4/5] w-full overflow-hidden"
                  onClick={() => onOpenProduct(product)}
                >
                  <img
                    className="h-full object-cover mix-blend-multiply"
                    src={product.image}
                    alt={product.name}
                  />
                </button>
                <div className="flex justify-between pt-3">
                  <button
                    className="text-left"
                    onClick={() => onOpenProduct(product)}
                  >
                    <h3 className="font-medium">{product.name}</h3>
                    <p className="mt-1 text-[12px] text-[#858880]">
                      {product.category}
                    </p>
                  </button>
                  <div className="text-right">
                    <strong>${product.price}</strong>
                    <button
                      className="mt-3 block text-[11px] underline"
                      onClick={() =>
                        onPersistWishlist(
                          wishlist.filter((item) => item !== id),
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
