import toast from "react-hot-toast";

export function Contact() {
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          topic: formData.get("topic"),
          message: formData.get("message"),
        }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok)
        throw new Error(result.error ?? "Unable to send message");
      form.reset();
      toast.success("Your message has been received");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to send message",
      );
    }
  };

  return (
    <section className="grid min-h-[720px] grid-cols-[42%_58%] bg-[#f7f7f3] max-md:grid-cols-1">
      <div className="bg-[#dfe2d7] px-[10%] py-20 max-sm:px-6">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[.18em]">
          {/* Contact */}
          We'd love to hear from you
        </p>
        <h1 className="font-[Manrope] text-[clamp(48px,6vw,76px)] leading-none tracking-[-.06em]">
          {/* Let’s talk. */}
          Start a conversation.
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
        onSubmit={submit}
      >
        <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            name="name"
            placeholder="Name"
          />
          <input
            required
            className="h-14 border-b border-[#bfc2b8] bg-transparent outline-none"
            type="email"
            name="email"
            placeholder="Email"
          />
          <select
            className="col-span-2 h-14 border-b border-[#bfc2b8] bg-transparent outline-none max-sm:col-span-1"
            required
            defaultValue=""
            name="topic"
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
            name="message"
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
}
