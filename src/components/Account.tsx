import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useShopping } from "../context/ShoppingContext";

type AuthMode = "login" | "register";

export function Account() {
  const navigate = useNavigate();

  const { user, cart, wishlist, orders, setUser } = useShopping();

  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    setSubmitting(true);

    try {
      const response = await fetch(
        authMode === "register" ? "/api/auth/register" : "/api/auth/login",
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to sign in");
      }

      setUser(result.user ?? result);
      toast.success(
        authMode === "register"
          ? "Account created successfully!"
          : "Welcome back!",
      );
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Unable to sign out");
      }

      setUser(null);
      toast.success("You have signed out.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to sign out",
      );
    }
  };

  return (
    <section className="grid min-h-[650px] grid-cols-[42%_58%] bg-[#f7f7f3] max-md:grid-cols-1">
      <div className="flex flex-col justify-center bg-[#dfe2d7] px-[10%] py-16">
        <p className="mb-4 text-[11px] uppercase tracking-[.18em]">
          Everyday account
        </p>

        <h1 className="font-[Manrope] text-[clamp(42px,6vw,72px)] leading-none tracking-[-.06em]">
          {user ? "Welcome back." : "Welcome."}
        </h1>

        <p className="mt-6 max-w-[360px] leading-7 text-[#62665f]">
          {user
            ? "Manage your saved pieces, orders, and personal details."
            : "Sign in to view orders, save favorites, and make checkout faster."}
        </p>
      </div>

      {user ? (
        <div className="flex flex-col justify-center px-[10%] py-16 max-sm:px-6">
          <p className="mb-6 text-[13px] text-[#777b73]">{user.email}</p>

          <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
            <button
              className="min-h-36 border border-[#dedfd8] p-6 text-left"
              onClick={() => navigate("/wishlist")}
            >
              <span className="mb-8 block text-[11px]">01</span>
              <strong>Wishlist</strong>
              <p className="mt-2 text-[13px] text-[#858880]">
                {wishlist.length} saved pieces
              </p>
            </button>

            <button
              className="min-h-36 border border-[#dedfd8] p-6 text-left"
              onClick={() => navigate("/cart")}
            >
              <span className="mb-8 block text-[11px]">02</span>
              <strong>Shopping bag</strong>
              <p className="mt-2 text-[13px] text-[#858880]">
                {cart.length} items
              </p>
            </button>
          </div>

          <div className="mt-10 border-t border-[#dedfd8] pt-8">
            <h2 className="mb-5 font-[Manrope] text-[24px]">Your orders</h2>

            {orders.length === 0 ? (
              <p className="text-[13px] text-[#777b73]">No orders yet.</p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <article
                    key={order.id}
                    className="border-b border-[#dedfd8] pb-4"
                  >
                    <div className="flex justify-between gap-4 text-[13px]">
                      <strong>Order {order.id.slice(0, 8)}</strong>
                      <span>${order.total.toFixed(2)}</span>
                    </div>

                    <p className="mt-2 text-[12px] text-[#777b73]">
                      {new Date(order.createdAt).toLocaleDateString()} · Demo
                      order · Payment not processed
                    </p>

                    <p className="mt-2 text-[12px] text-[#62665f]">
                      {order.items
                        .map((item) => `${item.productName} × ${item.quantity}`)
                        .join(", ")}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          <button
            className="mt-8 self-start text-[12px] underline"
            onClick={handleSignOut}
          >
            Sign out
          </button>
        </div>
      ) : (
        <form
          className="flex flex-col justify-center px-[10%] py-16 max-sm:px-6"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-5">
            <input
              required
              className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
              type="email"
              name="email"
              placeholder="Email address"
            />

            <input
              required
              className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
              type="password"
              name="password"
              minLength={authMode === "register" ? 8 : 1}
              placeholder="Password"
            />
          </div>

          <button
            className="mt-8 h-[54px] max-w-[220px] bg-[#171916] text-[12px] uppercase tracking-[.1em] text-white disabled:opacity-60"
            type="submit"
            disabled={submitting}
          >
            {submitting
              ? "Please wait..."
              : authMode === "register"
                ? "Create account"
                : "Sign in"}
          </button>

          <button
            className="mt-5 self-start text-[12px] underline"
            type="button"
            onClick={() =>
              setAuthMode(authMode === "login" ? "register" : "login")
            }
          >
            {authMode === "register"
              ? "Already have an account? Sign in"
              : "New here? Create an account"}
          </button>
        </form>
      )}
    </section>
  );
}
