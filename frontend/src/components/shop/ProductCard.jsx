import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Eye, Heart, ShoppingBag, X } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

function ProductCard({ product }) {
  const { user } = useAuth();
  const shouldReduceMotion = useReducedMotion();
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const closeButtonRef = useRef(null);

  const { _id, name, price, images, brand, category, stock, description, isSignature } = product;
  const wishlistItem = wishlist.find((item) => item.product?._id === _id);
  const inWishlist = isInWishlist(_id);
  const imageUrl = images?.[0]?.url;

  useEffect(() => {
    if (!quickViewOpen) return undefined;

    closeButtonRef.current?.focus();
    const handleEscape = (event) => {
      if (event.key === "Escape") setQuickViewOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [quickViewOpen]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please log in to add items to your cart.");
      return;
    }

    if (stock < 1) {
      toast.error("This spirit is currently out of stock.");
      return;
    }

    const result = await addToCart({ product: _id, quantity: 1 });
    if (result.success) {
      toast.success("Added to your cart.");
    } else {
      toast.error(result.error?.response?.data?.message || "Could not add this item to your cart.");
    }
  };

  const handleWishlist = async () => {
    if (!user) {
      toast.error("Please log in to save items to your wishlist.");
      return;
    }

    const result = inWishlist
      ? await removeFromWishlist(wishlistItem?._id)
      : await addToWishlist(_id);

    if (result?.success) {
      toast.success(inWishlist ? "Removed from your wishlist." : "Added to your wishlist.");
    } else {
      toast.error(result?.error?.response?.data?.message || "Could not update your wishlist.");
    }
  };

  return (
    <>
      <motion.article
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        whileHover={shouldReduceMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-[#C8A04D]/15 bg-[linear-gradient(155deg,#15130f_0%,#0c0c0b_34%,#090909_100%)] shadow-[0_14px_36px_rgba(0,0,0,.22)] transition-[border-color,box-shadow] duration-500 hover:border-[#D8B46A]/45 hover:shadow-[0_24px_55px_rgba(200,160,77,.12)]"
      >
        <div className="pointer-events-none absolute inset-x-8 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#D8B46A]/55 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative shrink-0 overflow-hidden p-2.5 pb-0">
          <Link to={`/products/${_id}`} aria-label={`View ${name}`} className="block">
            <div className="relative flex h-[230px] items-end justify-center overflow-hidden rounded-[1.05rem] border border-white/[0.045] bg-[radial-gradient(ellipse_at_50%_32%,rgba(196,137,43,.2),transparent_47%),linear-gradient(150deg,#17130d_0%,#0b0a08_55%,#10100e_100%)] px-3 pt-2 sm:h-[238px]">
              <div className="pointer-events-none absolute inset-x-8 bottom-5 h-10 rounded-full bg-[#D89B36]/20 blur-2xl transition-all duration-700 group-hover:inset-x-5 group-hover:bg-[#D89B36]/30" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 to-transparent" />
              {imageUrl ? (
                <motion.img
                  src={imageUrl}
                  alt={name}
                  loading="lazy"
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.045, y: -3, rotate: -0.5 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-[1] h-[222px] max-w-[88%] rounded-[0.85rem] object-contain drop-shadow-[0_18px_16px_rgba(0,0,0,.55)] sm:h-[230px]"
                />
              ) : (
                <span className="mb-8 font-serif text-lg text-white/45">Image coming soon</span>
              )}
            </div>
          </Link>

          <span className="absolute left-5 top-5 z-10 rounded-full border border-[#D8B46A]/35 bg-[#090806]/80 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E0BD70] shadow-[0_4px_14px_rgba(0,0,0,.28)] backdrop-blur-md">
            {isSignature ? "Signature" : "Curated"}
          </span>

          <div className="absolute right-5 top-5 z-10 flex flex-col gap-2">
            <button
              type="button"
              aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={inWishlist}
              onClick={handleWishlist}
              className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-[0_4px_14px_rgba(0,0,0,.25)] backdrop-blur-md transition-all duration-300 ${inWishlist ? "border-[#D8B46A] bg-[#D8B46A]/15" : "border-white/15 bg-black/60 hover:border-[#D8B46A]/70 hover:bg-[#C8A04D]/15"}`}
            >
              <Heart size={16} className={inWishlist ? "fill-[#D8B46A] text-[#D8B46A]" : "text-white"} />
            </button>
            <button
              type="button"
              aria-label={`Quick view ${name}`}
              onClick={() => setQuickViewOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white shadow-[0_4px_14px_rgba(0,0,0,.25)] backdrop-blur-md transition-all duration-300 hover:border-[#D8B46A]/70 hover:bg-[#C8A04D]/15 hover:text-[#D8B46A]"
            >
              <Eye size={16} />
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4 pt-4 sm:p-[1.125rem] sm:pt-4">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D1A94F]">
              <span className="h-px w-4 bg-[#C8A04D]/70" />
              {brand?.name || category?.name || "Black Oak Society"}
            </p>
            <Link to={`/products/${_id}`} className="text-white transition-colors hover:text-[#F4E2B2]">
              <h3 className="line-clamp-2 min-h-[3.1rem] font-serif text-[1.08rem] font-semibold leading-[1.42] tracking-[-0.015em] text-[#F3EFE6]">{name}</h3>
            </Link>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
            <span className={`inline-flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.16em] ${stock > 0 ? "text-emerald-300/75" : "text-white/40"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${stock > 0 ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,.45)]" : "bg-white/25"}`} />
              {stock > 0 ? "In Stock" : "Out of stock"}
            </span>
            <span className="text-lg font-semibold tracking-wide text-[#D8B46A]">{formatPrice(price)}</span>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={stock < 1}
            className="mt-3.5 flex h-10 w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-[#E4C576]/75 bg-gradient-to-r from-[#D6B35E] via-[#C99B3F] to-[#B9832D] text-[13px] font-semibold text-[#17120a] shadow-[inset_0_1px_rgba(255,255,255,.28),0_5px_16px_rgba(180,130,42,.12)] transition-all duration-300 hover:border-[#F0D994] hover:brightness-110 hover:shadow-[0_8px_24px_rgba(200,160,77,.24)] disabled:cursor-not-allowed disabled:grayscale disabled:opacity-45"
          >
            <ShoppingBag size={16} />
            {stock > 0 ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </motion.article>

      {quickViewOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setQuickViewOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={`quick-view-${_id}`}
            className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl border border-[#C8A04D]/30 bg-[#10100F] shadow-[0_30px_100px_rgba(0,0,0,.7)] md:grid-cols-2"
          >
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close quick view"
              onClick={() => setQuickViewOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-black/60 p-2 text-white/75 hover:text-[#D8B46A]"
            >
              <X size={18} />
            </button>
            <div className="flex min-h-72 items-center justify-center bg-[radial-gradient(circle_at_top,rgba(200,160,77,.14),transparent_70%)] p-8">
              {imageUrl ? <img src={imageUrl} alt={name} className="max-h-80 rounded-[1.1rem] object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,.45)]" /> : <span className="font-serif text-white/45">Image coming soon</span>}
            </div>
            <div className="flex flex-col justify-center p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.28em] text-[#C8A04D]">{brand?.name || category?.name || "Black Oak Society"}</p>
              <h2 id={`quick-view-${_id}`} className="mt-3 text-3xl font-semibold text-white">{name}</h2>
              <p className="mt-4 line-clamp-5 text-sm leading-7 text-white/60">{description || "A carefully selected spirit from the Black Oak Society collection."}</p>
              <p className="mt-6 text-2xl font-semibold text-[#D8B46A]">{formatPrice(price)}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" onClick={handleAddToCart} disabled={stock < 1} className="rounded-full bg-[#C8A04D] px-6 py-3 text-sm font-semibold text-black transition hover:bg-[#E0BE73] disabled:cursor-not-allowed disabled:opacity-50">
                  {stock > 0 ? "Add to Cart" : "Out of Stock"}
                </button>
                <Link to={`/products/${_id}`} onClick={() => setQuickViewOpen(false)} className="rounded-full border border-[#C8A04D]/35 px-6 py-3 text-sm text-white transition hover:border-[#D8B46A] hover:text-[#D8B46A]">
                  View Details
                </Link>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}

export default ProductCard;
