import type { AccountUser } from "../types";

type CheckoutProps = {
  subtotal: number;
  cartCount: number;
  sessionReady: boolean;
  submittingOrder: boolean;
  user: AccountUser | null;
  onSubmitOrder: (formData: FormData) => Promise<boolean>;
  onNavigate: (page: string) => void;
};

export function Checkout({
  subtotal,
  cartCount,
  sessionReady,
  submittingOrder,
  user,
  onSubmitOrder,
  onNavigate,
}: CheckoutProps) {
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const placed = await onSubmitOrder(formData);
    if (placed) {
      form.reset();
      onNavigate("account");
    }
  };

  return (
    <section className="min-h-[700px] px-[4.5%] py-20 max-sm:px-4">
      <div className="mb-12">
        <p className="mb-3 text-[11px] uppercase tracking-[.18em]">
          Secure checkout
        </p>
        <h1 className="font-[Manrope] text-[clamp(42px,6vw,72px)] leading-none tracking-[-.05em]">
          Checkout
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
          <div className="mb-8 flex justify-between">
            <span>Total</span>
            <strong>${subtotal}</strong>
          </div>
          <button
            className="h-[54px] w-full bg-[#171916] text-[12px] uppercase tracking-[.1em] text-white disabled:opacity-60"
            type="submit"
            disabled={!sessionReady || submittingOrder || cartCount === 0}
          >
            {submittingOrder ? "Saving order..." : "Place demo order"}
          </button>
        </aside>
      </form>
    </section>
  );
}
