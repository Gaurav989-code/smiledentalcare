import { motion } from "framer-motion";
import {
  FaShieldHeart,
  FaTooth,
  FaHeart,
  FaUserDoctor,
  FaCheck,
  FaArrowRight,

  FaClock,
} from "react-icons/fa6";

import { IoSparkles as FaSparkles } from "react-icons/io5";


const features = [
  {
    icon: FaShieldHeart,
    title: "Hygiene & Safety",
    description:
      "A clean clinical environment with attention to hygiene and patient safety.",
    number: "01",
  },
  {
    icon: FaTooth,
    title: "Modern Dental Care",
    description:
      "A range of dental treatments supported by modern dental equipment.",
    number: "02",
  },
  {
    icon: FaHeart,
    title: "Patient Comfort",
    description:
      "A welcoming approach that puts your comfort and concerns first.",
    number: "03",
  },
  {
    icon: FaUserDoctor,
    title: "Personalized Attention",
    description:
      "Treatment discussions and care plans based on individual dental needs.",
    number: "04",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-secondary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-secondary" />
            <span className="text-[10px] font-extrabold tracking-[3px] text-secondary">
              THE SMILE DIFFERENCE
            </span>
          </div>

          <h2 className="font-display text-4xl leading-tight text-primary sm:text-5xl lg:text-[58px]">
            Why Your Smile
            <br />
            <span className="text-secondary">Is in Good Hands.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            We believe quality dental care starts with understanding every
            patient. Our focus is on thoughtful treatment, comfort and a
            welcoming experience at every visit.
          </p>
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[440px] overflow-hidden rounded-[28px] bg-primary sm:min-h-[520px]"
          >
            <img
              src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1100&q=85"
              alt="Modern dental care and equipment"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#041D30]/90 via-[#041D30]/10 to-transparent" />

            {/* TOP BADGE */}
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2.5 backdrop-blur-xl sm:left-7 sm:top-7">
              <FaSparkles className="text-secondary" size={13} />
              <span className="text-[10px] font-bold tracking-wider text-white">
                CARE THAT MATTERS
              </span>
            </div>

            {/* IMAGE BOTTOM CONTENT */}
            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
              <p className="text-[10px] font-bold tracking-[3px] text-secondary">
                DR GODGE'S SMILE DENTAL CARE
              </p>

              <h3 className="mt-3 max-w-sm font-display text-3xl leading-tight text-white sm:text-4xl">
                Your comfort is at the heart of our care.
              </h3>

              <p className="mt-4 max-w-sm text-xs leading-7 text-white/70 sm:text-sm">
                A welcoming environment where your dental concerns receive
                thoughtful attention.
              </p>
            </div>
          </motion.div>

          {/* RIGHT FEATURE CARDS */}
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  className="group relative overflow-hidden rounded-[22px] border border-slate-100 bg-[#F7FBFC] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-secondary/30 hover:bg-white hover:shadow-[0_20px_50px_rgba(7,59,100,0.08)] sm:p-7"
                >
                  <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-secondary/5 transition-transform duration-500 group-hover:scale-150" />

                  <div className="relative flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-secondary shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon size={20} />
                    </div>

                    <span className="font-display text-xl text-slate-200 transition-colors group-hover:text-secondary/40">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="relative mt-7 font-display text-[23px] leading-tight text-primary">
                    {feature.title}
                  </h3>

                  <p className="relative mt-3 text-xs leading-7 text-slate-500 sm:text-sm">
                    {feature.description}
                  </p>

                  <div className="mt-6 h-[2px] w-9 rounded-full bg-secondary transition-all duration-500 group-hover:w-16" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM CTA PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-10 overflow-hidden rounded-[25px] bg-primary px-6 py-9 sm:px-10 lg:px-14"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full border border-white/10" />

          <div className="relative flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-secondary">
                <FaSparkles size={13} />
                <span className="text-[10px] font-extrabold tracking-[2px]">
                  LET'S TAKE CARE OF YOUR SMILE
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl leading-tight text-white sm:text-3xl lg:text-4xl">
                Ready for a healthier smile?
              </h3>

              <p className="mt-3 text-xs text-white/60 sm:text-sm">
                Take the first step towards better oral health.
              </p>
            </div>

            <a
              href="#appointment"
              className="group flex shrink-0 items-center gap-4 rounded-full bg-secondary px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#008F9B] hover:shadow-xl hover:shadow-secondary/20"
            >
              Book Your Visit
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-1">
                <FaArrowRight size={12} />
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
