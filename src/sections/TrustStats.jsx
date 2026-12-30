
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  FaTooth,
  FaStar,
  FaUsers,
  FaAward,
} from "react-icons/fa6";

const stats = [
  {
    value: 1500,
    suffix: "+",
    label: "Happy Smiles",
    description: "Smiles in 3 years",
    icon: FaTooth,
  },
  {
    value: 3,
    suffix: "+",
    label: "Years of Care",
    description: "Dedicated dental care",
    icon: FaAward,
  },
  {
    value: 5.0,
    suffix: "",
    label: "Google Rating",
    description: "Rated by our patients",
    icon: FaStar,
    decimal: true,
  },
  {
    value: 420,
    suffix: "+",
    label: "Google Reviews",
    description: "Patient experiences",
    icon: FaUsers,
  },
];

const AnimatedCounter = ({ value, suffix, decimal, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let frame;
    const duration = 1800;
    const startTime = performance.now();

    const update = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(value * eased);

      if (progress < 1) {
        frame = requestAnimationFrame(update);
      }
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return (
    <>
      {decimal ? count.toFixed(1) : Math.floor(count).toLocaleString("en-IN")}
      {suffix}
    </>
  );
};

const TrustStats = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.3,
  });

  return (
    <section
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-14 xl:px-20">

        {/* SECTION INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-3 text-center sm:mb-12"
        >
          <span className="text-[10px] font-extrabold tracking-[3px] text-secondary">
            TRUSTED CARE. CONFIDENT SMILES.
          </span>

          <h2 className="font-display text-3xl text-primary sm:text-4xl">
            Making Every Smile Matter
          </h2>
        </motion.div>

        {/* STATISTICS */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0 }
                    : {}
                }
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-[#F7FBFC] p-5 transition-all duration-500 hover:-translate-y-2 hover:border-secondary/30 hover:bg-white hover:shadow-[0_20px_50px_rgba(7,59,100,0.08)] sm:p-7"
              >
                {/* DECORATIVE CIRCLE */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-secondary/5 transition-transform duration-500 group-hover:scale-150" />

                {/* ICON */}
                <div className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-secondary shadow-sm transition-all duration-500 group-hover:bg-primary group-hover:text-white">
                  <Icon size={20} />
                </div>

                {/* NUMBER */}
                <h3 className="relative font-display text-[38px] leading-none text-primary sm:text-[46px]">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimal={stat.decimal}
                    start={isInView}
                  />
                </h3>

                {/* LABEL */}
                <p className="relative mt-3 text-sm font-extrabold text-primary">
                  {stat.label}
                </p>

                <p className="relative mt-1.5 text-[11px] leading-relaxed text-slate-400 sm:text-xs">
                  {stat.description}
                </p>

                {/* BOTTOM ACCENT */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-secondary transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustStats;
