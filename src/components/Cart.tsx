import type { Product } from "../types";

type CartProps = {
  cart: number[];
  products: Product[];
  subtotal: number;
  onNavigate: (page: string) => void;
  onOpenProduct: (product: Product) => void;
  onPersistCart: (items: number[]) => void;
};

export function Cart({
  cart,
  products,
  subtotal,
  onNavigate,
  onOpenProduct,
  onPersistCart,
}: CartProps) {
  return (
    <section className="min-h-[650px] px-[4.5%] py-20 max-sm:px-4">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="mb-3 text-[11px] uppercase tracking-[.18em]">
            Your selection
          </p>
          <h1 className="font-[Manrope] text-[clamp(42px,6vw,72px)] leading-none tracking-[-.05em]">
            Shopping bag
          </h1>
        </div>
        <span className="text-[13px]">{cart.length} items</span>
      </div>
      {cart.length === 0 ? (
        <div className="grid min-h-[300px] place-items-center text-center">
          <div>
            <p className="mb-6 text-[#62665f]">Your bag is currently empty.</p>
            <button
              className="h-[54px] bg-[#171916] px-8 text-[12px] uppercase tracking-[.1em] text-white"
              onClick={() => onNavigate("shop")}
            >
              Continue shopping
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-[1fr_340px] gap-16 max-md:grid-cols-1">
          <div>
            {cart.map((id, index) => {
              const product = products.find((item) => item.id === id)!;
              return (
                <div
                  key={`${id}-${index}`}
                  className="grid grid-cols-[120px_1fr_auto] items-center gap-5 border-b border-[#dedfd8] py-5"
                >
                  <button onClick={() => onOpenProduct(product)}>
                    <img
                      className="h-[140px] w-[120px] object-cover"
                      src={product.image}
                      alt={product.name}
                    />
                  </button>
                  <div>
                    <h3 className="font-medium">{product.name}</h3>
                    <p className="mt-1 text-[12px] text-[#858880]">
                      {product.category}
                    </p>
                  </div>
                  <div className="text-right">
                    <strong>${product.price}</strong>
                    <button
                      className="mt-3 block text-[11px] underline"
                      onClick={() =>
                        onPersistCart(
                          cart.filter((_, itemIndex) => itemIndex !== index),
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <aside className="h-fit bg-[#ebece5] p-8">
            <h2 className="mb-8 text-[22px]">Order summary</h2>
            <div className="mb-3 flex justify-between text-[13px]">
              <span>Subtotal</span>
              <strong>${subtotal}</strong>
            </div>
            <div className="mb-6 flex justify-between border-b border-[#ced0c7] pb-6 text-[13px]">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="mb-8 flex justify-between">
              <strong>Total</strong>
              <strong>${subtotal}</strong>
            </div>
            <button
              className="h-[54px] w-full bg-[#171916] text-[12px] uppercase tracking-[.1em] text-white"
              onClick={() => onNavigate("checkout")}
            >
              Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
