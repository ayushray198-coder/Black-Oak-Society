import { useState } from "react";
import { toast } from "react-hot-toast";
import { Keyboard, Mousewheel } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import FeaturedCard from "./FeaturedCard";
import FeaturedNavigation from "./FeaturedNavigation";
import useFeaturedProducts from "../../hooks/useFeaturedProducts";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";

function FeaturedSlider() {
    const [swiper, setSwiper] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const { addToCart } = useCart();
    const { user } = useAuth();
    const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

    const {
        products,
        loading,
        error,
        refetch,
    } = useFeaturedProducts();

    // Add To Cart Handler
    const handleAddToCart = async (productId) => {
        if (!user) {
            toast.error("Please log in to add items to your cart.");
            return;
        }

        const result = await addToCart({
            product: productId,
            quantity: 1,
        });

        if (result.success) toast.success("Added to your cart.");
        else toast.error(result.error?.response?.data?.message || "Could not add this item to your cart.");
    };

    const handleWishlist = async (productId) => {
        if (!user) {
            toast.error("Please log in to save items to your wishlist.");
            return;
        }

        const existingItem = wishlist.find((item) => item.product?._id === productId);
        const isSaved = isInWishlist(productId);
        const result = isSaved
            ? await removeFromWishlist(existingItem?._id)
            : await addToWishlist(productId);

        if (result?.success) toast.success(isSaved ? "Removed from your wishlist." : "Added to your wishlist.");
        else toast.error(result?.error?.response?.data?.message || "Could not update your wishlist.");
    };

    if (loading) {
        return (
            <div className="flex min-h-[500px] items-center justify-center">
                <div className="flex flex-col items-center gap-5">
                    <div className="h-14 w-14 animate-spin rounded-full border-2 border-white/10 border-t-[#C89B3C]" />

                    <p className="text-sm uppercase tracking-[0.35em] text-white/60">
                        Loading Collection...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-[500px] items-center justify-center">
                <div className="flex max-w-md flex-col items-center rounded-3xl border border-red-500/20 bg-red-500/5 p-8 text-center backdrop-blur-xl">

                    <h3 className="text-xl font-semibold text-white">
                        Failed to load collection
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/60">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={refetch}
                        className="mt-8 rounded-full border border-[#C89B3C]/40 bg-[#C89B3C] px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_35px_rgba(200,155,60,0.35)]"
                    >
                        Try Again
                    </button>

                </div>
            </div>
        );
    }

    if (!products.length) {
        return (
            <div className="flex min-h-[500px] items-center justify-center">
                <div className="text-center">

                    <h3 className="text-2xl font-semibold text-white">
                        No Featured Products
                    </h3>

                    <p className="mt-4 text-white/60">
                        Featured products will appear here once available.
                    </p>

                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full overflow-hidden">

            <Swiper
                modules={[Keyboard, Mousewheel]}
                onSwiper={setSwiper}
                onSlideChange={(swiperInstance) => setActiveIndex(swiperInstance.realIndex)}
                keyboard={{ enabled: true }}
                mousewheel={{ forceToAxis: true }}
                watchOverflow
                speed={900}
                spaceBetween={28}
                slidesPerView={1}
                breakpoints={{
                    640: {
                        slidesPerView: 1,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 24,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 28,
                    },
                    1536: {
                        slidesPerView: 4,
                        spaceBetween: 28,
                    },
                }}
                className="featured-swiper !overflow-hidden !pb-8"
            >
                {products.map((product) => (
                    <SwiperSlide
                        key={product._id || product.id}
                    >
                        <FeaturedCard
                            product={product}
                            handleAddToCart={handleAddToCart}
                            handleWishlist={handleWishlist}
                            isWishlisted={isInWishlist(product._id)}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            <div className="mt-10 flex justify-center">
                <FeaturedNavigation
                    swiper={swiper}
                    activeIndex={activeIndex}
                    totalSlides={products.length}
                />
            </div>

        </div>
    );
}

export default FeaturedSlider;
