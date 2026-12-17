import { useNavigate } from "react-router-dom";

export function Story() {
  const navigate = useNavigate();

  return (
    <section className="mx-[4.5%] my-[120px] grid min-h-[560px] grid-cols-[58%_42%] bg-[#dfe2d7] max-md:grid-cols-[52%_48%] max-sm:mx-4 max-sm:my-20 max-sm:grid-cols-1">
      <div className="min-h-[560px] max-sm:min-h-[420px]">
        <img
          className="h-full w-full object-cover"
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
          onClick={() => navigate("/shop")}
        >
          Read our story <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
