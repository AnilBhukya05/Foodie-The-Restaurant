import { useState } from "react";
import { FaLeaf, FaPepperHot } from "react-icons/fa";
import Reveal from "../components/Reveal";

const CATEGORIES = ["Starters", "Main Course", "Desserts", "Drinks"];

const MENU_ITEMS = {
  Starters: [
    {
      name: "Charred Octopus",
      desc: "smoked chili, lime butter, coriander",
      price: "₹650",
      spicy: true,
    },
    {
      name: "Burrata & Heirloom Tomato",
      desc: "basil oil, aged balsamic",
      price: "₹520",
      veg: true,
    },
    {
      name: "Crispy Corn Fritters",
      desc: "chipotle mayo, spring onion",
      price: "₹380",
      veg: true,
    },
    {
      name: "Tandoori Prawns",
      desc: "yogurt marinade, mint chutney",
      price: "₹720",
      spicy: true,
    },
    {
      name: "Wild Mushroom Bruschetta",
      desc: "confit garlic, parmesan crisp",
      price: "₹450",
      veg: true,
    },
    {
      name: "Smoked Chicken Wings",
      desc: "chipotle glaze, blue cheese dip",
      price: "₹580",
      spicy: true,
    },
  ],
  "Main Course": [
    {
      name: "Dry-Aged Ribeye",
      desc: "28 days, bone marrow jus, charred greens",
      price: "₹1,850",
    },
    {
      name: "Wood-Fired Salmon",
      desc: "citrus glaze, fennel salad",
      price: "₹1,150",
    },
    {
      name: "Truffle Mushroom Risotto",
      desc: "parmesan, black truffle oil",
      price: "₹890",
      veg: true,
    },
    {
      name: "Slow-Braised Lamb Shank",
      desc: "red wine jus, root vegetables",
      price: "₹1,450",
      spicy: true,
    },
    {
      name: "Butter Chicken",
      desc: "tomato-cashew gravy, charcoal naan",
      price: "₹780",
      spicy: true,
    },
    {
      name: "Grilled Paneer Tikka Masala",
      desc: "smoked spices, saffron rice",
      price: "₹680",
      veg: true,
      spicy: true,
    },
  ],
  Desserts: [
    {
      name: "Burnt Honey Tart",
      desc: "brown butter, sea salt",
      price: "₹420",
      veg: true,
    },
    {
      name: "Dark Chocolate Fondant",
      desc: "vanilla bean ice cream",
      price: "₹450",
      veg: true,
    },
    {
      name: "Basque Cheesecake",
      desc: "berry compote",
      price: "₹400",
      veg: true,
    },
    {
      name: "Caramelized Banana Tart",
      desc: "rum caramel, toasted pecans",
      price: "₹380",
      veg: true,
    },
    {
      name: "Pistachio Kulfi",
      desc: "rose syrup, crushed pistachio",
      price: "₹340",
      veg: true,
    },
  ],
  Drinks: [
    {
      name: "Smoked Old Fashioned",
      desc: "bourbon, applewood smoke",
      price: "₹750",
    },
    {
      name: "House Sangria",
      desc: "red wine, seasonal fruit",
      price: "₹550",
      veg: true,
    },
    {
      name: "Cold Brew Espresso Tonic",
      desc: "citrus, tonic water",
      price: "₹320",
      veg: true,
    },
    {
      name: "Spiced Masala Mojito",
      desc: "mint, lime, ginger spice",
      price: "₹380",
      veg: true,
    },
    {
      name: "Charcoal Lemonade",
      desc: "activated charcoal, fresh lime",
      price: "₹280",
      veg: true,
    },
  ],
};

const Menu = () => {
  const [active, setActive] = useState("Starters");

  return (
    <section id="menu" className="bg-[#0c0c0c] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-orange-500/10 text-orange-500 px-5 py-2 rounded-full font-semibold tracking-wider text-sm">
            OUR MENU
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Dishes Worth <span className="text-orange-500">Savoring</span>
          </h2>
          <p className="mt-4 text-gray-400">
            A rotating menu built around what's fresh, finished on the grill.
          </p>
        </Reveal>

        {/* Tabs */}
        <Reveal
          delay={120}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`cursor-pointer px-6 py-3 rounded-full font-semibold text-sm sm:text-base transition duration-300 ${
                active === cat
                  ? "bg-orange-500 text-white"
                  : "bg-white/5 text-gray-300 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Items */}
        <div className="cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {MENU_ITEMS[active].map((item, i) => (
            <Reveal
              key={`${active}-${item.name}`}
              delay={i * 80}
              className="flex justify-between items-start gap-4 bg-white/5 hover:bg-white/[0.08] transition duration-300 rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-white font-semibold text-lg">
                    {item.name}
                  </h3>
                  {item.veg && (
                    <FaLeaf
                      className="text-green-500 text-sm"
                      title="Vegetarian"
                    />
                  )}
                  {item.spicy && (
                    <FaPepperHot
                      className="text-orange-500 text-sm"
                      title="Spicy"
                    />
                  )}
                </div>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <span className="text-orange-500 font-bold text-lg whitespace-nowrap">
                {item.price}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
