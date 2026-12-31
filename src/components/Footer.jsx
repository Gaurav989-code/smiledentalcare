import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaTooth,
  FaPhone,
  FaLocationDot,
  FaArrowRight,
  FaArrowUp,
} from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/#home" },
    { name: "About Us", href: "/#about" },
    { name: "Treatments", href: "/#services" },
    { name: "Our Doctor", href: "/#doctor" },
    { name: "Gallery", href: "/#gallery" },
    { name: "Contact", href: "/#contact" },
  ];

  const treatments = [
    "Root Canal Treatment",
    "Dental Implants",
    "Clear Aligners",
    "Braces & Orthodontics",
    "Smile Design",
    "Teeth Whitening",
  ];

  // Smooth scroll to top without page reload
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative isolate overflow-hidden bg-[#071E32] text-white">
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[450px] w-[450px] rounded-full bg-secondary/10 blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-primary blur-[130px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* ================= TOP CTA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative isolate mt-5 overflow-hidden rounded-[2rem] bg-[#00A6B2] px-6 py-10 text-white sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:px-14"
        >
          {/* DECORATIVE CIRCLES */}
          <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full border border-white/20" />

          <div className="pointer-events-none absolute -bottom-28 right-20 -z-10 h-64 w-64 rounded-full bg-[#073B64]/15" />

          <div className="relative max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-white/75">
              DR GODGE'S SMILE DENTAL CARE
            </p>

            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Your smile deserves the best care.
              <span className="block text-[#073B64]">
                Let's make it brighter together.
              </span>
            </h2>
          </div>

          <Link
            to="/appointment"
            className="group relative mt-7 inline-flex shrink-0 items-center gap-4 rounded-full bg-[#073B64] px-6 py-4 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:shadow-xl lg:mt-0"
          >
            Book Appointment
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#073B64] transition duration-300 group-hover:translate-x-1 group-hover:rotate-45">
              <FaArrowRight />
            </span>
          </Link>
        </motion.div>

        {/* ================= MAIN FOOTER ================= */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr] lg:gap-10 lg:py-20">
          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/#home" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-white">
                <FaTooth size={25} />
              </div>

              <div>
                <h2 className="font-display text-xl leading-tight text-white">
                  Dr Godge's
                </h2>

                <p className="text-[10px] font-extrabold tracking-[2px] text-[#43D5D1]">
                  SMILE DENTAL CARE
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-8 text-white/55">
              Caring for your smile with attention, comfort and personalized
              dental care.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="tel:08167676267"
                aria-label="Call our clinic"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 hover:border-secondary hover:bg-secondary"
              >
                <FaPhone size={15} />
              </a>

              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 text-xs font-extrabold text-white transition-all duration-300 hover:bg-white hover:text-primary"
              >
                Book Appointment
                <FaArrowRight />
              </Link>
            </div>
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="mb-7 font-display text-xl text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-[#43D5D1]"
                  >
                    <FaArrowRight
                      size={10}
                      className="text-secondary transition-transform group-hover:translate-x-1"
                    />

                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* TREATMENTS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-7 font-display text-xl text-white">
              Our Treatments
            </h3>

            <ul className="space-y-4">
              {treatments.map((treatment) => (
                <li key={treatment}>
                  <Link
                    to="/#services"
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors duration-300 hover:text-[#43D5D1]"
                  >
                    <FaArrowRight
                      size={10}
                      className="text-secondary transition-transform group-hover:translate-x-1"
                    />

                    {treatment}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="mb-7 font-display text-xl text-white">
              Contact Details
            </h3>

            <div className="space-y-6">
              {/* PHONE */}
              <a
                href="tel:08167676267"
                className="group flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                  <FaPhone size={15} />
                </div>

                <div>
                  <p className="mb-1 text-[10px] font-extrabold tracking-wider text-white/40">
                    PHONE NUMBER
                  </p>

                  <p className="text-sm font-bold text-white/80 transition-colors group-hover:text-[#43D5D1]">
                    081676 76267
                  </p>
                </div>
              </a>

              {/* ADDRESS */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Dr+Godge%27s+Smile+Dental+Care+Sangamner"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                  <FaLocationDot size={16} />
                </div>

                <div>
                  <p className="mb-1 text-[10px] font-extrabold tracking-wider text-white/40">
                    CLINIC ADDRESS
                  </p>

                  <p className="text-sm leading-7 text-white/65 transition-colors group-hover:text-[#43D5D1]">
                    Second Floor, Top Ten Imperial, above Reliance Digital,
                    Suyog Colony, Sangamner, Maharashtra 422605
                  </p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>

        {/* ================= BOTTOM FOOTER ================= */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs leading-6 text-white/45">
            © {currentYear} Dr Godge's Smile Dental Care. All rights reserved.
          </p>

          {/* GTECH CREDIT */}
          <p className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-white/50">
            Crafted with
            <span className="text-secondary">♥</span>
            by
            <a
              href="https://gtech-solutions.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-white transition-colors duration-300 hover:text-[#43D5D1]"
            >
              GTech Solutions Pvt Ltd
            </a>
          </p>

          {/* BACK TO TOP */}
          <motion.button
            type="button"
            onClick={handleBackToTop}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Back to top"
            title="Back to top"
            className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#43D5D1] transition-all duration-300 hover:border-secondary hover:bg-secondary hover:text-white hover:shadow-lg hover:shadow-secondary/20"
          >
            <FaArrowUp
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
