import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaUtensils,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">
          {/* Restaurant Info */}

          <div>
            <div className="flex items-center gap-2 mb-5">
              <FaUtensils className="text-3xl text-orange-500" />
              <h2 className="text-3xl font-bold text-white">Foodie</h2>
            </div>

            <p className="leading-7 text-gray-400">
              Welcome to Foodie Restaurant where passion meets flavor.
              Experience premium dining with fresh ingredients, exceptional
              chefs and unforgettable moments.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 duration-300"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 duration-300"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-2xl text-white font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              <li>
                <a href="#hero" className="hover:text-orange-500 duration-300">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-orange-500 duration-300">
                  About
                </a>
              </li>

              <li>
                <a href="#menu" className="hover:text-orange-500 duration-300">
                  Menu
                </a>
              </li>

              <li>
                <a
                  href="#gallery"
                  className="hover:text-orange-500 duration-300"
                >
                  Gallery
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-orange-500 duration-300"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-2xl text-white font-semibold mb-6">Contact</h3>

            <div className="space-y-5">
              <div className="flex gap-4">
                <FaMapMarkerAlt className="text-orange-500 mt-1" />
                <p>123 Food Street, Hyderabad, India</p>
              </div>

              <div className="flex gap-4">
                <FaPhoneAlt className="text-orange-500 mt-1" />
                <p>+91 98765 43210</p>
              </div>

              <div className="flex gap-4">
                <FaEnvelope className="text-orange-500 mt-1" />
                <p>info@foodie.in</p>
              </div>
            </div>
          </div>

          {/* Opening Hours */}

          <div>
            <h3 className="text-2xl text-white font-semibold mb-6">
              Opening Hours
            </h3>

            <div className="space-y-3 text-gray-400">
              <p>Monday - Friday</p>
              <h4 className="text-white font-medium">10:00 AM - 10:00 PM</h4>

              <p className="mt-4">Saturday - Sunady</p>
              <h4 className="text-white font-medium">11:00 AM - 11:00 PM</h4>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center">
          <p className="text-gray-500">
            © {new Date().getFullYear()} Foodie Restaurant. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
