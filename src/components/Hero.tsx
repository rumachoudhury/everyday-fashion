import { useState } from "react";
import { Icon } from "./Icon";

const heroSlides = [
  {
    eyebrow: "Spring / Summer 2026",
    // titleTop: "Designed for",
    titleTop: "Style made",
    titleBottom: "the everyday.",
    description:
      // "Purposeful essentials with a quiet point of view. Made to move, built to last.",
      "Thoughtfully chosen pieces. Timeless silhouettes. Everyday style that feels as good as it looks.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=90",
    note: "Soft structure\nfor warmer days",
  },
  {
    eyebrow: "The new edit",
    titleTop: "Made for",
    titleBottom: "modern living.",
    description:
      "Considered silhouettes and everyday materials, designed with intention.",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=90",
    note: "Layered forms\nfor every season",
  },
  {
    eyebrow: "Essential objects",
    titleTop: "Quietly",
    titleBottom: "extraordinary.",
    description:
      "A refined collection of useful pieces created to work beautifully over time.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=90",
    note: "Clean lines\nbetter made",
  },
];

export function Hero({ onExplore }: { onExplore: () => void }) {
  const [heroIndex, setHeroIndex] = useState(0);
  const slide = heroSlides[heroIndex];

  const previousSlide = () =>
    setHeroIndex(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length,
    );

  const nextSlide = () =>
    setHeroIndex((current) => (current + 1) % heroSlides.length);

  return (
    <section className="grid min-h-[660px] grid-cols-[42%_58%] bg-[#ebece5] max-md:min-h-[560px] max-md:grid-cols-2 max-sm:flex max-sm:flex-col-reverse">
      <div className="flex flex-col items-start justify-center px-[11%] py-[70px] max-md:px-[10%] max-sm:min-h-[440px] max-sm:px-6">
        <p className="mb-[22px] text-[11px] font-semibold uppercase tracking-[.19em]">
          {slide.eyebrow}
        </p>
        <h1 className="m-0 font-[Manrope] text-[clamp(58px,6vw,92px)] leading-[.93] font-medium tracking-[-.065em] max-md:text-[clamp(48px,8vw,72px)] max-sm:text-[54px]">
          {slide.titleTop}
          <br />
          <em className="font-[Newsreader]">{slide.titleBottom}</em>
        </h1>
        <p className="my-[30px] max-w-[420px] text-[16px] leading-[1.65] text-[#62665f] max-sm:my-6">
          {slide.description}
        </p>
        <button
          className="flex h-[54px] items-center gap-[38px] bg-[#171916] px-6 text-[13px] uppercase tracking-[.08em] text-white transition-all hover:gap-12"
          onClick={onExplore}
        >
          Explore collection <Icon name="arrow" />
        </button>
      </div>

      <div className="relative min-h-[660px] max-md:min-h-[560px] max-sm:min-h-[460px]">
        <img
          key={slide.image}
          className="h-full object-cover object-[center_35%] transition-all duration-700"
          src={slide.image}
          alt="Model wearing the seasonal collection"
        />
        <div className="absolute bottom-6 right-7 flex h-[92px] w-[210px] items-center gap-[18px] bg-[rgba(247,247,243,.94)] p-[18px] max-sm:bottom-3.5 max-sm:right-3.5 max-sm:h-[82px] max-sm:w-[190px]">
          <span className="self-start text-[11px]">
            {String(heroIndex + 1).padStart(2, "0")}
          </span>
          <p className="m-0 whitespace-pre-line text-[13px] leading-[1.5]">
            {slide.note}
          </p>
        </div>
        <div className="absolute bottom-6 left-6 flex gap-2 max-sm:bottom-3.5 max-sm:left-3.5">
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/85 text-[#171916] backdrop-blur-md transition-all hover:bg-[#171916] hover:text-white"
            aria-label="Previous hero slide"
            onClick={previousSlide}
          >
            ←
          </button>
          <button
            className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/85 text-[#171916] backdrop-blur-md transition-all hover:bg-[#171916] hover:text-white"
            aria-label="Next hero slide"
            onClick={nextSlide}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
