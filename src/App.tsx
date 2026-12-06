import { useEffect, useMemo, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { Header } from "./components/Header";
import { Icon } from "./components/Icon";
import { ProductCard } from "./components/ProductCard";
import { products as initialProducts } from "./data/products";
import type {
  AccountUser,
  Product,
  ShoppingSession,
  StoredOrder,
} from "./types";
import { ProductPage } from "./components/ProductPage";
import { Hero } from "./components/Hero";

function App() {
  const [category, setCategory] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState("home");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState(initialProducts);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [user, setUser] = useState<AccountUser | null>(null);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [sessionReady, setSessionReady] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [submittingOrder, setSubmittingOrder] = useState(false);

  useEffect(() => {
    fetch("/api/products")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load products");
        return response.json() as Promise<Product[]>;
      })
      .then(setProducts)
      .catch(() => {
        // Keep the bundled catalog available if the API is temporarily offline.
      });

    fetch("/api/session")
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load shopping session");
        const session = (await response.json()) as ShoppingSession;
        setCart(session.cart);
        setWishlist(session.wishlist);
        setUser(session.user);
        setSessionReady(true);
        if (session.user) {
          const orderResponse = await fetch("/api/orders");
          if (orderResponse.ok)
            setOrders((await orderResponse.json()) as StoredOrder[]);
        }
      })
      .catch(() => {
        setSessionReady(true);
        toast.error("Your saved shopping data could not be loaded");
      });
  }, []);

  const persistCart = (items: number[]) => {
    if (!sessionReady) return;
    setCart(items);
    void fetch("/api/cart", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    })
      .then((response) => {
        if (!response.ok) toast.error("Your bag could not be saved");
      })
      .catch(() => toast.error("Your bag could not be saved"));
  };

  const persistWishlist = (productIds: number[]) => {
    if (!sessionReady) return;
    setWishlist(productIds);
    void fetch("/api/wishlist", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productIds }),
    })
      .then((response) => {
        if (!response.ok) toast.error("Your wishlist could not be saved");
      })
      .catch(() => toast.error("Your wishlist could not be saved"));
  };

  const addToCart = (product: Product) => persistCart([...cart, product.id]);

  const toggleWishlist = (product: Product) => {
    persistWishlist(
      wishlist.includes(product.id)
        ? wishlist.filter((id) => id !== product.id)
        : [...wishlist, product.id],
    );
  };

  const submitAccount = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch(
        `/api/auth/${authMode === "register" ? "register" : "login"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.get("email"),
            password: formData.get("password"),
          }),
        },
      );
      const result = (await response.json()) as {
        user?: AccountUser;
        error?: string;
      };
      if (!response.ok || !result.user)
        throw new Error(result.error ?? "Unable to sign in");
      setUser(result.user);
      const orderResponse = await fetch("/api/orders");
      if (orderResponse.ok)
        setOrders((await orderResponse.json()) as StoredOrder[]);
      toast.success(authMode === "register" ? "Account created" : "Signed in");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to sign in");
    }
  };

  const categories = ["All", "Sneakers", "Outerwear", "Accessories"];

  const navigate = (nextPage: string) => {
    setPage(nextPage);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openProduct = (product: Product) => {
    setActiveProduct(product);
    navigate("product");
  };
  const visibleProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          (category === "All" || product.category === category) &&
          product.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [category, products, search],
  );
  const subtotal = cart.reduce(
    (total, id) =>
      total + (products.find((product) => product.id === id)?.price ?? 0),
    0,
  );

  const Footer = () => (
    <footer className="bg-[#171916] px-[4.5%] pt-16 text-[#f7f7f3] max-sm:px-5 max-sm:pt-12">
      <div className="grid grid-cols-[1.5fr_0.55fr_0.55fr_1fr] gap-10 pb-14 max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-9 max-sm:pb-12">
        <div className="max-w-[360px]">
          <button
            className="font-[Manrope] text-[23px] font-semibold tracking-[.18em]"
            onClick={() => navigate("home")}
          >
            EVERYDAY®
          </button>
          <p className="mt-5 max-w-[300px] text-[14px] leading-7 text-[#bfc2b8]">
            Considered objects for everyday living. Designed with purpose, made
            to be lived with.
          </p>
        </div>

        <div>
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#92978d]">
            Explore
          </p>
          <div className="flex flex-col items-start gap-3 text-[13px]">
            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => navigate("shop")}
            >
              Shop all
            </button>
            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => navigate("story")}
            >
              Journal
            </button>
            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => navigate("about")}
            >
              About
            </button>
          </div>
        </div>

        <div>
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#92978d]">
            Account
          </p>
          <div className="flex flex-col items-start gap-3 text-[13px]">
            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => navigate("account")}
            >
              {user ? "My account" : "Sign in"}
            </button>
            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => navigate("wishlist")}
            >
              Wishlist
            </button>
            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => navigate("cart")}
            >
              Shopping bag
            </button>
          </div>
        </div>

        <div className="max-md:col-span-2 max-sm:col-span-1">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.18em] text-[#92978d]">
            The Everyday letter
          </p>
          <h2 className="mb-5 font-[Manrope] text-[25px] tracking-[-.04em]">
            Notes for considered living.
          </h2>
          <form
            className="flex border-b border-[#f7f7f3]/45"
            onSubmit={async (event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const formData = new FormData(form);
              try {
                const response = await fetch("/api/newsletter", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ email: formData.get("email") }),
                });
                const result = (await response.json()) as { error?: string };
                if (!response.ok)
                  throw new Error(result.error ?? "Unable to subscribe");
                form.reset();
                toast.success("You’re on the list");
              } catch (error) {
                toast.error(
                  error instanceof Error
                    ? error.message
                    : "Unable to subscribe",
                );
              }
            }}
          >
            <input
              className="h-12 min-w-0 flex-1 bg-transparent text-[13px] text-white outline-none placeholder:text-[#92978d]"
              type="email"
              name="email"
              required
              aria-label="Footer email address"
              placeholder="Email address"
            />
            <button
              className="px-2 text-[11px] uppercase tracking-[.12em]"
              type="submit"
            >
              Subscribe <span className="ml-2">→</span>
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_auto] items-center border-t border-white/10 py-6 max-sm:grid-cols-1 max-sm:gap-4">
        <p className="text-[11px] text-[#92978d]">
          © {new Date().getFullYear()} Everyday Fashion. All rights reserved.
        </p>
        <div className="flex gap-6 text-[11px] text-[#bfc2b8]">
          <button
            className="transition-opacity hover:opacity-60"
            onClick={() => navigate("contact")}
          >
            Contact
          </button>
          <button
            className="transition-opacity hover:opacity-60"
            onClick={() => navigate("about")}
          >
            Our values
          </button>
        </div>
      </div>
    </footer>
  );

  const Home = () => (
    <>
      <Hero onExplore={() => navigate("shop")} />
      <ShopSection />
      <section className="grid grid-cols-2 px-[4.5%] pb-[120px] max-sm:grid-cols-1 max-sm:gap-3 max-sm:px-4 max-sm:pb-20">
        <button
          className="group relative min-h-[520px] overflow-hidden text-left max-sm:min-h-[430px]"
          onClick={() => navigate("shop")}
        >
          <img
            className="h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1100&q=85"
            alt="Neutral everyday streetwear"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-8 text-white">
            <p className="mb-2 text-[11px] uppercase tracking-[.18em]">
              01 / Daily uniform
            </p>
            <h2 className="font-[Manrope] text-[38px] tracking-[-.04em]">
              Easy essentials
            </h2>
          </div>
        </button>
        <button
          className="group relative min-h-[520px] overflow-hidden text-left max-sm:min-h-[430px]"
          onClick={() => navigate("shop")}
        >
          <img
            className="h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=85"
            alt="Curated seasonal fashion"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-8 text-white">
            <p className="mb-2 text-[11px] uppercase tracking-[.18em]">
              02 / New season
            </p>
            <h2 className="font-[Manrope] text-[38px] tracking-[-.04em]">
              Modern layers
            </h2>
          </div>
        </button>
      </section>
      <section className="mx-[4.5%] mb-[120px] grid min-h-[420px] place-items-center bg-[#ebece5] px-8 text-center max-sm:mx-4 max-sm:mb-20">
        <blockquote className="max-w-[820px]">
          <p className="mb-8 font-[Newsreader] text-[clamp(34px,5vw,64px)] italic leading-[1.05]">
            “Clothes should feel considered, not complicated.”
          </p>
          <footer className="border-0 text-[11px] uppercase tracking-[.18em]">
            Everyday Fashion — Design principle 03
          </footer>
        </blockquote>
      </section>
      <section className="mb-[120px] grid min-h-[360px] grid-cols-2 items-center bg-[#171916] px-[8%] text-white max-md:px-[6%] max-sm:mb-20 max-sm:grid-cols-1 max-sm:gap-8 max-sm:px-6 max-sm:py-16">
        <div>
          <p className="mb-4 text-[11px] uppercase tracking-[.18em] text-[#bfc2b8]">
            The Everyday letter
          </p>
          <h2 className="font-[Manrope] text-[clamp(38px,5vw,58px)] leading-none tracking-[-.05em]">
            Notes on style,
            <br />
            delivered monthly.
          </h2>
        </div>
        <form
          className="flex border-b border-white/50"
          onSubmit={async (event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const formData = new FormData(form);
            try {
              const response = await fetch("/api/newsletter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: formData.get("email") }),
              });
              const result = (await response.json()) as { error?: string };
              if (!response.ok)
                throw new Error(result.error ?? "Unable to subscribe");
              form.reset();
              toast.success("You’re on the list");
            } catch (error) {
              toast.error(
                error instanceof Error ? error.message : "Unable to subscribe",
              );
            }
          }}
        >
          <input
            className="h-14 flex-1 bg-transparent text-white outline-none placeholder:text-white/60"
            type="email"
            name="email"
            required
            placeholder="Email address"
            aria-label="Email address"
          />
          <button
            className="px-4 text-[12px] uppercase tracking-[.12em]"
            type="submit"
          >
            Subscribe <span className="ml-3">→</span>
          </button>
        </form>
      </section>
    </>
  );

  const ShopSection = () => (
    <section className="px-[4.5%] pb-[120px] pt-[110px] max-sm:px-4 max-sm:pb-20 max-sm:pt-20">
      <div className="mb-[42px] flex items-end justify-between max-sm:flex-col max-sm:items-start max-sm:gap-7">
        <div>
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.19em]">
            The collection
          </p>
          <h2 className="m-0 font-[Manrope] text-[clamp(38px,4vw,56px)] leading-none font-medium tracking-[-.05em]">
            Modern essentials
          </h2>
        </div>
        <div className="flex gap-1.5 max-sm:w-full max-sm:overflow-x-auto">
          {categories.map((item) => (
            <button
              key={item}
              className={`h-[38px] whitespace-nowrap rounded-full border px-4 text-[12px] ${
                category === item
                  ? "border-[#171916] bg-[#171916] text-white"
                  : "border-[#d8dad2]"
              }`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-x-4 gap-y-11 max-md:grid-cols-2 max-sm:grid-cols-2 max-sm:gap-x-2">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            wishlist={wishlist}
            onOpen={openProduct}
            onAdd={addToCart}
            onToggleWishlist={toggleWishlist}
          />
        ))}
      </div>
    </section>
  );

  const Story = () => (
    <section className="mx-[4.5%] my-[120px] grid min-h-[560px] grid-cols-[58%_42%] bg-[#dfe2d7] max-md:grid-cols-[52%_48%] max-sm:mx-4 max-sm:my-20 max-sm:grid-cols-1">
      <div className="min-h-[560px] max-sm:min-h-[420px]">
        <img
          className="h-full object-cover"
          src="https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1100&q=85"
          alt="Minimal clothing in a studio"
        />
      </div>
      <div className="flex flex-col items-start justify-center p-[12%] max-sm:min-h-[420px] max-sm:px-7">
        <p className="mb-[22px] text-[11px] font-semibold uppercase tracking-[.19em]">
          Our approach
        </p>
        <h1 className="mb-6 font-[Manrope] text-[clamp(44px,5vw,68px)] leading-none font-medium tracking-[-.06em]">
          Fewer things.
          <br />
          <em className="font-[Newsreader]">More meaning.</em>
        </h1>
        <p className="max-w-[380px] leading-[1.7] text-[#62665f]">
          We design with intention: considered silhouettes, honest materials,
          and details that reveal themselves over time.
        </p>
        <button
          className="mt-6 flex items-center gap-7 text-[12px] uppercase tracking-[.08em]"
          onClick={() => navigate("shop")}
        >
          Read our story <Icon name="arrow" />
        </button>
      </div>
    </section>
  );

  const Cart = () => (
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
              onClick={() => navigate("shop")}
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
                  <button onClick={() => openProduct(product)}>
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
                        persistCart(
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
              onClick={() => navigate("checkout")}
            >
              Checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );

  const About = () => (
    <>
      <section className="grid min-h-[620px] grid-cols-[55%_45%] bg-[#ebece5] max-md:grid-cols-1">
        <div className="flex flex-col justify-center px-[10%] py-20 max-sm:px-6">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[.18em]">
            Since 2026
          </p>
          <h1 className="font-[Manrope] text-[clamp(48px,7vw,88px)] leading-[.95] font-medium tracking-[-.06em]">
            Less noise.
            <br />
            <em className="font-[Newsreader]">More meaning.</em>
          </h1>
          <p className="mt-8 max-w-[480px] text-[17px] leading-8 text-[#62665f]">
            Everyday Fashion creates considered pieces for real life. We focus
            on thoughtful proportions, tactile materials, and a restrained
            palette that feels current without chasing trends.
          </p>
        </div>
        <img
          className="h-full min-h-[620px] object-cover max-md:min-h-[480px] max-sm:min-h-[420px]"
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
          alt="Everyday Fashion studio and showroom"
        />
      </section>
      <section className="grid grid-cols-3 gap-px bg-[#dedfd8] px-[4.5%] py-[120px] max-md:grid-cols-1">
        {[
          [
            "01",
            "Considered design",
            "Every piece begins with purpose: comfort, utility, and a form that works beyond seasons.",
          ],
          [
            "02",
            "Honest materials",
            "We choose materials for how they feel, wear, and age—favoring quality over excess.",
          ],
          [
            "03",
            "Smaller footprint",
            "We make in limited quantities and prioritize longevity, repair, and reduced waste.",
          ],
        ].map(([number, title, copy]) => (
          <div key={number} className="min-h-[280px] bg-[#f7f7f3] p-10">
            <p className="mb-16 text-[11px]">{number}</p>
            <h2 className="mb-4 text-[24px] tracking-[-.03em]">{title}</h2>
            <p className="max-w-[300px] leading-7 text-[#62665f]">{copy}</p>
          </div>
        ))}
      </section>
    </>
  );

  const Contact = () => (
    <section className="grid min-h-[720px] grid-cols-[42%_58%] bg-[#f7f7f3] max-md:grid-cols-1">
      <div className="bg-[#dfe2d7] px-[10%] py-20 max-sm:px-6">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[.18em]">
          Contact
        </p>
        <h1 className="font-[Manrope] text-[clamp(48px,6vw,76px)] leading-none tracking-[-.06em]">
          Let’s talk.
        </h1>
        <p className="mt-8 max-w-[360px] leading-7 text-[#62665f]">
          Questions about an order, sizing, or collaboration? Our studio team
          usually replies within two business days.
        </p>
        <div className="mt-16 space-y-5 text-[13px]">
          <p>hello@everyday-fashion.com</p>
          <p>+1 212 555 0148</p>
          <p>Brooklyn, New York</p>
        </div>
      </div>
      <form
        className="flex flex-col justify-center px-[10%] py-16 max-sm:px-6"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const formData = new FormData(form);
          try {
            const response = await fetch("/api/contact", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name: formData.get("name"),
                email: formData.get("email"),
                topic: formData.get("topic"),
                message: formData.get("message"),
              }),
            });
            const result = (await response.json()) as { error?: string };
            if (!response.ok)
              throw new Error(result.error ?? "Unable to send message");
            form.reset();
            toast.success("Your message has been received");
          } catch (error) {
            toast.error(
              error instanceof Error ? error.message : "Unable to send message",
            );
          }
        }}
      >
        <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            name="name"
            placeholder="Name"
          />
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            type="email"
            name="email"
            placeholder="Email"
          />
          <select
            className="col-span-2 h-14 border-b border-[#bfc2b8] bg-transparent outline-none max-sm:col-span-1"
            required
            defaultValue=""
            name="topic"
          >
            <option value="" disabled>
              How can we help?
            </option>
            <option>Order support</option>
            <option>Product question</option>
            <option>Press or collaboration</option>
            <option>Other</option>
          </select>
          <textarea
            required
            name="message"
            className="col-span-2 min-h-36 resize-none border-b border-[#bfc2b8] bg-transparent pt-5 outline-none max-sm:col-span-1"
            placeholder="Message"
          />
        </div>
        <button
          className="mt-8 h-[54px] w-full max-w-[220px] bg-[#171916] text-[12px] uppercase tracking-[.1em] text-white"
          type="submit"
        >
          Send message
        </button>
      </form>
    </section>
  );

  const Checkout = () => (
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
        onSubmit={async (event) => {
          event.preventDefault();
          setSubmittingOrder(true);
          const form = event.currentTarget;
          const formData = new FormData(form);
          try {
            const response = await fetch("/api/orders", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(Object.fromEntries(formData)),
            });
            const result = (await response.json()) as {
              id?: string;
              error?: string;
            };
            if (!response.ok || !result.id)
              throw new Error(result.error ?? "Unable to place order");
            setCart([]);
            form.reset();
            toast.success("Demo order saved. Payment was not processed.");
            if (user) {
              const ordersResponse = await fetch("/api/orders");
              if (ordersResponse.ok)
                setOrders((await ordersResponse.json()) as StoredOrder[]);
            }
            navigate("account");
          } catch (error) {
            toast.error(
              error instanceof Error ? error.message : "Unable to place order",
            );
          } finally {
            setSubmittingOrder(false);
          }
        }}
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
            disabled={!sessionReady || submittingOrder || cart.length === 0}
          >
            {submittingOrder ? "Saving order..." : "Place demo order"}
          </button>
        </aside>
      </form>
    </section>
  );

  const Wishlist = () => (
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
              onClick={() => navigate("shop")}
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
                  onClick={() => openProduct(product)}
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
                    onClick={() => openProduct(product)}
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
                        persistWishlist(wishlist.filter((item) => item !== id))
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

  const Account = () => (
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
              onClick={() => navigate("wishlist")}
            >
              <span className="mb-8 block text-[11px]">01</span>
              <strong>Wishlist</strong>
              <p className="mt-2 text-[13px] text-[#858880]">
                {wishlist.length} saved pieces
              </p>
            </button>
            <button
              className="min-h-36 border border-[#dedfd8] p-6 text-left"
              onClick={() => navigate("cart")}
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
            onClick={async () => {
              await fetch("/api/auth/logout", { method: "POST" });
              setUser(null);
              setOrders([]);
              toast.success("Signed out");
            }}
          >
            Sign out
          </button>
        </div>
      ) : (
        <form
          className="flex flex-col justify-center px-[10%] py-16 max-sm:px-6"
          onSubmit={submitAccount}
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
            className="mt-8 h-[54px] max-w-[220px] bg-[#171916] text-[12px] uppercase tracking-[.1em] text-white"
            type="submit"
          >
            {authMode === "register" ? "Create account" : "Sign in"}
          </button>
          <button
            className="mt-5 self-start text-[12px] underline"
            type="button"
            onClick={() =>
              setAuthMode((mode) => (mode === "login" ? "register" : "login"))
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

  return (
    <div className="min-h-screen overflow-hidden text-[#171916]">
      <Header
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        signedIn={Boolean(user)}
        menuOpen={menuOpen}
        searchOpen={searchOpen}
        search={search}
        onNavigate={navigate}
        onMenuOpen={() => setMenuOpen(true)}
        onMenuClose={() => setMenuOpen(false)}
        onSearchToggle={() => setSearchOpen((open) => !open)}
        onSearchClose={() => setSearchOpen(false)}
        onSearchChange={setSearch}
      />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2400,
          style: {
            borderRadius: "0",
            background: "#171916",
            color: "#F7F7F3",
            fontSize: "13px",
            padding: "14px 18px",
          },
        }}
      />
      <main className="page-enter">
        {page === "home" && <Home />}
        {page === "shop" && <ShopSection />}
        {page === "story" && <Story />}
        {page === "about" && <About />}
        {page === "contact" && <Contact />}
        {page === "product" && activeProduct && (
          <ProductPage
            product={activeProduct}
            products={products}
            wishlist={wishlist}
            onBack={() => navigate("shop")}
            onOpen={openProduct}
            onAdd={addToCart}
            onToggleWishlist={toggleWishlist}
          />
        )}
        {page === "cart" && <Cart />}
        {page === "checkout" && <Checkout />}
        {page === "wishlist" && <Wishlist />}
        {page === "account" && <Account />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
