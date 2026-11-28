import { Minus, Plus, Trash2, PackageCheck } from "lucide-react";

const CartItem = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  if (!item?.product) return null;

  const {
    name,
    description,
    images,
    brand,
    category,
    price,
    comparePrice,
    stock,
  } = item.product;

  const image = images?.[0]?.url;
  const savings = Math.max(0, (comparePrice || price) - price);
  const lineTotal = item.quantity * item.price;

  const formatPrice = (v = 0) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(v);

  return (
    <article className="group relative overflow-hidden rounded-[1.6rem] border border-[#C89B3C]/15 bg-[linear-gradient(135deg,rgba(22,20,16,.94),rgba(10,10,10,.98)_62%)] p-4 shadow-[0_14px_40px_rgba(0,0,0,.2)] transition-all duration-500 hover:border-[#C89B3C]/35 sm:p-5">
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#D8B46A]/35 to-transparent opacity-70" />
      <div className="flex flex-col gap-5 lg:flex-row">
        <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-[1.15rem] border border-white/[0.06] bg-[radial-gradient(ellipse_at_50%_30%,rgba(200,155,60,.14),transparent_60%),linear-gradient(145deg,#16130e,#080808)] sm:h-56 lg:w-48">
          {image ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="h-full w-full rounded-[1.1rem] object-contain p-2 drop-shadow-[0_16px_16px_rgba(0,0,0,.45)] transition duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-serif text-sm text-white/40">Image coming soon</div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#C89B3C]/30 bg-[#C89B3C]/[0.06] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#D8B46A]">
              {brand?.name || "Premium"}
            </span>

            <span className="rounded-full border border-white/[0.07] bg-white/[0.035] px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-white/50">
              {category?.name || "Luxury"}
            </span>
          </div>

          <h4 className="mt-4 font-serif text-2xl font-medium leading-tight text-[#F4EFE4]">{name}</h4>

          <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-white/50">
            {description}
          </p>

          <div className={`mt-4 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 ${stock > 0 ? "border-emerald-400/15 bg-emerald-400/[0.045] text-emerald-300/80" : "border-red-300/15 bg-red-400/[0.045] text-red-300/75"}`}>
            <PackageCheck size={15} />
            <span className="text-[11px]">
              {stock > 0 ? `In Stock (${stock})` : "Out of Stock"}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center rounded-full border border-white/10 bg-black/25 p-1">
              <button
                type="button"
                aria-label={`Decrease quantity of ${name}`}
                onClick={() => onDecrease(item)}
                disabled={item.quantity <= 1}
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Minus size={18} />
              </button>

              <span className="min-w-10 px-2 text-center text-sm tabular-nums text-white">
                {item.quantity}
              </span>

              <button
                type="button"
                aria-label={`Increase quantity of ${name}`}
                onClick={() => onIncrease(item)}
                disabled={item.quantity >= stock}
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Plus size={18} />
              </button>
            </div>

            <button
              type="button"
              aria-label={`Remove ${name} from cart`}
              onClick={() => onRemove(item)}
              className="flex items-center gap-2 rounded-full px-3 py-2 text-xs text-white/45 transition hover:bg-red-400/[0.07] hover:text-red-300"
            >
              <Trash2 size={18} />
              Remove
            </button>
          </div>
        </div>

        <div className="min-w-[190px] border-t border-white/[0.08] pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Unit Price</p>
          <h3 className="mt-1.5 font-serif text-2xl text-[#F4EFE4]">{formatPrice(price)}</h3>

          {comparePrice > price && (
            <>
              <p className="mt-2 line-through text-white/35">
                {formatPrice(comparePrice)}
              </p>
              <p className="mt-1 text-xs text-emerald-300/80">
                Save {formatPrice(savings)}
              </p>
            </>
          )}

          <div className="my-5 h-px bg-gradient-to-r from-[#C89B3C]/25 to-transparent" />

          <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Line Total</p>
          <p className="mt-1.5 text-xl font-semibold tracking-wide text-[#D8B46A]">
            {formatPrice(lineTotal)}
          </p>
        </div>
      </div>
    </article>
  );
};

export default CartItem;
