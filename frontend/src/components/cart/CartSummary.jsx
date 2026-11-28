import { useMemo } from "react";
import { ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const formatPrice = (price = 0) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const CartSummary = ({ cart = [], loading = false }) => {
  const navigate = useNavigate();
  const subtotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart]);
  const compareSubtotal = useMemo(() => cart.reduce((total, item) => {
    const comparePrice = item.product?.comparePrice || item.product?.price || 0;
    return total + comparePrice * item.quantity;
  }, 0), [cart]);

  const savings = Math.max(0, compareSubtotal - subtotal);
  const shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 199;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;
  const shippingGoal = 5000;
  const shippingProgress = Math.min(100, (subtotal / shippingGoal) * 100);
  const amountToFreeShipping = Math.max(0, shippingGoal - subtotal);

  return (
    <aside className="sticky top-28 overflow-hidden rounded-[1.65rem] border border-[#C89B3C]/20 bg-[radial-gradient(ellipse_at_100%_0%,rgba(200,155,60,.1),transparent_38%),linear-gradient(155deg,#14120e,#090909_55%)] p-5 shadow-[0_24px_70px_rgba(0,0,0,.42)] sm:p-6">
      <div className="mb-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-[#D8B46A]">Order Summary</p>
        <h2 className="mt-2.5 font-serif text-2xl font-medium text-[#F4EFE4]">Secure Checkout</h2>
        <p className="mt-2 text-[13px] leading-6 text-white/50">
          Review your order before proceeding to our encrypted payment gateway.
        </p>
      </div>

      <div className="mb-6 rounded-2xl border border-[#C89B3C]/15 bg-black/25 p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#D8B46A]"><Truck size={16} /><span className="text-[10px] font-medium uppercase tracking-[0.16em]">Complimentary delivery</span></div>
          <span className="text-[10px] tabular-nums text-white/45">{Math.round(shippingProgress)}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
          <div className="h-full rounded-full bg-gradient-to-r from-[#A97827] via-[#D8B46A] to-[#F0D994] transition-[width] duration-700" style={{ width: `${shippingProgress}%` }} />
        </div>
        <p className="mt-2.5 text-xs leading-5 text-white/50">
          {amountToFreeShipping > 0 ? <>Add <span className="font-medium text-[#E3C77E]">{formatPrice(amountToFreeShipping)}</span> for complimentary delivery.</> : <span className="text-emerald-300/80">Complimentary delivery unlocked for your order.</span>}
        </p>
      </div>

      <div className="space-y-3.5 text-[13px]">
        <div className="flex justify-between"><span className="text-white/50">Subtotal</span><span className="tabular-nums text-white/85">{formatPrice(subtotal)}</span></div>
        <div className="flex justify-between"><span className="text-white/50">Shipping</span><span className={shipping === 0 ? "text-emerald-300/80" : "tabular-nums text-white/85"}>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</span></div>
        <div className="flex justify-between"><span className="text-white/50">Estimated Tax</span><span className="tabular-nums text-white/85">{formatPrice(tax)}</span></div>
        <div className="flex justify-between"><span className="text-white/50">Savings</span><span className="tabular-nums text-emerald-300/80">− {formatPrice(savings)}</span></div>

        <div className="my-5 h-px bg-gradient-to-r from-transparent via-[#C89B3C]/25 to-transparent" />

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Total Payable</p>
            <h3 className="mt-1.5 font-serif text-3xl text-[#F4EFE4]">{formatPrice(total)}</h3>
          </div>
          <ShieldCheck className="mb-1 text-emerald-300/80" size={24} />
        </div>
      </div>

      <button
        disabled={loading || cart.length === 0}
        onClick={() => navigate("/checkout")}
        className="mt-7 flex w-full items-center justify-center gap-3 rounded-full border border-[#F0D994]/70 bg-gradient-to-r from-[#D6B35E] via-[#C99B3F] to-[#B9832D] px-5 py-3.5 text-sm font-semibold text-[#17120a] shadow-[inset_0_1px_rgba(255,255,255,.28),0_8px_24px_rgba(180,130,42,.14)] transition hover:brightness-110 hover:shadow-[0_10px_30px_rgba(200,160,77,.24)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        {loading ? "Processing..." : "Proceed to Checkout"}
        <ArrowRight size={18} />
      </button>

      <div className="mt-5 rounded-2xl border border-emerald-500/15 bg-emerald-500/[0.035] p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-300/85">Secure delivery</p>
            <p className="mt-1.5 text-xs leading-5 text-white/55">Carefully packed and delivered with tracking.</p>
          </div>
          <ShieldCheck size={23} className="shrink-0 text-emerald-300/80" />
        </div>
      </div>

      {!loading && cart.length === 0 && (
        <div className="mt-5 rounded-2xl border border-dashed border-white/10 p-5 text-center">
          <p className="text-white/70">Your cart is currently empty.</p>
        </div>
      )}
    </aside>
  );
};

export default CartSummary;
