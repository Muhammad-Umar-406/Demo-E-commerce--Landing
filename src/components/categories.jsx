import {
  Laptop,
  Shirt,
  Smartphone,
  Headphones,
} from "lucide-react";

const categories = [
  {
    icon: <Laptop size={45} />,
    title: "Electronics",
  },
  {
    icon: <Shirt size={45} />,
    title: "Fashion",
  },
  {
    icon: <Smartphone size={45} />,
    title: "Mobiles",
  },
  {
    icon: <Headphones size={45} />,
    title: "Accessories",
  },
];

export default function Categories() {
  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-5xl font-black">
          Shop By Category
        </h2>

        <p className="text-center text-gray-500 mt-4">
          Find products you love
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {categories.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-10 text-center border hover:shadow-xl duration-500 hover:-translate-y-2"
            >

              <div
                className="text-blue-600 flex justify-center mb-6
                group-hover:scale-110 duration-300"
              >
                {item.icon}
              </div>

              <h3 className="text-xl font-bold">
                {item.title}
              </h3>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}