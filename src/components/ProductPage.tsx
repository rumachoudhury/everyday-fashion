import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { ProductCard } from "./ProductCard";
import { useShopping } from "../context/ShoppingContext";
import type { ProductReview } from "../types";

export function ProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { products, wishlist, addToCart, toggleWishlist } = useShopping();

  const product = products.find((item) => item.id === Number(id));

  const [carouselIndex, setCarouselIndex] = useState(0);
  const [rating, setRating] = useState(5);
  const [reviewName, setReviewName] = useState("");
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [reviewsProductId, setReviewsProductId] = useState<number | null>(null);
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (!product) return;

    let active = true;

    fetch(`/api/products/${product.id}/reviews`)
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load reviews");
        return response.json() as Promise<ProductReview[]>;
      })
      .then((data) => {
        if (active) {
          setReviews(data);
          setReviewsProductId(product.id);
        }
      })
      .catch(() => {
        if (active) {
          setReviewsProductId(product.id);
          toast.error("Reviews could not be loaded");
        }
      });

    return () => {
      active = false;
    };
  }, [product?.id]);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#f7f7f3] px-6 py-24 text-center">
        <h1 className="mb-4 text-3xl">Product not found</h1>
        <button onClick={() => navigate("/shop")} className="underline">
          Back to shop
        </button>
      </main>
    );
  }

  const reviewsLoading = reviewsProductId !== product.id;

  const productReviews = reviews.filter(
    (review) => review.productId === product.id,
  );

  const averageRating =
    productReviews.length === 0
      ? 0
      : productReviews.reduce((total, review) => total + review.rating, 0) /
        productReviews.length;

  const submitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = reviewName.trim();
    const title = reviewTitle.trim();
    const comment = reviewComment.trim();

    if (!name || !title || !comment) {
      toast.error("Please complete every review field");
      return;
    }

    setSubmittingReview(true);

    try {
      const response = await fetch(`/api/products/${product.id}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, title, comment, rating }),
      });

      const result = (await response.json()) as
        | ProductReview
        | { error: string };

      if (!response.ok || "error" in result) {
        throw new Error(
          "error" in result ? result.error : "Unable to save review",
        );
      }

      setReviews((current) => [result, ...current]);
      setReviewName("");
      setReviewTitle("");
      setReviewComment("");
      setRating(5);

      toast.success("Thank you for your review");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to save review",
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
        Number(a.category === product.category),
    )
    .slice(0, 4);

  const handleToggleWishlist = () => {
    const isSaved = wishlist.includes(product.id);
    toggleWishlist(product);

    toast(isSaved ? "Removed from wishlist" : `${product.name} saved`);
  };

  const handleAddToBag = () => {
    addToCart(product);
    toast.success(`${product.name} added to bag`);
  };

  return (
    <>
      <section className="grid min-h-[720px] grid-cols-2 bg-[#f7f7f3] max-md:grid-cols-1">
        <div className="min-h-[720px] bg-[#dfe2d7] max-md:min-h-[520px] max-sm:min-h-[430px]">
          <img
            className="image-reveal h-full object-cover mix-blend-multiply"
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="flex flex-col justify-center px-[12%] py-16 max-sm:px-6">
          <button
            className="mb-10 self-start text-[11px] uppercase tracking-[.12em] underline"
            onClick={() => navigate("/shop")}
          >
            ← Back to shop
          </button>

          <p className="mb-3 text-[11px] uppercase tracking-[.18em]">
            {product.category}
          </p>

          <h1 className="font-[Manrope] text-[clamp(42px,5vw,72px)] leading-none tracking-[-.05em]">
            {product.name}
          </h1>

          <p className="mt-6 max-w-[440px] leading-7 text-[#62665f]">
            Designed for everyday movement, with considered proportions and
            enduring materials.
          </p>

          <div className="mt-8 flex items-center gap-6">
            <strong className="text-[20px]">${product.price}</strong>

            <button
              className="h-[54px] flex-1 max-w-[260px] border border-[#171916] px-6 text-[12px] uppercase tracking-[.1em] text-[#171916]"
              onClick={handleToggleWishlist}
            >
              {wishlist.includes(product.id)
                ? "Remove from wishlist"
                : "Add to wishlist"}
            </button>

            <button
              className="h-[54px] flex-1 max-w-[260px] bg-[#171916] px-6 text-[12px] uppercase tracking-[.1em] text-white"
              onClick={handleAddToBag}
            >
              Add to bag
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-[38%_62%] border-y border-[#dedfd8] px-[4.5%] py-20 max-md:grid-cols-1 max-sm:px-4 max-sm:py-14">
        <div className="pr-12 max-md:mb-10 max-md:pr-0">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.18em]">
            Customer reviews
          </p>

          <h2 className="font-[Manrope] text-[clamp(38px,4vw,56px)] leading-none tracking-[-.05em]">
            {averageRating.toFixed(1)} out of 5
          </h2>

          <div
            className="mt-5 text-[20px] tracking-[.08em]"
            aria-label={`${averageRating.toFixed(1)} out of 5 stars`}
          >
            {"★★★★★".split("").map((star, index) => (
              <span
                key={index}
                className={
                  index < Math.round(averageRating)
                    ? "text-[#171916]"
                    : "text-[#cfd1c8]"
                }
              >
                {star}
              </span>
            ))}
          </div>

          <p className="mt-3 text-[13px] text-[#777b73]">
            {productReviews.length === 0
              ? "No reviews yet"
              : `Based on ${productReviews.length} ${
                  productReviews.length === 1 ? "review" : "reviews"
                }`}
          </p>
        </div>

        <div>
          <div className="mb-10 border-b border-[#dedfd8] pb-10">
            {reviewsLoading ? (
              <p className="text-[13px] text-[#777b73]">Loading reviews...</p>
            ) : productReviews.length === 0 ? (
              <p className="text-[13px] text-[#777b73]">
                Be the first to share your experience.
              </p>
            ) : (
              productReviews.map((review) => (
                <article key={review.id} className="mb-8 last:mb-0">
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <div>
                      <p
                        className="text-[15px] tracking-[.02em]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {"★".repeat(review.rating)}
                        {"☆".repeat(5 - review.rating)}
                      </p>

                      <h3 className="mt-2 font-[Manrope] text-[18px] font-semibold">
                        {review.title}
                      </h3>
                    </div>

                    <time
                      className="shrink-0 text-[12px] text-[#777b73]"
                      dateTime={review.date}
                    >
                      {review.date}
                    </time>
                  </div>

                  <p className="max-w-[680px] leading-7 text-[#62665f]">
                    {review.comment}
                  </p>

                  <p className="mt-3 text-[12px] font-semibold uppercase tracking-[.08em]">
                    {review.name}
                  </p>
                </article>
              ))
            )}
          </div>

          <form onSubmit={submitReview}>
            <h3 className="mb-6 font-[Manrope] text-[24px] tracking-[-.03em]">
              Write a review
            </h3>

            <fieldset className="mb-5">
              <legend className="mb-3 text-[12px] uppercase tracking-[.12em]">
                Your rating
              </legend>

              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className="h-10 w-10 text-[22px]"
                    aria-label={`${value} star${value === 1 ? "" : "s"}`}
                    aria-pressed={rating === value}
                    onClick={() => setRating(value)}
                  >
                    <span
                      className={
                        value <= rating ? "text-[#171916]" : "text-[#cfd1c8]"
                      }
                    >
                      ★
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
              <input
                className="h-14 border border-[#d8dad2] bg-transparent px-4 outline-none focus:border-[#171916]"
                value={reviewName}
                onChange={(event) => setReviewName(event.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                required
              />

              <input
                className="h-14 border border-[#d8dad2] bg-transparent px-4 outline-none focus:border-[#171916]"
                value={reviewTitle}
                onChange={(event) => setReviewTitle(event.target.value)}
                placeholder="Review title"
                aria-label="Review title"
                required
              />
            </div>

            <textarea
              className="mt-4 min-h-32 w-full resize-y border border-[#d8dad2] bg-transparent p-4 outline-none focus:border-[#171916]"
              value={reviewComment}
              onChange={(event) => setReviewComment(event.target.value)}
              placeholder="Share your experience"
              aria-label="Share your experience"
              required
            />

            <button
              className="mt-4 h-[54px] bg-[#171916] px-7 text-[12px] uppercase tracking-[.1em] text-white disabled:cursor-wait disabled:opacity-60"
              type="submit"
              disabled={submittingReview}
            >
              {submittingReview ? "Submitting..." : "Submit review"}
            </button>
          </form>
        </div>
      </section>

      <section className="px-[4.5%] pb-[120px] pt-[100px] max-sm:px-4 max-sm:pb-20 max-sm:pt-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.18em]">
              Complete the look
            </p>

            <h2 className="font-[Manrope] text-[clamp(38px,4vw,56px)] leading-none tracking-[-.05em]">
              You may also like
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-[#d8dad2] transition-colors hover:border-[#171916] hover:bg-[#171916] hover:text-white"
              aria-label="Previous products"
              onClick={() =>
                setCarouselIndex((current) => Math.max(0, current - 1))
              }
            >
              ←
            </button>

            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-[#d8dad2] transition-colors hover:border-[#171916] hover:bg-[#171916] hover:text-white"
              aria-label="Next products"
              onClick={() =>
                setCarouselIndex((current) =>
                  Math.min(
                    Math.max(relatedProducts.length - 4, 0),
                    current + 1,
                  ),
                )
              }
            >
              →
            </button>
          </div>
        </div>

        <div className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ transform: `translateX(-${carouselIndex * 25}%)` }}
          >
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="w-[calc(25%-12px)] shrink-0 max-md:w-[calc(50%-8px)] max-sm:w-[calc(50%-4px)]"
              >
                <ProductCard
                  product={item}
                  wishlist={wishlist}
                  onOpen={() => navigate(`/product/${item.id}`)}
                  onAdd={addToCart}
                  onToggleWishlist={toggleWishlist}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
