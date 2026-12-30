import { motion } from "framer-motion";
import { FaStar, FaGoogle, FaQuoteRight, FaArrowRight } from "react-icons/fa6";

const testimonials = [
  {
    id: 1,
    name: "Patient Review",
    role: "Verified patient review",
    review:
      "Add an actual patient review here. Share what the patient appreciated about their dental care experience.",
  },
  {
    id: 2,
    name: "Patient Review",
    role: "Verified patient review",
    review:
      "Add another approved patient review here to highlight the patient experience at the clinic.",
  },
  {
    id: 3,
    name: "Patient Review",
    role: "Verified patient review",
    review:
      "Add a genuine patient review here describing their experience with the clinic and its care.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[400px] w-[400px] rounded-full bg-secondary/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[130px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-secondary" />
              <span className="text-[10px] font-extrabold tracking-[3px] text-secondary">
                PATIENT EXPERIENCES
              </span>
            </div>

            <h2 className="font-display text-4xl leading-tight text-primary sm:text-5xl lg:text-[62px]">
              Smiles That
              <br />
              <span className="text-secondary">Speak For Us.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-slate-500 sm:text-base">
              Every smile matters. We value the trust patients place in our
              clinic and their feedback on their dental care journey.
            </p>
          </div>

          {/* GOOGLE RATING */}
          <div className="flex items-center gap-5 rounded-2xl border border-primary/10 bg-[#F1F9FB] px-6 py-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#4285F4] shadow-sm">
              <FaGoogle size={27} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-3xl text-primary">5.0</span>

                <div className="flex gap-1 text-[#F5A623]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} size={13} />
                  ))}
                </div>
              </div>

              <p className="mt-1 text-xs font-bold text-slate-500">
                420 Google Reviews
              </p>
            </div>
          </div>
        </motion.div>

        {/* TESTIMONIAL CARDS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
              }}
              className="group relative overflow-hidden rounded-[24px] border border-primary/10 bg-[#F8FCFD] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-secondary/30 hover:shadow-xl hover:shadow-primary/5 sm:p-9"
            >
              {/* QUOTE ICON */}
              <div className="mb-7 flex items-center justify-between">
                <div className="flex gap-1 text-[#F5A623]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} size={14} />
                  ))}
                </div>

                <FaQuoteRight
                  className="text-secondary/20 transition-colors duration-300 group-hover:text-secondary/50"
                  size={28}
                />
              </div>

              {/* REVIEW */}
              <p className="min-h-[115px] text-sm leading-8 text-slate-600">
                "{item.review}"
              </p>

              {/* PATIENT INFO */}
              <div className="mt-8 flex items-center gap-4 border-t border-primary/10 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 font-display text-xl text-secondary">
                  P
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-primary">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {item.role}
                  </p>
                </div>
              </div>

              {/* DECORATION */}
              <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-secondary/5 transition-transform duration-500 group-hover:scale-150" />
            </motion.div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl bg-primary p-8 sm:flex-row sm:p-10"
        >
          <div>
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[2px] text-[#43D5D1]">
              YOUR SMILE MATTERS
            </p>

            <h3 className="font-display text-2xl text-white sm:text-3xl">
              Let us take care of your smile.
            </h3>
          </div>

          <a
            href="#appointment"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-secondary px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary"
          >
            Book Appointment
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
