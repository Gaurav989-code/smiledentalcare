import { motion } from "framer-motion";
import {
  FaPhone,
  FaLocationDot,
  FaArrowRight,
  FaStar,
  FaGoogle,
} from "react-icons/fa6";

const clinicAddress =
  "Second Floor, Top Ten Imperial, above Reliance Digital, Suyog Colony, Sangamner, Maharashtra 422605";

const Contact = () => {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Dr+Godge%27s+Smile+Dental+Care+Sangamner";

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#F1F9FB] py-24 sm:py-28 lg:py-32"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-2xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-secondary" />

            <span className="text-[10px] font-extrabold tracking-[3px] text-secondary">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="font-display text-4xl leading-tight text-primary sm:text-5xl lg:text-[62px]">
            We're Here
            <br />
            <span className="text-secondary">For Your Smile.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-8 text-slate-500 sm:text-base">
            Have a question or need to reach our clinic? Find our location or
            give us a call.
          </p>
        </motion.div>

        {/* CONTACT LAYOUT */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[0.85fr_1.15fr]">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            {/* CLINIC INFORMATION */}
            <div className="rounded-[25px] bg-primary p-7 text-white sm:p-9">
              <p className="mb-3 text-[10px] font-extrabold tracking-[2px] text-[#43D5D1]">
                VISIT OUR CLINIC
              </p>

              <h3 className="font-display text-3xl leading-snug sm:text-4xl">
                Dr Godge's
                <br />
                Smile Dental Care
              </h3>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="flex gap-1 text-[#F5B82E]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} size={14} />
                  ))}
                </div>

                <span className="text-sm font-bold text-white">5.0</span>

                <span className="text-xs text-white/60">(420 Reviews)</span>
              </div>
            </div>

            {/* PHONE */}
            <div className="group rounded-[25px] border border-primary/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 sm:p-8">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-all duration-300 group-hover:bg-secondary group-hover:text-white">
                  <FaPhone size={21} />
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-extrabold tracking-[2px] text-slate-400">
                    CALL OUR CLINIC
                  </p>

                  <a
                    href="tel:08167676267"
                    className="text-xl font-extrabold text-primary transition-colors hover:text-secondary sm:text-2xl"
                  >
                    081676 76267
                  </a>

                  <p className="mt-2 text-xs text-slate-500">
                    Contact us directly for enquiries.
                  </p>
                </div>
              </div>

              <a
                href="tel:08167676267"
                className="mt-6 inline-flex items-center gap-3 text-sm font-extrabold text-secondary transition-colors hover:text-primary"
              >
                Call Now
                <FaArrowRight />
              </a>
            </div>

            {/* ADDRESS */}
            <div className="group rounded-[25px] border border-primary/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 sm:p-8">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-all duration-300 group-hover:bg-secondary group-hover:text-white">
                  <FaLocationDot size={22} />
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-extrabold tracking-[2px] text-slate-400">
                    OUR LOCATION
                  </p>

                  <p className="text-sm font-semibold leading-7 text-primary">
                    {clinicAddress}
                  </p>
                </div>
              </div>

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-3 text-sm font-extrabold text-secondary transition-colors hover:text-primary"
              >
                Get Directions
                <FaArrowRight />
              </a>
            </div>
          </motion.div>

          {/* RIGHT SIDE - FULL COLOUR GOOGLE MAP */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative min-h-[450px] overflow-hidden rounded-[25px] border border-primary/10 bg-white shadow-xl shadow-primary/5 sm:min-h-[550px] lg:min-h-full"
          >
            <iframe
              title="Dr Godge's Smile Dental Care Google Maps"
              src="https://maps.google.com/maps?q=Dr%20Godge%27s%20Smile%20Dental%20Care%2C%20Sangamner%2C%20Maharashtra&t=&z=16&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 h-full w-full"
              style={{
                border: 0,
                filter: "none",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            {/* MAP BOTTOM INFORMATION */}
            <div className="pointer-events-none absolute bottom-5 left-5 right-5 rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <FaLocationDot size={20} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-xl text-primary">
                    Find Our Clinic
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Dr Godge's Smile Dental Care, Sangamner
                  </p>
                </div>

                <FaGoogle className="ml-auto shrink-0 text-xl text-[#4285F4]" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* FOOTER NOTE */}
        <div className="mt-12 border-t border-primary/10 pt-7 text-center">
          <p className="text-xs font-medium text-slate-500">
            Dr Godge's Smile Dental Care · Sangamner, Maharashtra
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
