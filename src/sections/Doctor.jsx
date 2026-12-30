import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaTooth,
  FaUserDoctor,
  FaGraduationCap,
  FaHeart,
  FaQuoteLeft,
} from "react-icons/fa6";

import { FaCheckCircle } from "react-icons/fa";

const Doctor = () => {
  return (
    <section
      id="doctor"
      className="relative isolate overflow-hidden bg-[#071E32] py-24 sm:py-28 lg:py-36"
    >
      {/* PREMIUM BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-secondary/15 blur-[150px]" />
        <div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-primary blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 order-2 lg:order-1"
          >
            {/* LABEL */}
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-secondary" />
              <span className="text-[10px] font-extrabold tracking-[3px] text-secondary">
                MEET YOUR DENTIST
              </span>
            </div>

            {/* HEADING */}
            <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-[60px]">
              Expertise Behind
              <br />
              <span className="text-[#43D5D1]">Every Smile.</span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
              At Dr Godge's Smile Dental Care, we believe every patient deserves
              attention, understanding and thoughtful dental care.
            </p>

            {/* DOCTOR NAME */}
            <div className="mt-9 border-l-[3px] border-secondary pl-5">
              <h3 className="font-display text-3xl text-white sm:text-4xl">
                Dr. Shubham Godge
              </h3>

              <p className="mt-2 text-xs font-bold tracking-[1.5px] text-secondary">
                DENTAL PROFESSIONAL
              </p>
            </div>

            {/* DESCRIPTION */}
            <p className="mt-6 max-w-lg text-sm leading-8 text-white/60">
              Dedicated to providing a welcoming dental experience with a focus
              on patient comfort, oral health and personalized treatment.
            </p>

            {/* HIGHLIGHTS */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: FaUserDoctor,
                  text: "Personalized Care",
                },
                {
                  icon: FaTooth,
                  text: "Modern Dentistry",
                },
                {
                  icon: FaHeart,
                  text: "Patient Comfort",
                },
                {
                  icon: FaCheckCircle,
                  text: "Individual Attention",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.text} className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-secondary">
                      <Icon size={15} />
                    </span>

                    <span className="text-xs font-semibold text-white/80">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <a
              href="#appointment"
              className="group mt-10 inline-flex items-center gap-4 rounded-full bg-secondary px-7 py-4 text-sm font-bold text-white shadow-lg shadow-secondary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#008F9B]"
            >
              Book an Appointment
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-1">
                <FaArrowRight size={12} />
              </span>
            </a>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 45, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
            className="relative order-1 mx-auto w-full max-w-[530px] lg:order-2"
          >
            {/* GLOW */}
            <div className="absolute inset-10 rounded-full bg-secondary/20 blur-[90px]" />

            {/* DECORATIVE CIRCLE */}
            <div className="absolute -right-5 top-10 h-[80%] w-[80%] rounded-full border border-secondary/30 sm:-right-10" />

            {/* IMAGE FRAME */}
            <div className="relative mx-auto aspect-[4/4.7] max-w-[440px] overflow-hidden rounded-t-[48%] rounded-b-[30px] border-[7px] border-white/10 bg-[#102D45] shadow-2xl sm:border-[10px]">
              <img
                src="/images/docter.png"
                alt="Dr. Shubham Godge - Smile Dental Care"
                loading="lazy"
                className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071E32]/60 via-transparent to-transparent" />
            </div>

            {/* FLOATING EXPERIENCE CARD */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-3 top-[25%] rounded-2xl border border-white/20 bg-white/95 p-4 shadow-2xl sm:-left-12 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7FA] text-secondary">
                  <FaTooth size={20} />
                </div>

                <div>
                  <p className="font-display text-2xl text-primary">1500+</p>
                  <p className="text-[9px] font-extrabold tracking-wider text-slate-400">
                    SMILES IN 3 YEARS
                  </p>
                </div>
              </div>
            </motion.div>

            {/* QUOTE CARD */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 right-0 max-w-[260px] rounded-2xl border border-white/20 bg-[#0D304A]/95 p-5 shadow-2xl backdrop-blur-xl sm:-right-8 sm:p-6"
            >
              <FaQuoteLeft className="text-xl text-secondary" />

              <p className="mt-3 font-display text-lg leading-snug text-white">
                Every smile deserves thoughtful care.
              </p>

              <p className="mt-3 text-[10px] font-bold tracking-wider text-white/50">
                DR GODGE'S SMILE DENTAL CARE
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Doctor;
