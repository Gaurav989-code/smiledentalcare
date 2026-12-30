import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheck,
  FaTooth,
  FaUserDoctor,
  FaShieldHeart,
  FaHeart,
} from "react-icons/fa6";

const highlights = [
  {
    icon: FaTooth,
    title: "Advanced Dental Treatments",
    description: "Modern solutions for complete dental care.",
  },
  {
    icon: FaShieldHeart,
    title: "Hygiene & Patient Safety",
    description: "A clean and comfortable treatment environment.",
  },
  {
    icon: FaHeart,
    title: "Personalized Patient Care",
    description: "Every smile receives individual attention.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-secondary/5 blur-[100px]" />

      <div className="relative mx-auto grid max-w-[1450px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-14 xl:px-20">
        {/* LEFT IMAGE COMPOSITION */}
        <motion.div
          initial={{ opacity: 0, x: -45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto w-full max-w-[570px]"
        >
          {/* DECORATIVE BACKGROUND */}
          <div className="absolute -left-5 -top-5 h-40 w-40 rounded-tl-[60px] border-l-[3px] border-t-[3px] border-secondary/40 sm:-left-8 sm:-top-8" />

          {/* MAIN IMAGE */}
          <div className="relative aspect-[4/4.5] overflow-hidden rounded-[28px] bg-accent shadow-[0_25px_70px_rgba(7,59,100,0.13)]">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1100&q=85"
              alt="Modern dental clinic interior"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur-xl sm:bottom-7 sm:left-7 sm:right-7">
              <p className="text-xs font-bold tracking-[2px] text-white/70">
                YOUR SMILE IS OUR PRIORITY
              </p>
              <p className="mt-2 font-display text-2xl text-white sm:text-3xl">
                Care with Confidence.
              </p>
            </div>
          </div>

          {/* EXPERIENCE CARD */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-7 -right-2 z-10 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_15px_50px_rgba(7,59,100,0.15)] sm:-right-8 sm:p-6"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-secondary">
                <FaUserDoctor size={22} />
              </div>

              <div>
                <h3 className="font-display text-2xl text-primary">1500+</h3>
                <p className="mt-1 text-[10px] font-bold text-slate-400">
                  SMILES IN 3 YEARS
                </p>
              </div>
            </div>
          </motion.div>

          {/* DECORATIVE DOTS */}
          <div className="absolute -bottom-9 -left-5 grid grid-cols-4 gap-2 opacity-60">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="h-2 w-2 rounded-full bg-secondary" />
            ))}
          </div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 pt-5 lg:pt-0"
        >
          {/* SECTION LABEL */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-secondary" />

            <span className="text-[10px] font-extrabold tracking-[3px] text-secondary">
              GET TO KNOW US
            </span>
          </div>

          {/* HEADING */}
          <h2 className="font-display text-[39px] leading-[1.18] text-primary sm:text-5xl lg:text-[54px]">
            Dedicated to Your
            <br />
            <span className="text-secondary">Healthier Smile.</span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-7 text-sm leading-8 text-slate-500 sm:text-base">
            Welcome to Dr Godge's Smile Dental Care, where your oral health and
            comfort come first. We are committed to providing thoughtful dental
            care in a modern, welcoming and comfortable environment.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-500 sm:text-base">
            Led by Dr. Shubham Godge, our clinic focuses on helping patients
            achieve healthier smiles through personalized treatment and modern
            dental solutions.
          </p>

          {/* HIGHLIGHTS */}
          <div className="mt-8 space-y-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.5 }}
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-secondary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-primary">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-6 text-slate-400 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="#services"
              className="group flex items-center gap-4 rounded-full bg-primary px-7 py-4 text-sm font-bold text-white shadow-lg shadow-primary/10 transition-all duration-300 hover:-translate-y-1 hover:bg-secondary"
            >
              Discover Our Treatments
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
                <FaArrowRight size={11} />
              </span>
            </a>

            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <FaCheck className="text-secondary" />
              Patient-focused care
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
