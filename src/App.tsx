import { useEffect, useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  color: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Aero Runner",
    category: "Sneakers",
    price: 148,
    badge: "Best seller",
    color: "#d8dfd7",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 2,
    name: "Studio Carryall",
    category: "Accessories",
    price: 112,
    color: "#d9d2c7",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 3,
    name: "Essential Wool",
    category: "Outerwear",
    price: 220,
    badge: "New",
    color: "#c9c1b6",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 4,
    name: "Form 01 Watch",
    category: "Accessories",
    price: 185,
    color: "#d1d3d0",
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 5,
    name: "Court Low",
    category: "Sneakers",
    price: 132,
    color: "#deddd5",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    name: "Moss Field Bag",
    category: "Accessories",
    price: 96,
    badge: "Limited",
    color: "#bfc7b8",
    image:
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=85",
  },
];

const Icon = ({
  name,
  size = 20,
}: {
  name:
    | "search"
    | "bag"
    | "arrow"
    | "heart"
    | "menu"
    | "close"
    | "minus"
    | "plus";
  size?: number;
}) => {
  const paths = {
    search: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    minus: <path d="M5 12h14" />,
    plus: <path d="M12 5v14M5 12h14" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
};

function App() {
  const [category, setCategory] = useState("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [page, setPage] = useState("home");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<number[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem("everyday-wishlist") ?? "[]",
      ) as number[];
    } catch {
      return [];
    }
  });
  const [signedIn, setSignedIn] = useState(false);
  const [toast, setToast] = useState("");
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
    [category, search],
  );
  const subtotal = cart.reduce(
    (total, id) =>
      total + (products.find((product) => product.id === id)?.price ?? 0),
    0,
  );

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };

  const Header = () => (
    <header className="relative z-30 grid h-[82px] grid-cols-[1fr_auto_1fr] items-center border-b border-[#dedfd8] bg-[#f7f7f3] px-[4.5%] max-md:h-[68px] max-md:px-4">
      <button
        className="grid h-10 w-10 place-items-center md:hidden"
        aria-label="Open menu"
        onClick={() => setMenuOpen(true)}
      >
        <Icon name="menu" />
      </button>
      <button
        className="col-start-2 font-[Manrope] text-[21px] font-semibold tracking-[.18em]"
        onClick={() => navigate("home")}
      >
        EVERYDAY<span className="align-top text-[8px]">®</span>
      </button>
      <nav
        className={`fixed inset-y-0 left-0 z-50 flex w-[86%] flex-col gap-7 bg-[#f7f7f3] px-9 pt-24 shadow-2xl transition-transform duration-300 md:static md:z-auto md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0 md:shadow-none ${menuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        aria-label="Main navigation"
      >
        <button
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center md:hidden"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        >
          <Icon name="close" />
        </button>
        <button
          className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
          onClick={() => navigate("shop")}
        >
          New arrivals
        </button>
        <button
          className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
          onClick={() => navigate("shop")}
        >
          Shop
        </button>
        <button
          className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
          onClick={() => navigate("story")}
        >
          Journal
        </button>
        <button
          className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
          onClick={() => navigate("about")}
        >
          About
        </button>
        <button
          className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
          onClick={() => navigate("contact")}
        >
          Contact
        </button>
      </nav>
      <div className="col-start-3 flex items-center justify-self-end gap-1">
        <button
          className="grid h-10 w-10 place-items-center"
          aria-label="Search"
          onClick={() => setSearchOpen((open) => !open)}
        >
          <Icon name="search" />
        </button>
        <button
          className="relative grid h-10 w-10 place-items-center"
          aria-label={`Wishlist with ${wishlist.length} items`}
          onClick={() => navigate("wishlist")}
        >
          <Icon name="heart" size={19} />
          {wishlist.length > 0 && (
            <span className="absolute right-0 top-0 grid h-[16px] w-[16px] place-items-center rounded-full bg-[#171916] text-[9px] text-white">
              {wishlist.length}
            </span>
          )}
        </button>
        <button
          className="grid h-10 w-10 place-items-center text-[11px] uppercase tracking-[.08em]"
          aria-label="Account"
          onClick={() => navigate("account")}
        >
          {signedIn ? "AC" : "ME"}
        </button>
        <button
          className="flex h-10 items-center gap-1.5"
          aria-label={`Shopping bag with ${cart.length} items`}
          onClick={() => navigate("cart")}
        >
          <Icon name="bag" />
          <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#171916] text-[10px] text-white">
            {cart.length}
          </span>
        </button>
      </div>
      {searchOpen && (
        <div className="absolute z-20 flex h-[68px] w-full items-center gap-3 border-b border-[#dedfd8] bg-white px-[4.5%]">
          <Icon name="search" />
          <input
            autoFocus
            className="flex-1 border-0 outline-0"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search the collection"
            aria-label="Search products"
          />
          <button
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <Icon name="close" />
          </button>
        </div>
      )}
    </header>
  );

  const Footer = () => (
    <footer className="grid min-h-[230px] grid-cols-3 items-center border-t border-[#dedfd8] px-[4.5%] max-sm:min-h-[280px] max-sm:grid-cols-1 max-sm:justify-items-center max-sm:gap-3 max-sm:px-4 max-sm:py-10">
      <button
        className="font-[Manrope] text-[21px] font-semibold tracking-[.18em]"
        onClick={() => navigate("home")}
      >
        EVERYDAY®
      </button>
      <p className="text-center text-[13px] text-[#777b73]">
        Objects for considered living.
      </p>
      <div className="flex justify-self-end gap-5 max-sm:justify-self-center">
        <button className="text-[12px]" onClick={() => navigate("story")}>
          Journal
        </button>
        <button className="text-[12px]" onClick={() => navigate("about")}>
          About
        </button>
        <button className="text-[12px]" onClick={() => navigate("contact")}>
          Contact
        </button>
      </div>
    </footer>
  );

  const Home = () => (
    <>
      <section className="grid min-h-[660px] grid-cols-[42%_58%] bg-[#ebece5] max-md:min-h-[560px] max-md:grid-cols-2 max-sm:flex max-sm:flex-col-reverse">
        <div className="flex flex-col items-start justify-center px-[11%] py-[70px] max-md:px-[10%] max-sm:min-h-[440px] max-sm:px-6">
          <p className="mb-[22px] text-[11px] font-semibold uppercase tracking-[.19em]">
            Spring / Summer 2026
          </p>
          <h1 className="m-0 font-[Manrope] text-[clamp(58px,6vw,92px)] leading-[.93] font-medium tracking-[-.065em] max-md:text-[clamp(48px,8vw,72px)] max-sm:text-[54px]">
            Designed for
            <br />
            the <em className="font-[Newsreader]">everyday.</em>
          </h1>
          <p className="my-[30px] max-w-[420px] text-[16px] leading-[1.65] text-[#62665f] max-sm:my-6">
            Purposeful essentials with a quiet point of view. Made to move,
            built to last.
          </p>
          <button
            className="flex h-[54px] items-center gap-[38px] bg-[#171916] px-6 text-[13px] uppercase tracking-[.08em] text-white transition-all hover:gap-12"
            onClick={() => navigate("shop")}
          >
            Explore collection <Icon name="arrow" />
          </button>
        </div>
        <div className="relative min-h-[660px] max-md:min-h-[560px] max-sm:min-h-[460px]">
          <img
            className="h-full object-cover object-[center_35%]"
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=90"
            alt="Model wearing the seasonal collection"
          />
          <div className="absolute bottom-6 right-7 flex h-[92px] w-[210px] items-center gap-[18px] bg-[rgba(247,247,243,.94)] p-[18px] max-sm:bottom-3.5 max-sm:right-3.5 max-sm:h-[82px] max-sm:w-[190px]">
            <span className="self-start text-[11px]">01</span>
            <p className="m-0 text-[13px] leading-[1.5]">
              Soft structure
              <br />
              for warmer days
            </p>
          </div>
        </div>
      </section>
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
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            className="h-14 flex-1 bg-transparent text-white outline-none placeholder:text-white/60"
            type="email"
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
              className={`h-[38px] whitespace-nowrap rounded-full border px-4 text-[12px] ${category === item ? "border-[#171916] bg-[#171916] text-white" : "border-[#d8dad2]"}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-x-4 gap-y-11 max-md:grid-cols-2 max-sm:grid-cols-2 max-sm:gap-x-2">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );

  const ProductCard = ({ product }: { product: Product }) => (
    <article key={product.id} className="group">
      <button
        className="relative aspect-[4/5] w-full overflow-hidden text-left"
        style={{ backgroundColor: product.color }}
        onClick={() => openProduct(product)}
      >
        {product.badge && (
          <span className="absolute left-3 top-3 z-10 grid h-[25px] place-items-center bg-[#f7f7f3] px-2.5 text-[10px] uppercase tracking-[.08em]">
            {product.badge}
          </span>
        )}
        <img
          className="h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.025]"
          src={product.image}
          alt={product.name}
        />
      </button>
      <div className="flex justify-between pt-3.5">
        <button className="text-left" onClick={() => openProduct(product)}>
          <h3 className="mb-1 text-[15px] font-medium">{product.name}</h3>
          <p className="m-0 text-[12px] text-[#858880]">{product.category}</p>
        </button>
        <div className="text-right">
          <strong className="block text-[14px] font-medium">
            ${product.price}
          </strong>
          <button
            className="mt-2 text-[11px] underline"
            onClick={() => setCart((current) => [...current, product.id])}
          >
            Add
          </button>
          <button
            className="mt-1 text-[11px] underline"
            onClick={() => {
              const isSaved = wishlist.includes(product.id);
              setWishlist((current) =>
                isSaved
                  ? current.filter((id) => id !== product.id)
                  : [...current, product.id],
              );
              showToast(
                isSaved ? "Removed from wishlist" : `${product.name} saved`,
              );
            }}
          >
            {wishlist.includes(product.id) ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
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
          Better made.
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

  const ProductPage = () =>
    activeProduct && (
      <section className="grid min-h-[720px] grid-cols-2 bg-[#f7f7f3] max-md:grid-cols-1">
        <div className="min-h-[720px] bg-[#dfe2d7] max-md:min-h-[520px] max-sm:min-h-[430px]">
          <img
            className="h-full object-cover mix-blend-multiply"
            src={activeProduct.image}
            alt={activeProduct.name}
          />
        </div>
        <div className="flex flex-col justify-center px-[12%] py-16 max-sm:px-6">
          <button
            className="mb-10 self-start text-[11px] uppercase tracking-[.12em] underline"
            onClick={() => navigate("shop")}
          >
            ← Back to shop
          </button>
          <p className="mb-3 text-[11px] uppercase tracking-[.18em]">
            {activeProduct.category}
          </p>
          <h1 className="font-[Manrope] text-[clamp(42px,5vw,72px)] leading-none tracking-[-.05em]">
            {activeProduct.name}
          </h1>
          <p className="mt-6 max-w-[440px] leading-7 text-[#62665f]">
            Designed for everyday movement, with considered proportions and
            enduring materials.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <strong className="text-[20px]">${activeProduct.price}</strong>
            <button
              className="h-[54px] flex-1 max-w-[260px] border border-[#171916] px-6 text-[12px] uppercase tracking-[.1em] text-[#171916]"
              onClick={() =>
                setWishlist((current) =>
                  current.includes(activeProduct.id)
                    ? current.filter((id) => id !== activeProduct.id)
                    : [...current, activeProduct.id],
                )
              }
            >
              {wishlist.includes(activeProduct.id)
                ? "Remove from wishlist"
                : "Add to wishlist"}
            </button>
            <button
              className="h-[54px] flex-1 max-w-[260px] bg-[#171916] px-6 text-[12px] uppercase tracking-[.1em] text-white"
              onClick={() =>
                setCart((current) => [...current, activeProduct.id])
              }
            >
              Add to bag
            </button>
          </div>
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
                        setCart((current) =>
                          current.filter((_, itemIndex) => itemIndex !== index),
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
        onSubmit={(event) => {
          event.preventDefault();
          alert("Thank you. Our team will be in touch soon.");
        }}
      >
        <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            placeholder="Name"
          />
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            type="email"
            placeholder="Email"
          />
          <select
            className="col-span-2 h-14 border-b border-[#bfc2b8] bg-transparent outline-none max-sm:col-span-1"
            required
            defaultValue=""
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
        onSubmit={(event) => {
          event.preventDefault();
          alert("Demo checkout complete");
        }}
      >
        <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            placeholder="First name"
          />
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            placeholder="Last name"
          />
          <input
            required
            className="col-span-2 h-14 border-b border-[#bfc2b8] bg-transparent outline-none max-sm:col-span-1"
            type="email"
            placeholder="Email address"
          />
          <input
            required
            className="col-span-2 h-14 border-b border-[#bfc2b8] bg-transparent outline-none max-sm:col-span-1"
            placeholder="Shipping address"
          />
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            placeholder="City"
          />
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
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
            className="h-[54px] w-full bg-[#171916] text-[12px] uppercase tracking-[.1em] text-white"
            type="submit"
          >
            Place order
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
                        setWishlist((current) =>
                          current.filter((item) => item !== id),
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

  const Account = () => (
    <section className="grid min-h-[650px] grid-cols-[42%_58%] bg-[#f7f7f3] max-md:grid-cols-1">
      <div className="flex flex-col justify-center bg-[#dfe2d7] px-[10%] py-16">
        <p className="mb-4 text-[11px] uppercase tracking-[.18em]">
          Everyday account
        </p>
        <h1 className="font-[Manrope] text-[clamp(42px,6vw,72px)] leading-none tracking-[-.06em]">
          {signedIn ? "Welcome back." : "Welcome."}
        </h1>
        <p className="mt-6 max-w-[360px] leading-7 text-[#62665f]">
          {signedIn
            ? "Manage your saved pieces, orders, and personal details."
            : "Sign in to view orders, save favorites, and make checkout faster."}
        </p>
      </div>
      {signedIn ? (
        <div className="flex flex-col justify-center px-[10%] py-16 max-sm:px-6">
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
          <button
            className="mt-8 self-start text-[12px] underline"
            onClick={() => setSignedIn(false)}
          >
            Sign out
          </button>
        </div>
      ) : (
        <form
          className="flex flex-col justify-center px-[10%] py-16 max-sm:px-6"
          onSubmit={(event) => {
            event.preventDefault();
            setSignedIn(true);
          }}
        >
          <div className="grid gap-5">
            <input
              required
              className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
              type="email"
              placeholder="Email address"
            />
            <input
              required
              className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
              type="password"
              placeholder="Password"
            />
          </div>
          <button
            className="mt-8 h-[54px] max-w-[220px] bg-[#171916] text-[12px] uppercase tracking-[.1em] text-white"
            type="submit"
          >
            Sign in
          </button>
        </form>
      )}
    </section>
  );

  useEffect(() => {
    localStorage.setItem("everyday-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  return (
    <div className="min-h-screen overflow-hidden text-[#171916]">
      <Header />
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[100] flex items-center gap-3 bg-[#171916] px-5 py-4 text-[13px] text-white shadow-2xl max-sm:right-4 max-sm:bottom-4"
        >
          <span className="grid h-6 w-6 place-items-center rounded-full border border-white/40 text-[12px]">
            ✓
          </span>
          <span>{toast}</span>
        </div>
      )}
      <main>
        {page === "home" && <Home />}
        {page === "shop" && <ShopSection />}
        {page === "story" && <Story />}
        {page === "about" && <About />}
        {page === "contact" && <Contact />}
        {page === "product" && <ProductPage />}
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
