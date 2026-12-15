// // import toast from "react-hot-toast";
// // import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";

// // const copyrightYear = new Date().getFullYear();

// // type FooterProps = {
// //   signedIn: boolean;
// //   onNavigate: (page: string) => void;
// // };

// // export function Footer({ signedIn, onNavigate }: FooterProps) {
// //   return (
// //     <footer className="border-t border-[#dedfd8] bg-[linear-gradient(135deg,#f7f7f3_0%,#dfe5da_48%,#aebba5_100%)] px-[4.5%] pt-16 text-[#171916] max-sm:px-5 max-sm:pt-12">
// //       <div className="grid grid-cols-[1.5fr_0.55fr_0.55fr_1fr] gap-10 pb-14 max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-9 max-sm:pb-12">
// //         <div className="max-w-[360px]">
// //           <button
// //             className="font-[Manrope] text-[23px] font-semibold tracking-[.18em]"
// //             onClick={() => onNavigate("home")}
// //           >
// //             EVERYDAY®
// //           </button>
// //           <p className="mt-5 max-w-[300px] text-[14px] leading-7 text-[#62665f]">
// //             Considered objects for everyday living. Designed with purpose, made
// //             to be lived with.
// //           </p>
// //           <div className="mt-6 flex items-center gap-3">
// //             <a
// //               className="grid h-9 w-9 place-items-center rounded-full border border-[#171916]/20 text-[13px] text-[#62665f] transition-all hover:border-[#171916] hover:bg-[#171916] hover:text-[#f7f7f3]"
// //               href="https://www.instagram.com/"
// //               target="_blank"
// //               rel="noreferrer"
// //               aria-label="Visit Everyday Fashion on Instagram"
// //               title="Instagram"
// //             >
// //               <FaInstagram aria-hidden="true" />
// //             </a>
// //             <a
// //               className="grid h-9 w-9 place-items-center rounded-full border border-[#171916]/20 text-[13px] text-[#62665f] transition-all hover:border-[#171916] hover:bg-[#171916] hover:text-[#f7f7f3]"
// //               href="https://www.pinterest.com/"
// //               target="_blank"
// //               rel="noreferrer"
// //               aria-label="Visit Everyday Fashion on Pinterest"
// //               title="Pinterest"
// //             >
// //               <FaPinterestP aria-hidden="true" />
// //             </a>
// //             <a
// //               className="grid h-9 w-9 place-items-center rounded-full border border-[#171916]/20 text-[13px] text-[#62665f] transition-all hover:border-[#171916] hover:bg-[#171916] hover:text-[#f7f7f3]"
// //               href="https://www.facebook.com/"
// //               target="_blank"
// //               rel="noreferrer"
// //               aria-label="Visit Everyday Fashion on Facebook"
// //               title="Facebook"
// //             >
// //               <FaFacebookF aria-hidden="true" />
// //             </a>
// //           </div>
// //         </div>

// //         <div>
// //           <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
// //             Explore
// //           </p>
// //           <div className="flex flex-col items-start gap-3 text-[13px]">
// //             <button
// //               className="transition-opacity hover:opacity-60"
// //               onClick={() => onNavigate("shop")}
// //             >
// //               Shop all
// //             </button>
// //             <button
// //               className="transition-opacity hover:opacity-60"
// //               onClick={() => onNavigate("story")}
// //             >
// //               Journal
// //             </button>
// //             <button
// //               className="transition-opacity hover:opacity-60"
// //               onClick={() => onNavigate("about")}
// //             >
// //               About
// //             </button>
// //           </div>
// //         </div>

// //         <div>
// //           <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
// //             Account
// //           </p>
// //           <div className="flex flex-col items-start gap-3 text-[13px]">
// //             <button
// //               className="transition-opacity hover:opacity-60"
// //               onClick={() => onNavigate("account")}
// //             >
// //               {signedIn ? "My account" : "Sign in"}
// //             </button>
// //             <button
// //               className="transition-opacity hover:opacity-60"
// //               onClick={() => onNavigate("wishlist")}
// //             >
// //               Wishlist
// //             </button>
// //             <button
// //               className="transition-opacity hover:opacity-60"
// //               onClick={() => onNavigate("cart")}
// //             >
// //               Shopping bag
// //             </button>
// //           </div>
// //         </div>

// //         <div className="max-md:col-span-2 max-sm:col-span-1">
// //           <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
// //             The Everyday letter
// //           </p>
// //           <h2 className="mb-5 font-[Manrope] text-[25px] tracking-[-.04em]">
// //             Notes for considered living.
// //           </h2>
// //           <form
// //             className="flex border-b border-[#171916]/30"
// //             onSubmit={async (event) => {
// //               event.preventDefault();
// //               const form = event.currentTarget;
// //               const formData = new FormData(form);
// //               try {
// //                 const response = await fetch("/api/newsletter", {
// //                   method: "POST",
// //                   headers: { "Content-Type": "application/json" },
// //                   body: JSON.stringify({ email: formData.get("email") }),
// //                 });
// //                 const result = (await response.json()) as { error?: string };
// //                 if (!response.ok)
// //                   throw new Error(result.error ?? "Unable to subscribe");
// //                 form.reset();
// //                 toast.success("You’re on the list");
// //               } catch (error) {
// //                 toast.error(
// //                   error instanceof Error
// //                     ? error.message
// //                     : "Unable to subscribe",
// //                 );
// //               }
// //             }}
// //           >
// //             <input
// //               className="h-12 min-w-0 flex-1 bg-transparent text-[13px] text-[#171916] outline-none placeholder:text-[#777b73]"
// //               type="email"
// //               name="email"
// //               required
// //               aria-label="Footer email address"
// //               placeholder="Email address"
// //             />
// //             <button
// //               className="px-2 text-[11px] uppercase tracking-[.12em]"
// //               type="submit"
// //             >
// //               Subscribe <span className="ml-2">→</span>
// //             </button>
// //           </form>
// //         </div>
// //       </div>

// //       <div className="grid grid-cols-[1fr_auto] items-center border-t border-[#171916]/10 py-6 max-sm:grid-cols-1 max-sm:gap-4">
// //         <p className="text-[11px] text-[#777b73]">
// //           © {copyrightYear} Everyday Fashion. All rights reserved.
// //         </p>
// //         <div className="flex gap-6 text-[11px] text-[#62665f]">
// //           <button
// //             className="transition-opacity hover:opacity-60"
// //             onClick={() => onNavigate("contact")}
// //           >
// //             Contact
// //           </button>
// //           <button
// //             className="transition-opacity hover:opacity-60"
// //             onClick={() => onNavigate("about")}
// //           >
// //             Our values
// //           </button>
// //         </div>
// //       </div>
// //     </footer>
// //   );
// // }
// // ===============

// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";

// import { useShopping } from "../context/ShoppingContext";

// const copyrightYear = new Date().getFullYear();

// export function Footer() {
//   const navigate = useNavigate();
//   const { user } = useShopping();

//   const goTo = (page: string) => {
//     navigate(page);
//   };

//   return (
//     <footer className="border-t border-[#dedfd8] bg-[linear-gradient(135deg,#f7f7f3_0%,#dfe5da_48%,#aebba5_100%)] px-[4.5%] pt-16 text-[#171916] max-sm:px-5 max-sm:pt-12">
//       <div className="grid grid-cols-[1.5fr_0.55fr_0.55fr_1fr] gap-10 pb-14 max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-9 max-sm:pb-12">
//         <div className="max-w-[360px]">
//           <button
//             className="font-[Manrope] text-[23px] font-semibold tracking-[.18em]"
//             onClick={() => goTo("/")}
//           >
//             EVERYDAY®
//           </button>

//           <p className="mt-5 max-w-[300px] text-[14px] leading-7 text-[#62665f]">
//             Considered objects for everyday living. Designed with purpose, made
//             to be lived with.
//           </p>

//           <div className="mt-6 flex items-center gap-3">
//             <a
//               className="grid h-9 w-9 place-items-center rounded-full border border-[#171916]/20 text-[13px] text-[#62665f] transition-all hover:border-[#171916] hover:bg-[#171916] hover:text-[#f7f7f3]"
//               href="https://www.instagram.com/"
//               target="_blank"
//               rel="noreferrer"
//               aria-label="Visit Everyday Fashion on Instagram"
//               title="Instagram"
//             >
//               <FaInstagram aria-hidden="true" />
//             </a>

//             <a
//               className="grid h-9 w-9 place-items-center rounded-full border border-[#171916]/20 text-[13px] text-[#62665f] transition-all hover:border-[#171916] hover:bg-[#171916] hover:text-[#f7f7f3]"
//               href="https://www.pinterest.com/"
//               target="_blank"
//               rel="noreferrer"
//               aria-label="Visit Everyday Fashion on Pinterest"
//               title="Pinterest"
//             >
//               <FaPinterestP aria-hidden="true" />
//             </a>

//             <a
//               className="grid h-9 w-9 place-items-center rounded-full border border-[#171916]/20 text-[13px] text-[#62665f] transition-all hover:border-[#171916] hover:bg-[#171916] hover:text-[#f7f7f3]"
//               href="https://www.facebook.com/"
//               target="_blank"
//               rel="noreferrer"
//               aria-label="Visit Everyday Fashion on Facebook"
//               title="Facebook"
//             >
//               <FaFacebookF aria-hidden="true" />
//             </a>
//           </div>
//         </div>

//         <div>
//           <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
//             Explore
//           </p>

//           <div className="flex flex-col items-start gap-3 text-[13px]">
//             <button
//               className="transition-opacity hover:opacity-60"
//               onClick={() => goTo("/shop")}
//             >
//               Shop all
//             </button>

//             <button
//               className="transition-opacity hover:opacity-60"
//               onClick={() => goTo("/story")}
//             >
//               Journal
//             </button>

//             <button
//               className="transition-opacity hover:opacity-60"
//               onClick={() => goTo("/about")}
//             >
//               About
//             </button>
//           </div>
//         </div>

//         <div>
//           <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
//             Account
//           </p>

//           <div className="flex flex-col items-start gap-3 text-[13px]">
//             <button
//               className="transition-opacity hover:opacity-60"
//               onClick={() => goTo("/account")}
//             >
//               {user ? "My account" : "Sign in"}
//             </button>

//             <button
//               className="transition-opacity hover:opacity-60"
//               onClick={() => goTo("/wishlist")}
//             >
//               Wishlist
//             </button>

//             <button
//               className="transition-opacity hover:opacity-60"
//               onClick={() => goTo("/cart")}
//             >
//               Shopping bag
//             </button>
//           </div>
//         </div>

//         <div className="max-md:col-span-2 max-sm:col-span-1">
//           <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
//             The Everyday letter
//           </p>

//           <h2 className="mb-5 font-[Manrope] text-[25px] tracking-[-.04em]">
//             Notes for considered living.
//           </h2>

//           <form
//             className="flex border-b border-[#171916]/30"
//             onSubmit={async (event) => {
//               event.preventDefault();

//               const form = event.currentTarget;
//               const formData = new FormData(form);

//               try {
//                 const response = await fetch("/api/newsletter", {
//                   method: "POST",
//                   headers: { "Content-Type": "application/json" },
//                   body: JSON.stringify({
//                     email: formData.get("email"),
//                   }),
//                 });

//                 const result = (await response.json()) as {
//                   error?: string;
//                 };

//                 if (!response.ok) {
//                   throw new Error(result.error ?? "Unable to subscribe");
//                 }

//                 form.reset();
//                 toast.success("You’re on the list");
//               } catch (error) {
//                 toast.error(
//                   error instanceof Error
//                     ? error.message
//                     : "Unable to subscribe",
//                 );
//               }
//             }}
//           >
//             <input
//               className="h-12 min-w-0 flex-1 bg-transparent text-[13px] text-[#171916] outline-none placeholder:text-[#777b73]"
//               type="email"
//               name="email"
//               required
//               aria-label="Footer email address"
//               placeholder="Email address"
//             />

//             <button
//               className="px-2 text-[11px] uppercase tracking-[.12em]"
//               type="submit"
//             >
//               Subscribe <span className="ml-2">→</span>
//             </button>
//           </form>
//         </div>
//       </div>

//       <div className="grid grid-cols-[1fr_auto] items-center border-t border-[#171916]/10 py-6 max-sm:grid-cols-1 max-sm:gap-4">
//         <p className="text-[11px] text-[#777b73]">
//           © {copyrightYear} Everyday Fashion. All rights reserved.
//         </p>

//         <div className="flex gap-6 text-[11px] text-[#62665f]">
//           <button
//             className="transition-opacity hover:opacity-60"
//             onClick={() => goTo("/contact")}
//           >
//             Contact
//           </button>

//           <button
//             className="transition-opacity hover:opacity-60"
//             onClick={() => goTo("/about")}
//           >
//             Our values
//           </button>
//         </div>
//       </div>
//     </footer>
//   );
// }

// ====================

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";

import { useShopping } from "../context/ShoppingContext";

const copyrightYear = new Date().getFullYear();

export function Footer() {
  const navigate = useNavigate();
  const { user } = useShopping();

  const goTo = (page: string) => {
    navigate(page);
  };

  return (
    <footer className="border-t border-[#dedfd8] bg-[linear-gradient(135deg,#f7f7f3_0%,#dfe5da_48%,#aebba5_100%)] px-[4.5%] pt-16 text-[#171916] max-sm:px-5 max-sm:pt-12">
      <div className="grid grid-cols-[1.5fr_0.55fr_0.55fr_1fr] gap-10 pb-14 max-md:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-9 max-sm:pb-12">
        <div className="max-w-[360px]">
          <button
            className="font-[Manrope] text-[23px] font-semibold tracking-[.18em]"
            onClick={() => goTo("/")}
          >
            EVERYDAY®
          </button>

          <p className="mt-5 max-w-[300px] text-[14px] leading-7 text-[#62665f]">
            Considered objects for everyday living. Designed with purpose, made
            to be lived with.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              className="grid h-9 w-9 place-items-center rounded-full border border-[#171916]/20 text-[13px] text-[#62665f] transition-all hover:border-[#171916] hover:bg-[#171916] hover:text-[#f7f7f3]"
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Everyday Fashion on Instagram"
              title="Instagram"
            >
              <FaInstagram aria-hidden="true" />
            </a>

            <a
              className="grid h-9 w-9 place-items-center rounded-full border border-[#171916]/20 text-[13px] text-[#62665f] transition-all hover:border-[#171916] hover:bg-[#171916] hover:text-[#f7f7f3]"
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Everyday Fashion on Pinterest"
              title="Pinterest"
            >
              <FaPinterestP aria-hidden="true" />
            </a>

            <a
              className="grid h-9 w-9 place-items-center rounded-full border border-[#171916]/20 text-[13px] text-[#62665f] transition-all hover:border-[#171916] hover:bg-[#171916] hover:text-[#f7f7f3]"
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Everyday Fashion on Facebook"
              title="Facebook"
            >
              <FaFacebookF aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
            Explore
          </p>

          <div className="flex flex-col items-start gap-3 text-[13px]">
            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => goTo("/shop")}
            >
              Shop all
            </button>

            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => goTo("/story")}
            >
              Journal
            </button>

            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => goTo("/about")}
            >
              About
            </button>
          </div>
        </div>

        <div>
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
            Account
          </p>

          <div className="flex flex-col items-start gap-3 text-[13px]">
            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => goTo("/account")}
            >
              {user ? "My account" : "Sign in"}
            </button>

            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => goTo("/wishlist")}
            >
              Wishlist
            </button>

            <button
              className="transition-opacity hover:opacity-60"
              onClick={() => goTo("/cart")}
            >
              Shopping bag
            </button>
          </div>
        </div>

        <div className="max-md:col-span-2 max-sm:col-span-1">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.18em] text-[#777b73]">
            The Everyday letter
          </p>

          <h2 className="mb-5 font-[Manrope] text-[25px] tracking-[-.04em]">
            Notes for considered living.
          </h2>

          <form
            className="flex border-b border-[#171916]/30"
            onSubmit={async (event) => {
              event.preventDefault();

              const form = event.currentTarget;
              const formData = new FormData(form);

              try {
                const response = await fetch("/api/newsletter", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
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
                  error instanceof Error
                    ? error.message
                    : "Unable to subscribe",
                );
              }
            }}
          >
            <input
              className="h-12 min-w-0 flex-1 bg-transparent text-[13px] text-[#171916] outline-none placeholder:text-[#777b73]"
              type="email"
              name="email"
              required
              aria-label="Footer email address"
              placeholder="Email address"
            />

            <button
              className="px-2 text-[11px] uppercase tracking-[.12em]"
              type="submit"
            >
              Subscribe <span className="ml-2">→</span>
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_auto] items-center border-t border-[#171916]/10 py-6 max-sm:grid-cols-1 max-sm:gap-4">
        <p className="text-[11px] text-[#777b73]">
          © {copyrightYear} Everyday Fashion. All rights reserved.
        </p>

        <div className="flex gap-6 text-[11px] text-[#62665f]">
          <button
            className="transition-opacity hover:opacity-60"
            onClick={() => goTo("/contact")}
          >
            Contact
          </button>

          <button
            className="transition-opacity hover:opacity-60"
            onClick={() => goTo("/about")}
          >
            Our values
          </button>
        </div>
      </div>
    </footer>
  );
}
