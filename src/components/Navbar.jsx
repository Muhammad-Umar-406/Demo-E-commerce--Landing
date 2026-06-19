import { useState } from "react";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    "Home",
    "Shop",
    "Categories",
    "Deals",
    "Contact",
  ];

  return (
    <nav
      className="
      fixed
      top-0
      left-0
      w-full
      z-50
      bg-white/90
      backdrop-blur-xl
      border-b"
    >

      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}
          <h1 className="text-3xl font-black">

            <span className="text-blue-600">
              Shop
            </span>

            X

          </h1>

          {/* Desktop Links */}
          <ul className="hidden md:flex gap-10">

            {links.map((link) => (
              <li key={link}>

                <a
                  href="#"
                  className="
                  text-gray-700
                  hover:text-blue-600
                  duration-300"
                >
                  {link}
                </a>

              </li>
            ))}

          </ul>

          {/* Right */}
          <div className="hidden md:flex items-center gap-4">

            <button
              className="
              p-3
              rounded-xl
              hover:bg-gray-100"
            >
              <Search size={20} />
            </button>

            <button
              className="
              relative
              p-3
              rounded-xl
              hover:bg-gray-100"
            >

              <ShoppingCart size={22} />

              

            </button>

            <button
              className="
              px-6
              py-3
              rounded-xl
              bg-blue-600
              text-white"
            >
              Login
            </button>

          </div>

          {/* Mobile */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      <div
        className={`
        overflow-hidden
        duration-300
        md:hidden
        ${open ? "max-h-[500px]" : "max-h-0"}
      `}
      >

        <div className="bg-white px-6 pb-8">

          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="
              block
              py-4
              text-gray-700"
            >
              {link}
            </a>
          ))}

          <button
            className="
            mt-4
            w-full
            py-3
            rounded-xl
            bg-blue-600
            text-white"
          >
            Login
          </button>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;