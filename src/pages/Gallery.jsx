import g1 from "../assets/gallery-1.webp";
import g2 from "../assets/gallery-2.webp";
import g3 from "../assets/gallery-3.webp";
import g4 from "../assets/gallery-4.webp";
import g5 from "../assets/gallery-5.webp";
import g6 from "../assets/gallery-6.webp";
import Reveal from "../components/Reveal";

const IMAGES = [
  { src: g1, label: "Kitchen" },
  { src: g2, label: "Dining Room" },
  { src: g3, label: "Dishes" },
  { src: g4, label: "The Team" },
  { src: g5, label: "The Lounge" },
  { src: g6, label: "The Hall" },
];

const Gallery = () => {
  return (
    <section id="gallery" className="bg-black py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-orange-500/10 text-orange-500 px-5 py-2 rounded-full font-semibold tracking-wider text-sm">
            GALLERY
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            A Look <span className="text-orange-500">Inside</span>
          </h2>
          <p className="mt-4 text-gray-400">
            Moments from the kitchen, the hearth, and the dining room.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-10 sm:mt-12">
          {IMAGES.map((img, i) => (
            <Reveal
              key={img.label}
              delay={i * 90}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-white/5"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={img.src}
                  alt={img.label}
                  loading="lazy"
                  className="cursor-pointer w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
              {/* Caption is always visible so it works on touch devices too */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 py-2.5 sm:px-4 sm:py-3">
                <span className="font-semibold text-xs sm:text-sm md:text-base text-white">
                  {img.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
