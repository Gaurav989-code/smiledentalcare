import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaTooth } from "react-icons/fa6";
import { IoSparkles as FaSparkles } from "react-icons/io5";


const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += Math.floor(Math.random() * 9) + 4;

      if (value >= 100) {
        value = 100;
        clearInterval(interval);
      }

      setProgress(value);
    }, 65);

    const timer = setTimeout(() => {
      onComplete();
    }, 2300);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="preloader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-[#071E32] px-5"
      >
        {/* BACKGROUND GLOW */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-secondary/15 blur-[130px]" />

        <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary blur-[130px]" />

        {/* DECORATIVE RINGS */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.04] sm:h-[500px] sm:w-[500px]" />

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary/10 sm:h-[400px] sm:w-[400px]" />

        {/* MAIN CONTENT */}
        <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
          {/* LOGO ANIMATION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mb-9"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 4, -4, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative flex h-28 w-28 items-center justify-center rounded-[30px] border border-white/15 bg-white/10 text-[#43D5D1] shadow-[0_20px_70px_rgba(0,166,178,0.18)] backdrop-blur-xl sm:h-32 sm:w-32"
            >
              <FaTooth className="text-[65px] sm:text-[75px]" />

              <motion.span
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="absolute -right-2 -top-2 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-white shadow-lg"
              >
                <FaSparkles size={15} />
              </motion.span>
            </motion.div>

            {/* GLOW */}
            <div className="absolute -inset-5 -z-10 rounded-full bg-secondary/15 blur-2xl" />
          </motion.div>

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <p className="text-[10px] font-extrabold tracking-[4px] text-[#43D5D1]">
              DR GODGE'S
            </p>

            <h1 className="mt-2 font-display text-4xl text-white sm:text-5xl">
              Smile<span className="text-[#43D5D1]">.</span>
            </h1>

            <p className="mt-2 text-[10px] font-bold tracking-[4px] text-white/45">
              DENTAL CARE
            </p>
          </motion.div>

          {/* LOADING MESSAGE */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-[10px] font-bold tracking-[3px] text-white/50"
          >
            PREPARING YOUR SMILE EXPERIENCE
          </motion.p>

          {/* PROGRESS BAR */}
          <div className="mt-5 flex w-full max-w-[260px] items-center gap-4">
            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-secondary"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </div>

            <span className="w-9 text-right text-xs font-bold tabular-nums text-[#43D5D1]">
              {progress}%
            </span>
          </div>

          {/* BOTTOM BRAND MESSAGE */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex items-center gap-2 text-[9px] font-semibold tracking-[2px] text-white/30"
          >
            <FaTooth size={11} />A HEALTHIER SMILE STARTS HERE
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Preloader;
