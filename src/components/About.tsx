export function About() {
  return (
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
}
