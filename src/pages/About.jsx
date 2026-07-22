import about from "../assets/about.webp";
import { FaAward, FaLeaf, FaClock, FaFire, FaArrowRight } from "react-icons/fa";
import Reveal from "../components/Reveal";

const FEATURES = [
  {
    icon: <FaAward />,
    title: "Award-Winning Chefs",
    desc: "Trained across three continents, plating food with real craft.",
  },
  {
    icon: <FaLeaf />,
    title: "Farm-Fresh Ingredients",
    desc: "Sourced daily from local growers — nothing sits in a freezer.",
  },
  {
    icon: <FaFire />,
    title: "Open-Flame Kitchen",
    desc: "Every dish finished over live fire for real depth of flavor.",
  },
  {
    icon: <FaClock />,
    title: "15+ Years Serving",
    desc: "A neighborhood favorite since 2011, still family-run today.",
  },
];

const About = () => {
  return (
    <section id="about" className="bg-black py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-6 lg:gap-x-14 lg:gap-y-6 items-start lg:items-center">
        {/* "OUR STORY" badge — first on mobile, top-right column on desktop */}
        <Reveal className="order-1 lg:order-none lg:col-start-2 lg:row-start-1">
          <span className="inline-block bg-orange-500/10 text-orange-500 px-5 py-2 rounded-full font-semibold tracking-wider text-sm">
            OUR STORY
          </span>
        </Reveal>

        {/* Image — second on mobile, spans full height of the left column on desktop */}
        <Reveal className="relative order-2 lg:order-none lg:col-start-1 lg:row-start-1 lg:row-span-2">
          <div className="rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
            <img
              src={about}
              alt="Chef preparing a dish in the kitchen"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden sm:flex absolute -bottom-8 -right-4 lg:right-4 bg-orange-500 rounded-2xl px-8 py-6 flex-col items-center shadow-xl shadow-orange-500/20">
            <span className="text-4xl font-extrabold text-white">4.8</span>
            <span className="text-white/90 text-sm mt-1">Avg. Rating</span>
          </div>
        </Reveal>

        {/* Heading, paragraph, features, button — third on mobile, bottom-right column on desktop */}
        <div className="order-3 lg:order-none lg:col-start-2 lg:row-start-2">
          <Reveal delay={100}>
            <h2 className="mt-2 lg:mt-0 text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white">
              A Kitchen Built on{" "}
              <span className="text-orange-500">Passion</span>
            </h2>

            <p className="mt-6 text-gray-300 leading-relaxed">
              Foodie started as a single table and a wood-fired grill. Today
              we're still cooking the same way — honest ingredients, real
              technique, and a dining room that feels like someone's home. Every
              plate that leaves our kitchen carries that same intent.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
            {FEATURES.map((f, i) => (
              <Reveal
                key={f.title}
                delay={150 + i * 100}
                className="flex gap-4 items-start"
              >
                <span className="shrink-0 w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 text-xl flex items-center justify-center">
                  {f.icon}
                </span>
                <div>
                  <h3 className="text-white font-semibold">{f.title}</h3>
                  <p className="text-gray-400 text-sm mt-1 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={550}>
            <a
              href="#menu"
              className="group relative inline-flex items-center gap-2 mt-10 overflow-hidden bg-orange-500 hover:bg-orange-600 transition-colors duration-300 px-8 py-4 rounded-full text-white font-semibold"
            >
              <span className="relative z-10 flex items-center gap-2">
                Discover Our Menu
                <FaArrowRight className="w-0 opacity-0 -translate-x-2 transition-all duration-300 ease-out group-hover:w-4 group-hover:opacity-100 group-hover:translate-x-0" />
              </span>
              {/* Diagonal light sweep on hover */}
              <span className="absolute inset-0 z-0 -translate-x-full skew-x-12 bg-white/25 transition-transform duration-700 ease-out group-hover:translate-x-full" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
