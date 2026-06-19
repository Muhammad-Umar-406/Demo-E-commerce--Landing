import { ArrowRight, ShoppingBag } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen pt-28 bg-gradient-to-b from-white to-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>

            <span
              className="
              inline-flex
              px-5 py-2
              rounded-full
              bg-blue-100
              text-blue-700
              font-medium
              mb-8"
            >
              🔥 Summer Collection 2026
            </span>

            <h1
              className="
              text-5xl
              md:text-7xl
              font-black
              leading-tight"
            >

              Shop The
              <span className="block text-blue-600">
                Latest Trends
              </span>

            </h1>

            <p
              className="
              mt-8
              text-gray-600
              text-lg
              leading-8
              max-w-xl"
            >
              Discover premium products,
              exclusive collections and
              unbeatable prices.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <button
                className="
                flex items-center gap-2
                bg-blue-600
                text-white
                px-8 py-4
                rounded-2xl
                hover:scale-105
                duration-300"
              >
                Shop Now
                <ArrowRight />
              </button>

              <button
                className="
                flex items-center gap-2
                border
                px-8 py-4
                rounded-2xl
                hover:bg-white"
              >
                Explore
                <ShoppingBag />
              </button>

            </div>

            {/* STATS */}
            <div className="flex gap-10 mt-16">

              <div>
                <h2 className="text-4xl font-black text-blue-600">
                  10K+
                </h2>

                <p className="text-gray-500">
                  Customers
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-blue-600">
                  500+
                </h2>

                <p className="text-gray-500">
                  Products
                </p>
              </div>

              <div>
                <h2 className="text-4xl font-black text-blue-600">
                  4.9★
                </h2>

                <p className="text-gray-500">
                  Rating
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center">

            <div
              className="
              absolute
              w-[500px]
              h-[500px]
              bg-blue-300
              rounded-full
              blur-[180px]
              opacity-30"
            />

            <div className="relative">

              <img
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
                alt="shopping"
                className="
                w-[520px]
                h-[620px]
                object-cover
                rounded-[40px]
                shadow-2xl"
              />

              <div
                className="
                absolute
                -left-6
                bottom-8
                bg-white
                p-5
                rounded-3xl
                shadow-xl"
              >

                <p className="text-gray-500">
                  Special Deal
                </p>

                <h3 className="font-black text-2xl">
                  50% OFF
                </h3>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;