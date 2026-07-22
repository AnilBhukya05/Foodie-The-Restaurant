import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaUtensils } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navbar, setNavbar] = useState(false);

  useEffect(() => {
    const changeBackground = () => {
      if (window.scrollY >= 80) {
        setNavbar(true);
      } else {
        setNavbar(false);
      }
    };

    window.addEventListener("scroll", changeBackground);

    return () => window.removeEventListener("scroll", changeBackground);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        navbar
          ? "bg-black/90 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 lg:px-10 h-20 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 text-white text-3xl font-bold"
        >
          <FaUtensils className="text-orange-500" />
          Foodie
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="text-white font-medium hover:text-orange-500 duration-300"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Button */}
        <a
          href="#contact"
          className="hidden md:inline-block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full duration-300 font-semibold"
        >
          Book Table
        </a>

        {/* Mobile Icon */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute left-0 top-full w-full bg-black/95 transition-all duration-500 overflow-hidden ${
          menuOpen ? "max-h-96 py-6" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-white text-lg hover:text-orange-500 duration-300"
              >
                {item.name}
              </a>
            </li>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="bg-orange-500 px-6 py-3 rounded-full text-white font-semibold hover:bg-orange-600 duration-300"
          >
            Book Table
          </a>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
