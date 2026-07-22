import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";
import Reveal from "../components/Reveal";

const INFO = [
  {
    icon: <FaMapMarkerAlt />,
    title: "Location",
    lines: ["12th Lane, Jubilee Hills", "Hyderabad, Telangana 500033"],
  },
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    lines: ["+91 40 1234 5678"],
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    lines: ["info@foodie.in"],
  },
  {
    icon: <FaClock />,
    title: "Hours",
    lines: ["Mon – Fri, 10:00 – 22:00", "Sat – Sun, 11:00 – 23:00"],
  },
];

const EMPTY_FORM = { name: "", email: "", guests: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    // Stops the browser's native form submission (which is what causes
    // a full page reload) — everything after this is handled by React.
    e.preventDefault();

    // Wire this up to your booking API or email service of choice.
    setSubmitted(true);
    setForm(EMPTY_FORM);

    // Hide the confirmation message after a few seconds.
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="bg-[#0c0c0c] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-orange-500/10 text-orange-500 px-5 py-2 rounded-full font-semibold tracking-wider text-sm">
            GET IN TOUCH
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white">
            Book Your <span className="text-orange-500">Table</span>
          </h2>
          <p className="mt-4 text-gray-400">
            Reserve online or reach out directly — we'll confirm within the
            hour.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mt-14">
          {/* Info cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {INFO.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 100}
                className="bg-white/5 rounded-2xl p-6 flex gap-4"
              >
                <span className="shrink-0 w-11 h-11 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center">
                  {item.icon}
                </span>
                <div>
                  <h3 className="text-white font-semibold">{item.title}</h3>
                  {item.lines.map((l) => (
                    <p key={l} className="text-gray-400 text-sm mt-1">
                      {l}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}

            <Reveal
              delay={400}
              className="rounded-2xl overflow-hidden h-56 sm:h-64 lg:h-72"
            >
              <iframe
                title="Restaurant location map"
                src="https://www.google.com/maps?q=Jubilee%20Hills%2C%20Hyderabad&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={150} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-white/5 rounded-3xl p-6 sm:p-10 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="text-sm text-gray-300">
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="mt-2 w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-orange-500 outline-none transition"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm text-gray-300">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@email.com"
                    className="mt-2 w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-orange-500 outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="guests" className="text-sm text-gray-300">
                  Number of guests
                </label>
                <input
                  id="guests"
                  name="guests"
                  type="number"
                  min="1"
                  value={form.guests}
                  onChange={handleChange}
                  placeholder="2"
                  className="mt-2 w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-orange-500 outline-none transition"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-sm text-gray-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Preferred date, time, or any special requests..."
                  className="mt-2 w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:border-orange-500 outline-none transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="cursor-pointer w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 transition duration-300 px-8 py-4 rounded-full text-white font-semibold"
              >
                Send Request
                <FaPaperPlane />
              </button>

              {submitted && (
                <p className="flex items-center gap-2 text-green-500 text-sm pt-2">
                  <FaCheckCircle />
                  Thanks! Your reservation request has been noted — we'll
                  confirm by email shortly.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
