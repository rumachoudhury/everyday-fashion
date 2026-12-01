import { Icon } from "./Icon";

type HeaderProps = {
  cartCount: number;
  wishlistCount: number;
  signedIn: boolean;
  menuOpen: boolean;
  searchOpen: boolean;
  search: string;
  onNavigate: (page: string) => void;
  onMenuOpen: () => void;
  onMenuClose: () => void;
  onSearchToggle: () => void;
  onSearchClose: () => void;
  onSearchChange: (value: string) => void;
};

export function Header({
  cartCount,
  wishlistCount,
  signedIn,
  menuOpen,
  searchOpen,
  search,
  onNavigate,
  onMenuOpen,
  onMenuClose,
  onSearchToggle,
  onSearchClose,
  onSearchChange,
}: HeaderProps) {
  return (
    <>
      <header className="relative z-30 grid h-[82px] grid-cols-[1fr_auto_1fr] items-center border-b border-[#dedfd8] bg-[#f7f7f3] px-[4.5%] max-md:h-[68px] max-md:px-4">
        <button
          className="grid h-10 w-10 place-items-center md:hidden"
          aria-label="Open menu"
          onClick={onMenuOpen}
        >
          <Icon name="menu" />
        </button>
        <button
          className="col-start-2 font-[Manrope] text-[21px] font-semibold tracking-[.18em]"
          onClick={() => onNavigate("home")}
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
            onClick={onMenuClose}
          >
            <Icon name="close" />
          </button>
          <button
            className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
            onClick={() => onNavigate("shop")}
          >
            New arrivals
          </button>
          <button
            className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
            onClick={() => onNavigate("shop")}
          >
            Shop
          </button>
          <button
            className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
            onClick={() => onNavigate("story")}
          >
            Journal
          </button>
          <button
            className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
            onClick={() => onNavigate("about")}
          >
            About
          </button>
          <button
            className="text-left text-[22px] uppercase tracking-[.08em] md:text-[13px]"
            onClick={() => onNavigate("contact")}
          >
            Contact
          </button>
        </nav>
        <div className="col-start-3 flex items-center justify-self-end gap-1">
          <button
            className="grid h-10 w-10 place-items-center"
            aria-label="Search"
            onClick={onSearchToggle}
          >
            <Icon name="search" />
          </button>
          <button
            className="relative grid h-10 w-10 place-items-center"
            aria-label={`Wishlist with ${wishlistCount} items`}
            onClick={() => onNavigate("wishlist")}
          >
            <Icon name="heart" size={19} />
            {wishlistCount > 0 && (
              <span className="absolute right-0 top-0 grid h-[16px] w-[16px] place-items-center rounded-full bg-[#171916] text-[9px] text-white">
                {wishlistCount}
              </span>
            )}
          </button>
          <button
            className="grid h-10 w-10 place-items-center text-[11px] uppercase tracking-[.08em]"
            aria-label="Account"
            onClick={() => onNavigate("account")}
          >
            {signedIn ? "AC" : "ME"}
          </button>
          <button
            className="flex h-10 items-center gap-1.5"
            aria-label={`Shopping bag with ${cartCount} items`}
            onClick={() => onNavigate("cart")}
          >
            <Icon name="bag" />
            <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#171916] text-[10px] text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </header>
      {searchOpen && (
        <div className="absolute z-20 flex h-[68px] w-full items-center gap-3 border-b border-[#dedfd8] bg-white px-[4.5%]">
          <Icon name="search" />
          <input
            autoFocus
            className="flex-1 border-0 outline-0"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search the collection"
            aria-label="Search products"
          />
          <button onClick={onSearchClose} aria-label="Close search">
            <Icon name="close" />
          </button>
        </div>
      )}
    </>
  );
}
