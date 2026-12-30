import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCalendarCheck,
  FaStar,
  FaTooth,
  FaCheckCircle,
  FaPhone,
  FaArrowDown,
} from "react-icons/fa";
import clinicHero from "../assets/images/clinic-hero.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[780px] items-center overflow-hidden bg-primary pt-28 sm:min-h-[850px] lg:min-h-[850px] lg:pt-32"
    >
      {/* BACKGROUND IMAGE */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={clinicHero}
          alt="Modern interior of Dr Godge's Smile Dental Care clinic"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* DARK GRADIENT OVERLAY */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#041D30]/95 via-[#073B64]/80 to-[#073B64]/25" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#041D30]/75 via-transparent to-[#041D30]/20" />

      {/* DECORATIVE GLOW */}
      <div className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-[450px] w-[450px] rounded-full bg-secondary/20 blur-[130px]" />

      {/* MAIN CONTENT */}
      <div className="relative mx-auto w-full max-w-[1450px] px-5 pb-24 pt-16 sm:px-8 lg:px-14 lg:pb-28 xl:px-20">
        <div className="max-w-[790px]">
          {/* BRAND BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-xl"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-white">
              <FaTooth size={15} />
            </span>

            <span className="text-[10px] font-extrabold tracking-[2px] text-white sm:text-xs">
              DR GODGE'S SMILE DENTAL CARE
            </span>

            <span className="h-2 w-2 rounded-full bg-secondary shadow-[0_0_12px_#00A6B2]" />
          </motion.div>

          {/* MAIN HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-display text-[52px] leading-[1.08] tracking-[-1px] text-white sm:text-[68px] lg:text-[78px] xl:text-[88px]"
          >
            A Beautiful Smile.
            <br />
            <span className="text-[#46D8D5]">A Healthier You.</span>
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-7 max-w-[570px] text-sm leading-8 text-white/75 sm:text-base lg:text-[17px]"
          >
            Discover exceptional dental care in a modern, comfortable
            environment. From routine checkups to advanced treatments, we're
            here to help you smile with confidence.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#appointment"
              className="group flex items-center gap-4 rounded-full bg-secondary px-6 py-4 text-sm font-extrabold text-white shadow-[0_10px_35px_rgba(0,166,178,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#008F9B] sm:px-8"
            >
              <FaCalendarCheck size={17} />
              Book Appointment
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1">
                <FaArrowRight size={12} />
              </span>
            </a>

            <a
              href="#services"
              className="group flex items-center gap-3 rounded-full border border-white/40 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-primary"
            >
              Explore Treatments
              <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* TRUST INFORMATION */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/20 pt-7"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-secondary backdrop-blur-md">
                <FaTooth size={19} />
              </div>

              <div>
                <p className="text-lg font-extrabold text-white">1500+</p>
                <p className="text-[11px] text-white/65">Smiles in 3 years</p>
              </div>
            </div>

            <div className="h-9 w-px bg-white/20" />

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-secondary backdrop-blur-md">
                <FaCheckCircle size={18} />
              </div>

              <div>
                <p className="text-sm font-extrabold text-white">
                  Modern Clinic
                </p>
                <p className="text-[11px] text-white/65">
                  Patient-focused care
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* GOOGLE RATING CARD */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.8 }}
        className="absolute bottom-8 right-5 z-20 hidden rounded-2xl border border-white/20 bg-white/95 p-5 shadow-2xl backdrop-blur-xl sm:block lg:bottom-16 lg:right-12 xl:right-20"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
            <FaStar size={21} />
          </div>

          <div>
            <p className="text-xs font-bold text-slate-400">GOOGLE REVIEWS</p>

            <div className="mt-1 flex items-center gap-2">
              <span className="text-xl font-extrabold text-primary">5.0</span>

              <div className="flex gap-0.5 text-[#F5B820]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} size={12} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Based on 420 Google reviews
        </p>
      </motion.div>

      {/* BOTTOM SCROLL INDICATOR */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-white/65 transition-colors hover:text-white"
      >
        <span className="text-[9px] font-bold tracking-[3px]">
          SCROLL TO EXPLORE
        </span>

        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <FaArrowDown size={13} />
        </motion.span>
      </motion.a>
    </section>
  );
};

export default Hero;
