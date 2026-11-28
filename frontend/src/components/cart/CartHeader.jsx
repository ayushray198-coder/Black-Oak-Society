import { ShoppingBag } from "lucide-react";

const CartHeader = ({ totalItems = 0 }) => {
  return (
    <section className="mb-8 overflow-hidden rounded-[1.75rem] border border-[#C89B3C]/20 bg-[radial-gradient(ellipse_at_12%_0%,rgba(200,155,60,.11),transparent_45%),linear-gradient(125deg,#11100d,#090909_65%)] p-6 shadow-[0_20px_65px_rgba(0,0,0,.22)] sm:p-8">
      <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-[#D8B46A]" size={19} />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8B46A]">
              Black Oak Society
            </span>
          </div>

          <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#F4EFE4] sm:text-4xl">
            Your Shopping Cart
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/55">
            Review your curated luxury collection before proceeding to secure
            checkout. Every bottle is sourced for authenticity and premium
            craftsmanship.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-[#C89B3C]/20 bg-black/35 px-5 py-4 md:min-w-56">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C89B3C]/25 bg-[#C89B3C]/[0.08]">
            <ShoppingBag className="text-[#D8B46A]" size={19} />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/45">
              Items
            </p>

            <h3 className="mt-0.5 font-serif text-2xl text-[#D8B46A]">
              {totalItems}
            </h3>

            <p className="mt-0.5 text-xs text-white/50">
              {totalItems === 1 ? "Product" : "Products"} in your cart
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartHeader;
