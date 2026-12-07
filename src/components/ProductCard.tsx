import toast from "react-hot-toast";
import type { Product } from "../types";
import { Icon } from "./Icon";

type ProductCardProps = {
  product: Product;
  wishlist: number[];
  onOpen: (product: Product) => void;
  onAdd: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
};

export function ProductCard({
  product,
  wishlist,
  onOpen,
  onAdd,
  onToggleWishlist,
}: ProductCardProps) {
  const handleSave = () => {
    const isSaved = wishlist.includes(product.id);
    onToggleWishlist(product);
    toast(isSaved ? "Removed from wishlist" : `${product.name} saved`);
  };

  const handleAdd = () => {
    onAdd(product);
    toast.success(`${product.name} added to bag`);
  };

  return (
    <article className="group card-enter transition-transform duration-500 ease-out hover:-translate-y-2">
      <button
        className="relative aspect-[4/5] w-full overflow-hidden text-left"
        style={{ backgroundColor: product.color }}
        onClick={() => onOpen(product)}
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
      <div className="flex items-end justify-between gap-3 pt-3.5">
        <button className="text-left" onClick={() => onOpen(product)}>
          <h3 className="mb-1 text-[15px] font-medium">{product.name}</h3>
          <p className="m-0 text-[12px] text-[#858880]">{product.category}</p>
        </button>
        <div className="flex items-center gap-2">
          <strong className="mr-1 text-[14px] font-medium">
            ${product.price}
          </strong>
          <button
            className="grid h-9 w-9 place-items-center rounded-full border border-[#d8dad2] bg-[#f7f7f3] transition-all duration-300 hover:border-[#171916] hover:bg-[#171916] hover:text-white"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bag`}
          >
            <Icon name="plus" size={15} />
          </button>
          <button
            className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-300 ${
              wishlist.includes(product.id)
                ? "border-[#171916] bg-[#171916] text-white"
                : "border-[#d8dad2] bg-[#f7f7f3] text-[#171916] hover:border-[#171916]"
            }`}
            onClick={handleSave}
            aria-label={`${wishlist.includes(product.id) ? "Remove from" : "Add to"} wishlist`}
          >
            <Icon name="heart" size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
