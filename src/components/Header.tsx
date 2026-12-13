// import { Icon } from "./Icon";

// type HeaderProps = {
//   cartCount: number;
//   wishlistCount: number;
//   signedIn: boolean;
//   menuOpen: boolean;
//   searchOpen: boolean;
//   search: string;
//   onNavigate: (page: string) => void;
//   onMenuOpen: () => void;
//   onMenuClose: () => void;
//   onSearchToggle: () => void;
//   onSearchClose: () => void;
//   onSearchChange: (value: string) => void;
// };

// export function Header({
//   cartCount,
//   wishlistCount,
//   signedIn,
//   menuOpen,
//   searchOpen,
//   search,
//   onNavigate,
//   onMenuOpen,
//   onMenuClose,
//   onSearchToggle,
//   onSearchClose,
//   onSearchChange,
// }: HeaderProps) {
//   return (
//     <>
//       <header className="sticky top-0 z-30 grid h-[82px] grid-cols-[1fr_auto_1fr] items-center border-b border-[#dedfd8]/80 bg-[#f7f7f3]/95 px-[4.5%] backdrop-blur-xl max-md:h-[68px] max-md:px-4">
//         <button
//           className="grid h-10 w-10 place-items-center md:hidden"
//           aria-label="Open menu"
//           onClick={onMenuOpen}
//         >
//           <Icon name="menu" />
//         </button>
//         <button
//           className="relative col-start-1 row-start-1 justify-self-start font-[Manrope] text-[21px] font-semibold tracking-[.18em] transition-opacity hover:opacity-60 max-md:col-start-2 max-md:justify-self-center"
//           onClick={() => onNavigate("home")}
//         >
//           EVERYDAY
//           <span className="absolute -right-2 -top-1 text-[7px] tracking-normal">
//             ®
//           </span>
//         </button>
//         <nav
//           className={`fixed inset-y-0 left-0 z-50 flex w-[86%] flex-col gap-8 bg-[#f7f7f3] px-9 pt-24 shadow-[20px_0_60px_rgba(23,25,22,.12)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:static md:z-auto md:w-auto md:flex-row md:items-center md:gap-7 md:bg-transparent md:p-0 md:shadow-none ${menuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
//           aria-label="Main navigation"
//         >
//           <button
//             className="absolute right-4 top-4 grid h-10 w-10 place-items-center md:hidden"
//             aria-label="Close menu"
//             onClick={onMenuClose}
//           >
//             <Icon name="close" />
//           </button>
//           <button
//             className="group relative text-left text-[22px] uppercase tracking-[.08em] md:text-[12px]"
//             onClick={() => onNavigate("shop")}
//           >
//             New arrivals
//             <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 transform bg-[#171916] transition-transform duration-300 group-hover:scale-x-100" />
//           </button>
//           <button
//             className="group relative text-left text-[22px] uppercase tracking-[.08em] md:text-[12px]"
//             onClick={() => onNavigate("shop")}
//           >
//             Shop
//             <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 transform bg-[#171916] transition-transform duration-300 group-hover:scale-x-100" />
//           </button>
//           <button
//             className="group relative text-left text-[22px] uppercase tracking-[.08em] md:text-[12px]"
//             onClick={() => onNavigate("story")}
//           >
//             Journal
//             <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 transform bg-[#171916] transition-transform duration-300 group-hover:scale-x-100" />
//           </button>
//           <button
//             className="group relative text-left text-[22px] uppercase tracking-[.08em] md:text-[12px]"
//             onClick={() => onNavigate("about")}
//           >
//             About
//             <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 transform bg-[#171916] transition-transform duration-300 group-hover:scale-x-100" />
//           </button>
//           <button
//             className="group relative text-left text-[22px] uppercase tracking-[.08em] md:text-[12px]"
//             onClick={() => onNavigate("contact")}
//           >
//             Contact
//             <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 transform bg-[#171916] transition-transform duration-300 group-hover:scale-x-100" />
//           </button>
//           <button
//             className="group relative text-left text-[22px] uppercase tracking-[.08em] md:text-[12px]"
//             onClick={() => onNavigate("shop")}
//           >
//             Products
//             <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 transform bg-[#171916] transition-transform duration-300 group-hover:scale-x-100" />
//           </button>
//         </nav>
//         <div className="col-start-3 flex items-center justify-self-end gap-1">
//           <button
//             className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-[#171916]/5"
//             aria-label="Search"
//             onClick={onSearchToggle}
//           >
//             <Icon name="search" />
//           </button>
//           <button
//             className="relative grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-[#171916]/5"
//             aria-label={`Wishlist with ${wishlistCount} items`}
//             onClick={() => onNavigate("wishlist")}
//           >
//             <Icon name="heart" size={19} />
//             {wishlistCount > 0 && (
//               <span className="absolute right-0 top-0 grid h-[16px] w-[16px] place-items-center rounded-full bg-[#171916] text-[9px] text-white">
//                 {wishlistCount}
//               </span>
//             )}
//           </button>
//           <button
//             className="grid h-10 w-10 place-items-center rounded-full text-[11px] uppercase tracking-[.08em] transition-colors hover:bg-[#171916]/5"
//             aria-label="Account"
//             onClick={() => onNavigate("account")}
//           >
//             {signedIn ? "AC" : "ME"}
//           </button>
//           <button
//             className="flex h-10 items-center gap-1.5"
//             aria-label={`Shopping bag with ${cartCount} items`}
//             onClick={() => onNavigate("cart")}
//           >
//             <Icon name="bag" />
//             <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#171916] text-[10px] text-white">
//               {cartCount}
//             </span>
//           </button>
//         </div>
//       </header>
//       {searchOpen && (
//         <div className="sticky top-[82px] z-20 flex h-[68px] w-full items-center gap-3 border-b border-[#dedfd8] bg-white/95 px-[4.5%] backdrop-blur-xl max-md:top-[68px]">
//           <Icon name="search" />
//           <input
//             autoFocus
//             className="flex-1 border-0 outline-0"
//             value={search}
//             onChange={(event) => onSearchChange(event.target.value)}
//             placeholder="Search the collection"
//             aria-label="Search products"
//           />
//           <button onClick={onSearchClose} aria-label="Close search">
//             <Icon name="close" />
//           </button>
//         </div>
//       )}
//       {menuOpen && (
//         <button
//           className="fixed inset-0 z-40 bg-[#171916]/20 backdrop-blur-sm md:hidden"
//           aria-label="Close navigation"
//           onClick={onMenuClose}
//         />
//       )}
//     </>
//   );
// }
// ===================

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "./Icon";
import { useShopping } from "../context/ShoppingContext";

export function Header() {
  const navigate = useNavigate();
  const { cart, wishlist, user } = useShopping();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const cartCount = cart.length;
  const wishlistCount = wishlist.length;

  const goTo = (path: string) => {
    navigate(path);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className="sticky top-0 z-30 grid h-[82px] grid-cols-[1fr_auto_1fr] items-center border-b border-[#dedfd8]/80 bg-[#f7f7f3]/95 px-[4.5%] backdrop-blur-xl max-md:h-[68px] max-md:px-4">
        <button
          className="grid h-10 w-10 place-items-center md:hidden"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <Icon name="menu" />
        </button>

        <button
          className="relative col-start-1 row-start-1 justify-self-start font-[Manrope] text-[21px] font-semibold tracking-[.18em] transition-opacity hover:opacity-60 max-md:col-start-2 max-md:justify-self-center"
          onClick={() => goTo("/")}
        >
          EVERYDAY
          <span className="absolute -right-2 -top-1 text-[7px] tracking-normal">
            ®
          </span>
        </button>

        <nav
          className={`fixed inset-y-0 left-0 z-50 flex w-[86%] flex-col gap-8 bg-[#f7f7f3] px-9 pt-24 shadow-[20px_0_60px_rgba(23,25,22,.12)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:static md:z-auto md:w-auto md:flex-row md:items-center md:gap-7 md:bg-transparent md:p-0 md:shadow-none ${
            menuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          }`}
          aria-label="Main navigation"
        >
          <button
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center md:hidden"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <Icon name="close" />
          </button>

          {[
            ["New arrivals", "/shop"],
            ["Shop", "/shop"],
            ["Journal", "/story"],
            ["About", "/about"],
            ["Contact", "/contact"],
            ["Products", "/shop"],
          ].map(([label, path]) => (
            <button
              key={label}
              className="group relative text-left text-[22px] uppercase tracking-[.08em] md:text-[12px]"
              onClick={() => goTo(path)}
            >
              {label}
              <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 transform bg-[#171916] transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        <div className="col-start-3 flex items-center justify-self-end gap-1">
          <button
            className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-[#171916]/5"
            aria-label="Search"
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Icon name="search" />
          </button>

          <button
            className="relative grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-[#171916]/5"
            aria-label={`Wishlist with ${wishlistCount} items`}
            onClick={() => goTo("/wishlist")}
          >
            <Icon name="heart" size={19} />
            {wishlistCount > 0 && (
              <span className="absolute right-0 top-0 grid h-[16px] w-[16px] place-items-center rounded-full bg-[#171916] text-[9px] text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            className="grid h-10 w-10 place-items-center rounded-full text-[11px] uppercase tracking-[.08em] transition-colors hover:bg-[#171916]/5"
            aria-label="Account"
            onClick={() => goTo("/account")}
          >
            {user ? "AC" : "ME"}
          </button>

          <button
            className="flex h-10 items-center gap-1.5"
            aria-label={`Shopping bag with ${cartCount} items`}
            onClick={() => goTo("/cart")}
          >
            <Icon name="bag" />
            <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#171916] text-[10px] text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </header>

      {searchOpen && (
        <div className="sticky top-[82px] z-20 flex h-[68px] w-full items-center gap-3 border-b border-[#dedfd8] bg-white/95 px-[4.5%] backdrop-blur-xl max-md:top-[68px]">
          <Icon name="search" />
          <input
            autoFocus
            className="flex-1 border-0 outline-0"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search the collection"
            aria-label="Search products"
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                goTo(`/shop?search=${encodeURIComponent(search)}`);
                setSearchOpen(false);
              }
            }}
          />
          <button
            onClick={() => {
              setSearchOpen(false);
              setSearch("");
            }}
            aria-label="Close search"
          >
            <Icon name="close" />
          </button>
        </div>
      )}

      {menuOpen && (
        <button
          className="fixed inset-0 z-40 bg-[#171916]/20 backdrop-blur-sm md:hidden"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
