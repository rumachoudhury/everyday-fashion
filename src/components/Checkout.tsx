import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useShopping } from "../context/ShoppingContext";
import type { StoredOrder } from "../types";

export function Checkout() {
  const navigate = useNavigate();

  const { cart, products, user, orders, sessionReady, persistCart, setOrders } =
    useShopping();

  const [submittingOrder, setSubmittingOrder] = useState(false);

  const cartProducts = cart
    .map((id) => products.find((product) => product.id === id))
    .filter((product) => product !== undefined);

  const subtotal = cartProducts.reduce(
    (total, product) => total + product.price,
    0,
  );

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      toast.error("Please sign in before placing your order");
      navigate("/account");
      return;
    }

    if (cart.length === 0) {
      toast.error("Your shopping bag is empty");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const orderData = {
      firstName: String(formData.get("firstName") ?? ""),
      lastName: String(formData.get("lastName") ?? ""),
      email: String(formData.get("email") ?? ""),
      address: String(formData.get("address") ?? ""),
      city: String(formData.get("city") ?? ""),
      postalCode: String(formData.get("postalCode") ?? ""),
      total: subtotal,
      items: cartProducts.map((product) => ({
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity: 1,
      })),
    };

    setSubmittingOrder(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const result = (await response.json()) as StoredOrder | { error: string };

      if (!response.ok || "error" in result) {
        throw new Error(
          "error" in result ? result.error : "Unable to place order",
        );
      }

      //   setOrders((current) => [result, ...current]);
      //   setCart([]);
      setOrders([result, ...orders]);
      persistCart([]);
      await fetch("/api/cart", {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items: [] }),
      });

      form.reset();

      toast.success("Your order has been placed!");
      navigate("/account");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to place order",
      );
    } finally {
      setSubmittingOrder(false);
    }
  };

  return (
    <section className="min-h-[700px] px-[4.5%] py-20 max-sm:px-4">
      <div className="mb-12">
        <p className="mb-3 text-[11px] uppercase tracking-[.18em]">
          {/* Secure checkout */}
          Secure payment
        </p>

        <h1 className="font-[Manrope] text-[clamp(42px,6vw,72px)] leading-none tracking-[-.05em]">
          {/* Checkout */}
          Complete your order
        </h1>
      </div>

      <form
        className="grid grid-cols-[1fr_340px] gap-16 max-md:grid-cols-1"
        onSubmit={submit}
      >
        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            name="firstName"
            placeholder="First name"
          />

          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            name="lastName"
            placeholder="Last name"
          />

          <input
            required
            className="col-span-2 h-14 border-b border-[#bfc2b8] bg-transparent outline-none max-sm:col-span-1"
            type="email"
            name="email"
            defaultValue={user?.email ?? ""}
            placeholder="Email address"
          />

          <input
            required
            className="col-span-2 h-14 border-b border-[#bfc2b8] bg-transparent outline-none max-sm:col-span-1"
            name="address"
            placeholder="Shipping address"
          />

          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            name="city"
            placeholder="City"
          />

          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            name="postalCode"
            placeholder="Postal code"
          />
        </div>

        <aside className="h-fit bg-[#ebece5] p-8">
          <h2 className="mb-6 text-[22px]">Payment summary</h2>

          <div className="mb-3 flex justify-between text-[13px]">
            <span>Items</span>
            <span>{cart.length}</span>
          </div>

          <div className="mb-8 flex justify-between">
            <span>Total</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <button
            className="h-[54px] w-full bg-[#171916] text-[12px] uppercase tracking-[.1em] text-white disabled:opacity-60"
            type="submit"
            disabled={!sessionReady || submittingOrder || cart.length === 0}
          >
            {submittingOrder ? "Saving order..." : "Place demo order"}
          </button>
        </aside>
      </form>
    </section>
  );
}
