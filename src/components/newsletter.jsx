import { Send } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-5xl mx-auto px-6">

        <div
          className="rounded-[40px]
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          p-10 md:p-16
          text-center"
        >

          <h2 className="text-white text-5xl font-black">
            Join Our Newsletter
          </h2>

          <p className="text-blue-100 mt-5">
            Get updates about new arrivals and exclusive offers.
          </p>

          <div
            className="mt-10
            flex flex-col md:flex-row
            gap-4"
          >

            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 p-5 rounded-2xl outline-none bg-white"
            />

            <button
              className="flex justify-center items-center gap-2
              bg-white
              text-blue-700
              px-8
              rounded-2xl
              font-bold"
            >
              Subscribe
              <Send size={18} />
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}