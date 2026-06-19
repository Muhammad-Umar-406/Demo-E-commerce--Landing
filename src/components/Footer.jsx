export default function Footer() {
  return (
    <footer className="bg-black text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-4 gap-10">

          <div>
            <h2 className="text-4xl font-black">
              ShopX
            </h2>

            <p className="mt-5 text-gray-400">
              Premium ecommerce experience.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-5">
              Shop
            </h3>

            <div className="space-y-3 text-gray-400">
              <p>Men</p>
              <p>Women</p>
              <p>Accessories</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-5">
              Company
            </h3>

            <div className="space-y-3 text-gray-400">
              <p>About</p>
              <p>Contact</p>
              <p>Support</p>
            </div>
          </div>

          <div>

            <div className="flex flex-col items-start">

  <h3 className="font-bold mb-5">
    Follow Us
  </h3>

  <div className="flex flex-col gap-3 text-gray-400">

    <a
      href="#"
      className="hover:text-white duration-300"
    >
      Facebook
    </a>

    <a
      href="#"
      className="hover:text-white duration-300"
    >
      Instagram
    </a>

    <a
      href="#"
      className="hover:text-white duration-300"
    >
      Twitter
    </a>

    <a
      href="#"
      className="hover:text-white duration-300"
    >
      LinkedIn
    </a>

  </div>

</div>
          </div>

        </div>

        <div
          className="mt-16
          border-t border-white/10
          pt-8
          text-center
          text-gray-400"
        >
          © 2026 ShopX — All rights reserved
        </div>

      </div>

    </footer>
  );
}