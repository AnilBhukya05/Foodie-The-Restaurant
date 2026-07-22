import hero from "../assets/hero.webp";
import { FaArrowRight } from "react-icons/fa";
import Counter from "../components/Counter";
import Reveal from "../components/Reveal";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden">
      {/* Background */}
      <img
        src={hero}
        alt="Restaurant interior"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center min-h-screen pt-24 pb-40 sm:pt-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <Reveal>
              <h1 className="mt-8 text-white font-extrabold leading-tight text-4xl sm:text-5xl md:text-7xl">
                Taste the <span className="text-orange-500">Finest Food</span>
                <br />
                Experience
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-8 text-base sm:text-lg text-gray-300 leading-8 sm:leading-9">
                Experience handcrafted dishes prepared by our master chefs using
                only the freshest ingredients in an elegant atmosphere where
                every meal becomes a memorable experience.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-10">
                <a
                  href="#menu"
                  className="group relative overflow-hidden bg-orange-500 hover:bg-orange-600 transition-all duration-300 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-white font-semibold flex items-center gap-3 shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 active:scale-95"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Explore Menu
                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                  {/* Diagonal light sweep on hover */}
                  <span className="absolute inset-0 z-0 -translate-x-full skew-x-12 bg-white/25 transition-transform duration-700 ease-out group-hover:translate-x-full" />
                </a>
                <a
                  href="#contact"
                  className="group relative overflow-hidden border border-white/80 hover:border-white transition-all duration-300 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-white font-semibold hover:-translate-y-0.5 hover:shadow-xl hover:shadow-white/10 active:translate-y-0 active:scale-95"
                >
                  <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                    Book Table
                  </span>
                  {/* White fill sweeps in from the left on hover */}
                  <span className="absolute inset-0 z-0 -translate-x-full bg-white transition-transform duration-500 ease-out group-hover:translate-x-0" />
                </a>
              </div>
            </Reveal>

            {/* Stats */}
            <Reveal delay={360}>
              <div className="flex flex-wrap justify-center gap-14 sm:gap-20 mt-16 mb-8">
                <div className="text-center">
                  <h2 className="text-5xl sm:text-6xl font-bold text-orange-500">
                    <Counter end={15} suffix="+" />
                  </h2>
                  <p className="text-gray-300 mt-3">Years Experience</p>
                </div>

                <div className="text-center">
                  <h2 className="text-5xl sm:text-6xl font-bold text-orange-500">
                    <Counter end={50} suffix="K+" />
                  </h2>
                  <p className="text-gray-300 mt-3">Happy Customers</p>
                </div>

                <div className="text-center">
                  <h2 className="text-5xl sm:text-6xl font-bold text-orange-500">
                    <Counter end={120} suffix="+" />
                  </h2>
                  <p className="text-gray-300 mt-3">Premium Dishes</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
