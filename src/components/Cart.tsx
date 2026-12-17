import { useNavigate } from "react-router-dom";
import { useShopping } from "../context/ShoppingContext";

export function Cart() {
  const navigate = useNavigate();

  const { cart, products, persistCart } = useShopping();

  const cartProducts = cart
    .map((id, index) => ({
      id,
      index,
      product: products.find((item) => item.id === id),
    }))
    .filter(
      (
        item,
      ): item is {
        id: number;
        index: number;
        product: (typeof products)[number];
      } => Boolean(item.product),
    );

  const subtotal = cartProducts.reduce(
    (total, item) => total + item.product.price,
    0,
  );

  const removeItem = (index: number) => {
    persistCart(cart.filter((_, itemIndex) => itemIndex !== index));
  };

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

      {cartProducts.length === 0 ? (
        <div className="grid min-h-[300px] place-items-center text-center">
          <div>
            <p className="mb-6 text-[#62665f]">Your bag is currently empty.</p>

            <button
              className="h-[54px] bg-[#171916] px-8 text-[12px] uppercase tracking-[.1em] text-white"
              onClick={() => navigate("/shop")}
            >
              Continue shopping
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-[1fr_340px] gap-16 max-md:grid-cols-1">
          <div>
            {cartProducts.map(({ id, index, product }) => (
              <div
                key={`${id}-${index}`}
                className="grid grid-cols-[120px_1fr_auto] items-center gap-5 border-b border-[#dedfd8] py-5"
              >
                <button onClick={() => navigate(`/product/${product.id}`)}>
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
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit bg-[#ebece5] p-8">
            <h2 className="mb-8 text-[22px]">Order summary</h2>

            <div className="mb-3 flex justify-between text-[13px]">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>

            <div className="mb-6 flex justify-between border-b border-[#ced0c7] pb-6 text-[13px]">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="mb-8 flex justify-between">
              <strong>Total</strong>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>

            <button
              className="h-[54px] w-full bg-[#171916] text-[12px] uppercase tracking-[.1em] text-white"
              onClick={() => navigate("/checkout")}
            >
              Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
