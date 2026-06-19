import { ArrowRight } from "lucide-react";

export default function OfferBanner() {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div
          className="relative overflow-hidden rounded-[40px]
          bg-gradient-to-r
          from-blue-700
          via-blue-600
          to-indigo-600"
        >

          {/* Glow */}
          <div className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-white/20 rounded-full blur-3xl" />

          <div className="grid lg:grid-cols-2 items-center">

            {/* LEFT */}
            <div className="p-10 lg:p-20">

              <span className="bg-white/20 text-white px-4 py-2 rounded-full">
                Limited Time Offer
              </span>

              <h2
                className="text-white
                text-5xl
                font-black
                mt-8"
              >
                Up To 50% OFF
              </h2>

              <p className="text-blue-100 mt-5 text-lg">

                Discover premium products with amazing deals.
                Shop before the offer ends.

              </p>

              <button
                className="mt-10 flex items-center gap-3
                bg-white
                text-blue-700
                px-8 py-4
                rounded-2xl
                font-bold
                hover:scale-105
                duration-300"
              >
                Shop Now
                <ArrowRight />
              </button>

            </div>

            {/* RIGHT */}
            <div className="p-10">

              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
                alt="offer"
                className="rounded-[30px] shadow-2xl"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}