import { useMemo, useState } from 'react'
import './App.css'

type Product = {
  id: number
  name: string
  category: string
  price: number
  image: string
  badge?: string
  color: string
}

const products: Product[] = [
  { id: 1, name: 'Aero Runner', category: 'Sneakers', price: 148, badge: 'Best seller', color: '#d8dfd7', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85' },
  { id: 2, name: 'Studio Carryall', category: 'Accessories', price: 112, color: '#d9d2c7', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85' },
  { id: 3, name: 'Essential Wool', category: 'Outerwear', price: 220, badge: 'New', color: '#c9c1b6', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85' },
  { id: 4, name: 'Form 01 Watch', category: 'Accessories', price: 185, color: '#d1d3d0', image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85' },
  { id: 5, name: 'Court Low', category: 'Sneakers', price: 132, color: '#deddd5', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85' },
  { id: 6, name: 'Moss Field Bag', category: 'Accessories', price: 96, badge: 'Limited', color: '#bfc7b8', image: 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=85' },
]

const Icon = ({ name, size = 20 }: { name: 'search' | 'bag' | 'arrow' | 'heart' | 'menu' | 'close'; size?: number }) => {
  const paths = {
    search: <><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    arrow: <><path d="M5 12h14"/><path d="m14 7 5 5-5 5"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [category, setCategory] = useState('All')
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<number[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const categories = ['All', 'Sneakers', 'Outerwear', 'Accessories']
  const visibleProducts = useMemo(() => products.filter((product) => (category === 'All' || product.category === category) && product.name.toLowerCase().includes(search.toLowerCase())), [category, search])

  return (
    <div className="min-h-screen overflow-hidden text-[#171916]">
      <header className="relative z-20 grid h-[82px] grid-cols-[1fr_auto_1fr] items-center border-b border-[#dedfd8] bg-[#f7f7f3] px-[4.5%] max-md:h-[68px] max-md:px-4">
        <button className="grid h-10 w-10 place-items-center md:hidden" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
        <a className="col-start-2 font-[Manrope] text-[21px] font-semibold tracking-[.18em] no-underline" href="#top" aria-label="North home">NORTH<span className="align-top text-[8px]">®</span></a>
        <nav className={`fixed inset-y-0 left-0 z-50 flex w-[86%] flex-col gap-7 bg-[#f7f7f3] px-9 pt-24 shadow-2xl transition-transform duration-300 md:static md:z-auto md:w-auto md:flex-row md:items-center md:bg-transparent md:p-0 md:shadow-none ${menuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`} aria-label="Main navigation">
          <button className="absolute right-4 top-4 grid h-10 w-10 place-items-center md:hidden" aria-label="Close menu" onClick={() => setMenuOpen(false)}><Icon name="close" /></button>
          <a className="text-[22px] uppercase tracking-[.08em] no-underline md:text-[13px]" href="#shop" onClick={() => setMenuOpen(false)}>New arrivals</a>
          <a className="text-[22px] uppercase tracking-[.08em] no-underline md:text-[13px]" href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a className="text-[22px] uppercase tracking-[.08em] no-underline md:text-[13px]" href="#story" onClick={() => setMenuOpen(false)}>Journal</a>
        </nav>
        <div className="col-start-3 justify-self-end flex items-center gap-1">
          <button className="grid h-10 w-10 place-items-center" aria-label="Search" onClick={() => setSearchOpen((open) => !open)}><Icon name="search" /></button>
          <button className="flex h-10 items-center gap-1.5" aria-label={`Shopping bag with ${cart.length} items`}><Icon name="bag" /><span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#171916] text-[10px] text-white">{cart.length}</span></button>
        </div>
      </header>

      {searchOpen && <div className="absolute z-19 flex h-[68px] w-full items-center gap-3 border-b border-[#dedfd8] bg-white px-[4.5%]"><Icon name="search" /><input autoFocus className="flex-1 border-0 outline-0" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the collection" aria-label="Search products" /><button onClick={() => setSearchOpen(false)} aria-label="Close search"><Icon name="close" /></button></div>}

      <main id="top">
        <section className="grid min-h-[660px] grid-cols-[42%_58%] bg-[#ebece5] max-md:min-h-[560px] max-md:grid-cols-2 max-sm:flex max-sm:flex-col-reverse">
          <div className="flex flex-col items-start justify-center px-[11%] py-[70px] max-md:px-[10%] max-sm:min-h-[440px] max-sm:px-6">
            <p className="mb-[22px] text-[11px] font-semibold uppercase tracking-[.19em]">Spring / Summer 2026</p>
            <h1 className="m-0 font-[Manrope] text-[clamp(58px,6vw,92px)] leading-[.93] font-medium tracking-[-.065em] max-md:text-[clamp(48px,8vw,72px)] max-sm:text-[54px]">Designed for<br />the <em className="font-[Newsreader]">everyday.</em></h1>
            <p className="my-[30px] max-w-[420px] text-[16px] leading-[1.65] text-[#62665f] max-sm:my-6">Purposeful essentials with a quiet point of view. Made to move, built to last.</p>
            <a className="flex h-[54px] items-center gap-[38px] bg-[#171916] px-6 text-[13px] uppercase tracking-[.08em] text-white no-underline transition-all hover:gap-12" href="#shop">Explore collection <Icon name="arrow" /></a>
          </div>
          <div className="relative min-h-[660px] max-md:min-h-[560px] max-sm:min-h-[460px]">
            <img className="h-full object-cover object-[center_35%]" src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=90" alt="Model wearing the seasonal collection" />
            <div className="absolute bottom-6 right-7 flex h-[92px] w-[210px] items-center gap-[18px] bg-[rgba(247,247,243,.94)] p-[18px] max-sm:bottom-3.5 max-sm:right-3.5 max-sm:h-[82px] max-sm:w-[190px]"><span className="self-start text-[11px]">01</span><p className="m-0 text-[13px] leading-[1.5]">Soft structure<br />for warmer days</p></div>
          </div>
        </section>

        <section className="px-[4.5%] pb-[120px] pt-[110px] max-sm:px-4 max-sm:pb-20 max-sm:pt-20" id="shop">
          <div className="mb-[42px] flex items-end justify-between max-sm:flex-col max-sm:items-start max-sm:gap-7">
            <div><p className="mb-3 text-[11px] font-semibold uppercase tracking-[.19em]">The collection</p><h2 className="m-0 font-[Manrope] text-[clamp(38px,4vw,56px)] leading-none font-medium tracking-[-.05em]">Modern essentials</h2></div>
            <div className="flex gap-1.5 max-sm:w-full max-sm:overflow-x-auto" aria-label="Product categories">{categories.map((item) => <button key={item} className={`h-[38px] whitespace-nowrap rounded-full border px-4 text-[12px] ${category === item ? 'border-[#171916] bg-[#171916] text-white' : 'border-[#d8dad2] bg-transparent'}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
          </div>
          <div className="grid grid-cols-3 gap-x-4 gap-y-11 max-md:grid-cols-2 max-sm:grid-cols-2 max-sm:gap-x-2">
            {visibleProducts.map((product) => <article key={product.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden" style={{ backgroundColor: product.color }}>
                {product.badge && <span className="absolute left-3 top-3 z-10 grid h-[25px] place-items-center bg-[#f7f7f3] px-2.5 text-[10px] uppercase tracking-[.08em]">{product.badge}</span>}
                <button className="absolute right-2.5 top-2.5 z-10 grid h-[38px] w-[38px] place-items-center rounded-full bg-white/90" aria-label={`Favorite ${product.name}`}><Icon name="heart" size={18} /></button>
                <img className="h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-[1.025]" src={product.image} alt={product.name} />
                <button className="absolute bottom-2.5 left-2.5 right-2.5 z-10 flex h-12 translate-y-[65px] items-center justify-between bg-[rgba(247,247,243,.96)] px-4 text-[11px] uppercase tracking-[.08em] transition-transform group-hover:translate-y-0 focus-visible:translate-y-0 max-sm:h-[42px] max-sm:translate-y-0" onClick={() => setCart((current) => [...current, product.id])}>Quick add <span>+</span></button>
              </div>
              <div className="flex justify-between pt-3.5"><div><h3 className="mb-1 text-[15px] font-medium">{product.name}</h3><p className="m-0 text-[12px] text-[#858880]">{product.category}</p></div><strong className="text-[14px] font-medium">${product.price}</strong></div>
            </article>)}
          </div>
        </section>

        <section className="mx-[4.5%] mb-[120px] grid min-h-[560px] grid-cols-[58%_42%] bg-[#dfe2d7] max-md:grid-cols-[52%_48%] max-sm:mx-4 max-sm:mb-20 max-sm:grid-cols-1" id="story">
          <div className="min-h-[560px] max-sm:min-h-[420px]"><img className="h-full object-cover" src="https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1100&q=85" alt="Minimal clothing in a studio" /></div>
          <div className="flex flex-col items-start justify-center p-[12%] max-sm:min-h-[420px] max-sm:px-7"><p className="mb-[22px] text-[11px] font-semibold uppercase tracking-[.19em]">Our approach</p><h2 className="mb-6 font-[Manrope] text-[clamp(44px,5vw,68px)] leading-none font-medium tracking-[-.06em]">Fewer things.<br />Better made.</h2><p className="max-w-[380px] leading-[1.7] text-[#62665f]">We design with intention: considered silhouettes, honest materials, and details that reveal themselves over time.</p><a className="mt-6 flex items-center gap-7 text-[12px] uppercase tracking-[.08em] no-underline" href="#shop">Read our story <Icon name="arrow" /></a></div>
        </section>
      </main>

      <footer className="grid min-h-[230px] grid-cols-3 items-center border-t border-[#dedfd8] px-[4.5%] max-sm:min-h-[280px] max-sm:grid-cols-1 max-sm:justify-items-center max-sm:gap-3 max-sm:px-4 max-sm:py-10">
        <a className="font-[Manrope] text-[21px] font-semibold tracking-[.18em] no-underline" href="#top">NORTH®</a><p className="text-center text-[13px] text-[#777b73]">Objects for considered living.</p><div className="justify-self-end flex gap-5 max-sm:justify-self-center"><a className="text-[12px] no-underline" href="#shop">Instagram</a><a className="text-[12px] no-underline" href="#shop">Pinterest</a><a className="text-[12px] no-underline" href="#shop">Terms</a></div>
      </footer>
    </div>
  )
}

export default App
