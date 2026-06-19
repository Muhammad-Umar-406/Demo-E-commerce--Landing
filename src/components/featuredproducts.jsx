import { Star, ShoppingCart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$89",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },

  {
    id: 2,
    name: "Gaming Mouse",
    price: "$59",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db",
  },

  {
    id: 3,
    name: "Smart Watch",
    price: "$149",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
  },

  {
    id: 4,
    name: "Laptop",
    price: "$899",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-600">
            Featured
          </span>

          <h2 className="text-5xl font-black mt-5">
            Trending Products
          </h2>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-[28px]
              overflow-hidden
              border
              bg-white
              hover:shadow-2xl
              duration-500"
            >

              <div className="overflow-hidden">

                <img
                  src={product.image}
                  alt={product.name}
                  className="h-[280px]
                  w-full
                  object-cover
                  group-hover:scale-110
                  duration-700"
                />

              </div>

              <div className="p-6">

                <div className="flex gap-1 text-yellow-400">

                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />

                </div>

                <h3 className="font-bold text-xl mt-4">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between mt-6">

                  <span className="text-2xl font-black text-blue-600">
                    {product.price}
                  </span>

                  <button
                    className="w-12 h-12 rounded-2xl
                    bg-blue-600
                    text-white
                    flex justify-center items-center
                    hover:scale-110
                    duration-300"
                  >
                    <ShoppingCart />
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}