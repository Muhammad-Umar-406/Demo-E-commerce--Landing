import {
  Code2,
  Palette,
  Smartphone,
} from "lucide-react";

const cards = [
  {
    icon: <Code2 size={40} />,
    title: "Web Development",
    desc: "Modern websites using React, Tailwind and clean architecture.",
  },

  {
    icon: <Palette size={40} />,
    title: "UI / UX Design",
    desc: "Beautiful interfaces with smooth user experience.",
  },

  {
    icon: <Smartphone size={40} />,
    title: "Responsive Design",
    desc: "Fully responsive layouts for mobile and desktop.",
  },
];

const Cards = () => {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">

          <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-medium">
            My Services
          </span>

          <h2 className="mt-6 text-5xl font-black">
            What I Build
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Fast, modern and visually attractive websites
            with premium user experience.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {cards.map((card, index) => (
            <div
              key={index}
              className="group p-8 rounded-[32px]
              border border-gray-200
              bg-white
              hover:-translate-y-3
              hover:shadow-2xl
              duration-500"
            >

              <div
                className="w-20 h-20 rounded-3xl
                bg-blue-50
                text-blue-600
                flex items-center justify-center
                group-hover:rotate-6
                duration-500"
              >
                {card.icon}
              </div>

              <h3 className="text-2xl font-bold mt-8">
                {card.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                {card.desc}
              </p>

              <button
                className="mt-8 text-blue-600
                font-semibold
                hover:translate-x-2
                duration-300"
              >
                Learn More →
              </button>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Cards;