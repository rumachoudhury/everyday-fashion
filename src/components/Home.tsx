// import toast from "react-hot-toast";
// import type { Product } from "../types";
// import { Hero } from "./Hero";
// import { ProductCard } from "./ProductCard";

// type HomeProps = {
//   visibleProducts: Product[];
//   categories: string[];
//   category: string;
//   wishlist: number[];
//   onNavigate: (page: string) => void;
//   onCategoryChange: (category: string) => void;
//   onOpenProduct: (product: Product) => void;
//   onAddToCart: (product: Product) => void;
//   onToggleWishlist: (product: Product) => void;
// };

// export function Home({
//   visibleProducts,
//   categories,
//   category,
//   wishlist,
//   onNavigate,
//   onCategoryChange,
//   onOpenProduct,
//   onAddToCart,
//   onToggleWishlist,
// }: HomeProps) {
//   const shopSection = (
//     <ShopSection
//       visibleProducts={visibleProducts}
//       categories={categories}
//       category={category}
//       wishlist={wishlist}
//       onCategoryChange={onCategoryChange}
//       onOpenProduct={onOpenProduct}
//       onAddToCart={onAddToCart}
//       onToggleWishlist={onToggleWishlist}
//     />
//   );

//   return (
//     <>
//       <Hero onExplore={() => onNavigate("shop")} />
//       {shopSection}
//       <section className="grid grid-cols-2 px-[4.5%] pb-[120px] max-sm:grid-cols-1 max-sm:gap-3 max-sm:px-4 max-sm:pb-20">
//         <button
//           className="group relative min-h-[520px] overflow-hidden text-left max-sm:min-h-[430px]"
//           onClick={() => onNavigate("shop")}
//         >
//           <img
//             className="h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
//             src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1100&q=85"
//             alt="Neutral everyday streetwear"
//           />
//           <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-8 text-white">
//             <p className="mb-2 text-[11px] uppercase tracking-[.18em]">
//               01 / Daily uniform
//             </p>
//             <h2 className="font-[Manrope] text-[38px] tracking-[-.04em]">
//               Easy essentials
//             </h2>
//           </div>
//         </button>
//         <button
//           className="group relative min-h-[520px] overflow-hidden text-left max-sm:min-h-[430px]"
//           onClick={() => onNavigate("shop")}
//         >
//           <img
//             className="h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
//             src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=85"
//             alt="Curated seasonal fashion"
//           />
//           <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-8 text-white">
//             <p className="mb-2 text-[11px] uppercase tracking-[.18em]">
//               02 / New season
//             </p>
//             <h2 className="font-[Manrope] text-[38px] tracking-[-.04em]">
//               Modern layers
//             </h2>
//           </div>
//         </button>
//       </section>

//       <section className="mx-[4.5%] mb-[120px] grid min-h-[420px] place-items-center bg-[#ebece5] px-8 text-center max-sm:mx-4 max-sm:mb-20">
//         <blockquote className="max-w-[820px]">
//           <p className="mb-8 font-[Newsreader] text-[clamp(34px,5vw,64px)] italic leading-[1.05]">
//             “Clothes should feel considered, not complicated.”
//           </p>
//           <footer className="border-0 text-[11px] uppercase tracking-[.18em]">
//             Everyday Fashion — Design principle 03
//           </footer>
//         </blockquote>
//       </section>

//       <section className="mb-[120px] grid min-h-[360px] grid-cols-2 items-center bg-[#171916] px-[8%] text-white max-md:px-[6%] max-sm:mb-20 max-sm:grid-cols-1 max-sm:gap-8 max-sm:px-6 max-sm:py-16">
//         <div>
//           <p className="mb-4 text-[11px] uppercase tracking-[.18em] text-[#bfc2b8]">
//             The Everyday letter
//           </p>
//           <h2 className="font-[Manrope] text-[clamp(38px,5vw,58px)] leading-none tracking-[-.05em]">
//             Notes on style,
//             <br />
//             delivered monthly.
//           </h2>
//         </div>
//         <form
//           className="flex border-b border-white/50"
//           onSubmit={async (event) => {
//             event.preventDefault();
//             const form = event.currentTarget;
//             const formData = new FormData(form);
//             try {
//               const response = await fetch("/api/newsletter", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ email: formData.get("email") }),
//               });
//               const result = (await response.json()) as { error?: string };
//               if (!response.ok)
//                 throw new Error(result.error ?? "Unable to subscribe");
//               form.reset();
//               toast.success("You’re on the list");
//             } catch (error) {
//               toast.error(
//                 error instanceof Error ? error.message : "Unable to subscribe",
//               );
//             }
//           }}
//         >
//           <input
//             className="h-14 flex-1 bg-transparent text-white outline-none placeholder:text-white/60"
//             type="email"
//             name="email"
//             required
//             placeholder="Email address"
//             aria-label="Email address"
//           />
//           <button
//             className="px-4 text-[12px] uppercase tracking-[.12em]"
//             type="submit"
//           >
//             Subscribe <span className="ml-3">→</span>
//           </button>
//         </form>
//       </section>
//     </>
//   );
// }

// export type ShopSectionProps = {
//   visibleProducts: Product[];
//   categories: string[];
//   category: string;
//   wishlist: number[];
//   onCategoryChange: (category: string) => void;
//   onOpenProduct: (product: Product) => void;
//   onAddToCart: (product: Product) => void;
//   onToggleWishlist: (product: Product) => void;
// };

// export function ShopSection({
//   visibleProducts,
//   categories,
//   category,
//   wishlist,
//   onCategoryChange,
//   onOpenProduct,
//   onAddToCart,
//   onToggleWishlist,
// }: ShopSectionProps) {
//   return (
//     <section className="px-[4.5%] pb-[120px] pt-[110px] max-sm:px-4 max-sm:pb-20 max-sm:pt-20">
//       <div className="mb-[42px] flex items-end justify-between max-sm:flex-col max-sm:items-start max-sm:gap-7">
//         <div>
//           <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.19em]">
//             The collection
//           </p>
//           <h2 className="m-0 font-[Manrope] text-[clamp(38px,4vw,56px)] leading-none font-medium tracking-[-.05em]">
//             Modern essentials
//           </h2>
//         </div>
//         <div className="flex gap-1.5 max-sm:w-full max-sm:overflow-x-auto">
//           {categories.map((item) => (
//             <button
//               key={item}
//               className={`h-[38px] whitespace-nowrap rounded-full border px-4 text-[12px] ${
//                 category === item
//                   ? "border-[#171916] bg-[#171916] text-white"
//                   : "border-[#d8dad2]"
//               }`}
//               onClick={() => onCategoryChange(item)}
//             >
//               {item}
//             </button>
//           ))}
//         </div>
//       </div>
//       <div className="grid grid-cols-3 gap-x-4 gap-y-11 max-md:grid-cols-2 max-sm:grid-cols-2 max-sm:gap-x-2">
//         {visibleProducts.map((product) => (
//           <ProductCard
//             key={product.id}
//             product={product}
//             wishlist={wishlist}
//             onOpen={onOpenProduct}
//             onAdd={onAddToCart}
//             onToggleWishlist={onToggleWishlist}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }
// =======================

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";

// import type { Product } from "../types";
// import { useShopping } from "../context/ShoppingContext";

// import { Hero } from "./Hero";
// import { ProductCard } from "./ProductCard";

// export function Home() {
//   const navigate = useNavigate();

//   const { products, wishlist, addToCart, toggleWishlist } = useShopping();

//   const [category, setCategory] = useState("All");

//   const categories = [
//     "All",
//     ...Array.from(new Set(products.map((product) => product.category))),
//   ];

//   const visibleProducts =
//     category === "All"
//       ? products
//       : products.filter((product) => product.category === category);

//   const openProduct = (product: Product) => {
//     navigate(`/product/${product.id}`);
//   };

//   const shopSection = (
//     <ShopSection
//       visibleProducts={visibleProducts}
//       categories={categories}
//       category={category}
//       wishlist={wishlist}
//       onCategoryChange={setCategory}
//       onOpenProduct={openProduct}
//       onAddToCart={addToCart}
//       onToggleWishlist={toggleWishlist}
//     />
//   );

//   return (
//     <>
//       <Hero onExplore={() => navigate("/shop")} />

//       {shopSection}

//       <section className="grid grid-cols-2 px-[4.5%] pb-[120px] max-sm:grid-cols-1 max-sm:gap-3 max-sm:px-4 max-sm:pb-20">
//         <button
//           className="group relative min-h-[520px] overflow-hidden text-left max-sm:min-h-[430px]"
//           onClick={() => navigate("/shop")}
//         >
//           <img
//             className="h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
//             src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1100&q=85"
//             alt="Neutral everyday streetwear"
//           />

//           <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-8 text-white">
//             <p className="mb-2 text-[11px] uppercase tracking-[.18em]">
//               {/* 01 / Daily uniform */}
//               01 / Everyday style
//             </p>

//             <h2 className="font-[Manrope] text-[38px] tracking-[-.04em]">
//               {/* Easy essentials */}
//               Effortless essentials
//             </h2>
//           </div>
//         </button>

//         <button
//           className="group relative min-h-[520px] overflow-hidden text-left max-sm:min-h-[430px]"
//           onClick={() => navigate("/shop")}
//         >
//           <img
//             className="h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
//             src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1100&q=85"
//             alt="Curated seasonal fashion"
//           />

//           <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-8 text-white">
//             <p className="mb-2 text-[11px] uppercase tracking-[.18em]">
//               02 / New season
//             </p>

//             <h2 className="font-[Manrope] text-[38px] tracking-[-.04em]">
//               Modern layers
//             </h2>
//           </div>
//         </button>
//       </section>

//       <section className="mx-[4.5%] mb-[120px] grid min-h-[420px] place-items-center bg-[#ebece5] px-8 text-center max-sm:mx-4 max-sm:mb-20">
//         <blockquote className="max-w-[820px]">
//           <p className="mb-8 font-[Newsreader] text-[clamp(34px,5vw,64px)] italic leading-[1.05]">
//             {/* “Clothes should feel considered, not complicated.” */}
//             “Fashion is about feeling good, looking beautiful, and keeping
//             things simple.”
//           </p>

//           <footer className="border-0 text-[11px] uppercase tracking-[.18em]">
//             Everyday Fashion — Design principle 03
//           </footer>
//         </blockquote>
//       </section>

//       <section className="mb-[120px] grid min-h-[360px] grid-cols-2 items-center bg-[#171916] px-[8%] text-white max-md:px-[6%] max-sm:mb-20 max-sm:grid-cols-1 max-sm:gap-8 max-sm:px-6 max-sm:py-16">
//         <div>
//           <p className="mb-4 text-[11px] uppercase tracking-[.18em] text-[#bfc2b8]">
//             The Everyday letter
//           </p>

//           <h2 className="font-[Manrope] text-[clamp(38px,5vw,58px)] leading-none tracking-[-.05em]">
//             Notes on style,
//             <br />
//             delivered monthly.
//           </h2>
//         </div>

//         <form
//           className="flex border-b border-white/50"
//           onSubmit={async (event) => {
//             event.preventDefault();

//             const form = event.currentTarget;
//             const formData = new FormData(form);

//             try {
//               const response = await fetch("/api/newsletter", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({
//                   email: formData.get("email"),
//                 }),
//               });

//               const result = (await response.json()) as {
//                 error?: string;
//               };

//               if (!response.ok) {
//                 throw new Error(result.error ?? "Unable to subscribe");
//               }

//               form.reset();
//               toast.success("You’re on the list");
//             } catch (error) {
//               toast.error(
//                 error instanceof Error ? error.message : "Unable to subscribe",
//               );
//             }
//           }}
//         >
//           <input
//             className="h-14 flex-1 bg-transparent text-white outline-none placeholder:text-white/60"
//             type="email"
//             name="email"
//             required
//             placeholder="Email address"
//             aria-label="Email address"
//           />

//           <button
//             className="px-4 text-[12px] uppercase tracking-[.12em]"
//             type="submit"
//           >
//             Subscribe <span className="ml-3">→</span>
//           </button>
//         </form>
//       </section>
//     </>
//   );
// }

// type ShopSectionProps = {
//   visibleProducts: Product[];
//   categories: string[];
//   category: string;
//   wishlist: number[];
//   onCategoryChange: (category: string) => void;
//   onOpenProduct: (product: Product) => void;
//   onAddToCart: (product: Product) => void;
//   onToggleWishlist: (product: Product) => void;
// };

// export function ShopSection({
//   visibleProducts,
//   categories,
//   category,
//   wishlist,
//   onCategoryChange,
//   onOpenProduct,
//   onAddToCart,
//   onToggleWishlist,
// }: ShopSectionProps) {
//   return (
//     <section className="px-[4.5%] pb-[120px] pt-[110px] max-sm:px-4 max-sm:pb-20 max-sm:pt-20">
//       <div className="mb-[42px] flex items-end justify-between max-sm:flex-col max-sm:items-start max-sm:gap-7">
//         <div>
//           <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.19em]">
//             The collection
//           </p>

//           <h2 className="m-0 font-[Manrope] text-[clamp(38px,4vw,56px)] leading-none font-medium tracking-[-.05em]">
//             Modern essentials
//           </h2>
//         </div>

//         <div className="flex gap-1.5 max-sm:w-full max-sm:overflow-x-auto">
//           {categories.map((item) => (
//             <button
//               key={item}
//               className={`h-[38px] whitespace-nowrap rounded-full border px-4 text-[12px] ${
//                 category === item
//                   ? "border-[#171916] bg-[#171916] text-white"
//                   : "border-[#d8dad2]"
//               }`}
//               onClick={() => onCategoryChange(item)}
//             >
//               {item}
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="grid grid-cols-3 gap-x-4 gap-y-11 max-md:grid-cols-2 max-sm:grid-cols-2 max-sm:gap-x-2">
//         {visibleProducts.map((product) => (
//           <ProductCard
//             key={product.id}
//             product={product}
//             wishlist={wishlist}
//             onOpen={onOpenProduct}
//             onAdd={onAddToCart}
//             onToggleWishlist={onToggleWishlist}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }
// ====================

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import type { Product } from "../types";
import { useShopping } from "../context/ShoppingContext";

import { Hero } from "./Hero";
import { ProductCarousel } from "./ProductCarousel";

export function Home() {
  const navigate = useNavigate();

  const { products, wishlist, addToCart, toggleWishlist } = useShopping();

  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(products.map((product) => product.category))),
  ];

  const visibleProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  const openProduct = (product: Product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <>
      <Hero onExplore={() => navigate("/shop")} />

      <ShopSection
        visibleProducts={visibleProducts}
        categories={categories}
        category={category}
        wishlist={wishlist}
        onCategoryChange={setCategory}
        onOpenProduct={openProduct}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
      />

      {/* Promotional sections */}
      <section className="grid grid-cols-2 px-[4.5%] pb-[120px] max-sm:grid-cols-1 max-sm:gap-3 max-sm:px-4 max-sm:pb-20">
        <button
          className="group relative min-h-[520px] overflow-hidden text-left max-sm:min-h-[430px]"
          onClick={() => navigate("/shop")}
        >
          <img
            className="h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1100&q=85"
            alt="Neutral everyday streetwear"
          />

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-8 text-white">
            <p className="mb-2 text-[11px] uppercase tracking-[.18em]">
              01 / Everyday style
            </p>

            <h2 className="font-[Manrope] text-[38px] tracking-[-.04em]">
              Effortless essentials
            </h2>
          </div>
        </button>

        <button
          className="group relative min-h-[520px] overflow-hidden text-left max-sm:min-h-[430px]"
          onClick={() => navigate("/shop")}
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

      {/* Quote section */}
      <section className="mx-[4.5%] mb-[120px] grid min-h-[420px] place-items-center bg-[#ebece5] px-8 text-center max-sm:mx-4 max-sm:mb-20">
        <blockquote className="max-w-[820px]">
          <p className="mb-8 font-[Newsreader] text-[clamp(34px,5vw,64px)] italic leading-[1.05]">
            “Fashion is about feeling good, looking beautiful, and keeping
            things simple.”
          </p>

          <footer className="border-0 text-[11px] uppercase tracking-[.18em]">
            Everyday Fashion — Design principle 03
          </footer>
        </blockquote>
      </section>

      {/* Newsletter section */}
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
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  email: formData.get("email"),
                }),
              });

              const result = (await response.json()) as {
                error?: string;
              };

              if (!response.ok) {
                throw new Error(result.error ?? "Unable to subscribe");
              }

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
}

type ShopSectionProps = {
  visibleProducts: Product[];
  categories: string[];
  category: string;
  wishlist: number[];
  onCategoryChange: (category: string) => void;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
};

export function ShopSection({
  visibleProducts,
  categories,
  category,
  wishlist,
  onCategoryChange,
  onOpenProduct,
  onAddToCart,
  onToggleWishlist,
}: ShopSectionProps) {
  return (
    <section className="px-[4.5%] pb-[120px] pt-[110px] max-sm:px-4 max-sm:pb-20 max-sm:pt-20">
      <div className="mb-8 flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-start">
        <p className="text-[11px] font-semibold uppercase tracking-[.19em]">
          The collection
        </p>

        <div className="flex gap-1.5 max-sm:w-full max-sm:overflow-x-auto">
          {categories.map((item) => (
            <button
              key={item}
              className={`h-[38px] whitespace-nowrap rounded-full border px-4 text-[12px] ${
                category === item
                  ? "border-[#171916] bg-[#171916] text-white"
                  : "border-[#d8dad2]"
              }`}
              onClick={() => onCategoryChange(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <ProductCarousel
        products={visibleProducts}
        wishlist={wishlist}
        onOpenProduct={onOpenProduct}
        onAddToCart={onAddToCart}
        onToggleWishlist={onToggleWishlist}
      />

      <div className="mt-10 text-center">
        <button
          onClick={() => {
            window.location.href = "/shop";
          }}
          className="border border-[#171916] px-8 py-4 text-[11px] uppercase tracking-[.12em] transition-colors hover:bg-[#171916] hover:text-white"
        >
          View all products →
        </button>
      </div>
    </section>
  );
}
