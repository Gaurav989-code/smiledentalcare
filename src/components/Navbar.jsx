import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  FaTooth,
  FaArrowRight,
  FaBarsStaggered,
  FaXmark,
  FaPhone,
  FaLocationDot,
} from "react-icons/fa6";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Treatments", href: "#services" },
  { name: "Our Doctor", href: "#doctor" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const location = useLocation();
  const navigate = useNavigate();

  // SCROLL AND ACTIVE SECTION
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (location.pathname !== "/") return;

      let current = "#home";

      navLinks.forEach(({ href }) => {
        const section = document.querySelector(href);

        if (section && window.scrollY >= section.offsetTop - 180) {
          current = href;
        }
      });

      setActiveLink(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // ROUTE CHANGE
  useEffect(() => {
    setMenuOpen(false);

    if (location.pathname === "/appointment") {
      setActiveLink("");
    } else {
      setActiveLink("#home");
    }
  }, [location.pathname]);

  // BODY SCROLL LOCK
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // NAVIGATION
  const handleNavigation = (href) => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 150);
    } else {
      document.querySelector(href)?.scrollIntoView({
        behavior: "smooth",
      });
    }

    setActiveLink(href);
  };

  const handleHome = () => {
    setMenuOpen(false);

    if (location.pathname !== "/") {
      navigate("/");
      setActiveLink("#home");
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      setActiveLink("#home");
    }
  };

  const handleAppointment = () => {
    setMenuOpen(false);
    navigate("/appointment");
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5 lg:px-10">
        <motion.nav
          animate={{
            y: 0,
            scale: scrolled ? 0.985 : 1,
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className={`mx-auto flex h-[76px] max-w-[1450px] items-center justify-between rounded-2xl border px-4 transition-all duration-500 sm:px-6 lg:h-[86px] lg:px-9 ${
            scrolled
              ? "border-slate-200/80 bg-white/95 shadow-[0_12px_45px_rgba(7,59,100,0.12)] backdrop-blur-2xl"
              : "border-white/70 bg-white/90 shadow-[0_8px_35px_rgba(7,59,100,0.06)] backdrop-blur-xl"
          }`}
        >
          {/* BRAND */}
          <button
            type="button"
            onClick={handleHome}
            className="group flex shrink-0 items-center gap-3 text-left"
          >
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-secondary lg:h-[52px] lg:w-[52px]">
              <FaTooth className="text-[25px] lg:text-[27px]" />

              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-secondary" />
            </div>

            <div className="leading-none">
              <p className="mb-1 text-[9px] font-extrabold tracking-[2.5px] text-secondary">
                DR GODGE'S
              </p>

              <h2 className="font-display text-[23px] text-primary sm:text-[26px]">
                Smile<span className="text-secondary">.</span>
              </h2>

              <p className="mt-1 text-[8px] font-bold tracking-[2.8px] text-slate-400">
                DENTAL CARE
              </p>
            </div>
          </button>

          {/* DESKTOP LINKS */}
          <div className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => (
              <button
                key={link.name}
                type="button"
                onClick={() => handleNavigation(link.href)}
                className={`relative rounded-full px-3 py-3 text-[12px] font-bold transition-all duration-300 2xl:px-4 2xl:text-[13px] ${
                  activeLink === link.href && location.pathname === "/"
                    ? "bg-accent text-primary"
                    : "text-slate-500 hover:bg-slate-50 hover:text-primary"
                }`}
              >
                {link.name}

                {activeLink === link.href && location.pathname === "/" && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute bottom-[5px] left-1/2 h-[3px] w-4 -translate-x-1/2 rounded-full bg-secondary"
                  />
                )}
              </button>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="hidden items-center gap-5 xl:flex">
            <a href="tel:08167676267" className="group flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-secondary transition-all duration-300 group-hover:border-secondary group-hover:bg-accent">
                <FaPhone size={14} />
              </div>

              <div>
                <p className="text-[9px] font-bold tracking-[1.5px] text-slate-400">
                  CALL US
                </p>

                <p className="mt-1 text-[12px] font-extrabold text-primary">
                  081676 76267
                </p>
              </div>
            </a>

            <button
              type="button"
              onClick={handleAppointment}
              className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-primary px-5 py-3.5 text-[12px] font-bold text-white transition-all duration-300 hover:bg-secondary hover:shadow-[0_10px_25px_rgba(0,166,178,0.25)] 2xl:px-6"
            >
              <span className="relative z-10">Book Appointment</span>

              <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-white/25">
                <FaArrowRight size={11} />
              </span>
            </button>
          </div>

          {/* MOBILE BUTTONS */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href="tel:08167676267"
              aria-label="Call dental clinic"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary transition-colors hover:bg-secondary hover:text-white"
            >
              <FaPhone size={14} />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white transition-all duration-300 hover:bg-secondary"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  {menuOpen ? (
                    <FaXmark size={21} />
                  ) : (
                    <FaBarsStaggered size={19} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </motion.nav>
      </header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-primary/30 backdrop-blur-sm xl:hidden"
            />

            {/* MOBILE DRAWER */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed left-3 right-3 top-[100px] z-[70] max-h-[calc(100dvh-120px)] overflow-y-auto rounded-[26px] border border-slate-100 bg-white p-5 shadow-2xl sm:left-6 sm:right-6 xl:hidden"
            >
              {/* DRAWER HEADER */}
              <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-[10px] font-extrabold tracking-[2px] text-secondary">
                    DISCOVER
                  </p>

                  <h3 className="mt-1 font-display text-2xl text-primary">
                    Explore Smile.
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-secondary">
                  <FaTooth size={24} />
                </div>
              </div>

              {/* LINKS */}
              <div className="space-y-1.5">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.name}
                    type="button"
                    onClick={() => handleNavigation(link.href)}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.05,
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-4 text-left text-sm font-bold transition-all ${
                      activeLink === link.href && location.pathname === "/"
                        ? "bg-accent text-primary"
                        : "text-slate-600 hover:bg-slate-50 hover:text-secondary"
                    }`}
                  >
                    <span>{link.name}</span>

                    <FaArrowRight
                      className={`text-xs ${
                        activeLink === link.href && location.pathname === "/"
                          ? "text-secondary"
                          : "text-slate-300"
                      }`}
                    />
                  </motion.button>
                ))}
              </div>

              {/* APPOINTMENT */}
              <button
                type="button"
                onClick={handleAppointment}
                className="group mt-5 flex w-full items-center justify-between rounded-2xl bg-primary p-4 text-left text-white transition-colors hover:bg-secondary"
              >
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-white/60">
                    YOUR SMILE STARTS HERE
                  </p>

                  <p className="mt-1 text-sm font-bold">Book an Appointment</p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:translate-x-1">
                  <FaArrowRight />
                </div>
              </button>

              {/* CONTACT */}
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
                <div>
                  <p className="text-[9px] font-bold tracking-wider text-slate-400">
                    NEED ASSISTANCE?
                  </p>

                  <a
                    href="tel:08167676267"
                    className="mt-1 flex items-center gap-2 text-sm font-extrabold text-primary"
                  >
                    <FaPhone className="text-secondary" size={12} />
                    081676 76267
                  </a>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                  <FaLocationDot className="text-secondary" />
                  Sangamner
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
