import { Star } from "lucide-react";

const reviews = [
  {
    name: "Ali Khan",
    role: "Verified Buyer",
    text: "Amazing quality and delivery was super fast.",
  },

  {
    name: "Ahmed",
    role: "Customer",
    text: "Products were exactly the same as shown.",
  },

  {
    name: "Umar",
    role: "Regular Customer",
    text: "Smooth experience and beautiful website.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-600">
            Reviews
          </span>

          <h2 className="text-5xl font-black mt-6">
            What Customers Say
          </h2>

          <p className="text-gray-500 mt-4">
            Trusted by happy customers
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

          {reviews.map((item, index) => (
            <div
              key={index}
              className="rounded-[32px]
              border
              p-8
              hover:-translate-y-2
              hover:shadow-xl
              duration-500"
            >

              <div className="flex gap-1 text-yellow-400">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    fill="currentColor"
                    size={18}
                  />
                ))}

              </div>

              <p
                className="mt-8
                text-gray-600
                leading-8"
              >
                "{item.text}"
              </p>

              <div className="mt-10 flex items-center gap-4">

                <div
                  className="w-14 h-14 rounded-full
                  bg-blue-600
                  text-white
                  flex items-center justify-center
                  text-xl font-bold"
                >
                  {item.name[0]}
                </div>

                <div>

                  <h3 className="font-bold">
                    {item.name}
                  </h3>

                  <p className="text-gray-500">
                    {item.role}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}