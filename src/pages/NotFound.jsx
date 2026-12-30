import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaTooth,
  FaArrowRight,
  FaHouse,
  FaPhone,
  FaMagnifyingGlass,
} from "react-icons/fa6";

const NotFound = () => {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#F1F9FB] px-5 pb-16 pt-32 sm:px-8 lg:pt-36">
      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[450px] w-[450px] rounded-full bg-secondary/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-primary/10 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-[1250px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center lg:text-left"
        >
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white px-5 py-3 text-[10px] font-extrabold tracking-[2px] text-secondary shadow-sm">
            <FaMagnifyingGlass size={12} />
            PAGE NOT FOUND
          </div>

          <h1 className="font-display text-[100px] leading-none text-primary sm:text-[140px] lg:text-[170px]">
            4<span className="text-secondary">0</span>4
          </h1>

          <h2 className="mt-5 font-display text-3xl leading-tight text-primary sm:text-4xl lg:text-5xl">
            Oops! This page
            <span className="block text-secondary">needs a little care.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-slate-500 sm:text-base lg:mx-0">
            The page you're looking for may have moved, been removed or doesn't
            exist. Let's help you find your way back to a healthy smile.
          </p>

          {/* ACTIONS */}
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
            <Link
              to="/"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-secondary"
            >
              <FaHouse size={14} />
              Back to Home
              <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/#services"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-primary/15 bg-white px-7 py-4 text-sm font-extrabold text-primary transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:text-secondary"
            >
              Explore Treatments
            </Link>
          </div>

          {/* PHONE */}
          <a
            href="tel:08167676267"
            className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-slate-500 transition-colors hover:text-secondary"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <FaPhone size={13} />
            </span>
            Need help? 081676 76267
          </a>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[500px]"
        >
          {/* MAIN CARD */}
          <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[40px] bg-primary shadow-[0_30px_90px_rgba(7,59,100,0.18)]">
            {/* DECORATIVE CIRCLES */}
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />

            <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-secondary/10" />

            <div className="absolute left-10 top-10 h-3 w-3 rounded-full bg-secondary" />

            <div className="absolute right-16 top-28 h-2 w-2 rounded-full bg-white/50" />

            <div className="absolute bottom-20 right-10 h-3 w-3 rounded-full bg-secondary/60" />

            {/* TOOTH ICON */}
            <motion.div
              animate={{
                y: [0, -18, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 flex h-52 w-52 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#43D5D1] shadow-2xl backdrop-blur-xl sm:h-64 sm:w-64"
            >
              <FaTooth className="text-[115px] sm:text-[145px]" />
            </motion.div>

            {/* FLOATING 404 */}
            <div className="absolute bottom-8 left-8 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl">
              <p className="font-display text-3xl text-white">404</p>
              <p className="mt-1 text-[9px] font-bold tracking-[2px] text-white/50">
                LOST YOUR WAY?
              </p>
            </div>

            {/* FLOATING BADGE */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-7 top-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-white shadow-xl"
            >
              <FaTooth size={27} />
            </motion.div>
          </div>

          {/* BOTTOM FLOATING LABEL */}
          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl border border-white bg-white px-5 py-4 shadow-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-secondary">
              <FaTooth size={17} />
            </span>

            <div>
              <p className="font-display text-base text-primary">
                Smile Dental Care
              </p>
              <p className="text-[9px] font-bold tracking-wider text-slate-400">
                HERE FOR YOUR SMILE
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default NotFound;
