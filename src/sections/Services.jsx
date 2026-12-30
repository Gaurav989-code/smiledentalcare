import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaTooth, FaTeeth } from "react-icons/fa6";
import { FaSmile } from "react-icons/fa";
import { IoSparkles as FaSparkles } from "react-icons/io5";

const services = [
  {
    number: "01",
    title: "Root Canal Treatment",
    slug: "root-canal",
    subtitle: "Save your natural tooth",
    description:
      "A treatment designed to address infected or damaged tooth pulp, helping preserve your natural tooth and relieve discomfort.",
    image:
      "https://guptadentalclinic.com/wp-content/uploads/2026/06/Root-Canal-Treatment.jpg",
    icon: FaTooth,
    tags: ["Tooth Preservation", "Pain Relief"],
  },
  {
    number: "02",
    title: "Dental Implants",
    slug: "dental-implants",
    subtitle: "Restore your confident smile",
    description:
      "Dental implants provide a replacement option for missing teeth, designed to restore function and appearance.",
    image:
      "https://clovecontent.s3.ap-south-1.amazonaws.com/All/2026/12/dental-implants-cutaway-photo-scaled.webp",
    icon: FaTooth,
    tags: ["Tooth Replacement", "Restoration"],
  },
  {
    number: "03",
    title: "Clear Aligners",
    slug: "clear-aligners",
    subtitle: "A discreet way to straighten teeth",
    description:
      "Custom-made transparent aligners help gradually move teeth towards a more aligned smile.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuVoYyillMj9hOiyJ-cN7ILlIzgwFcSVhLK168HmXRT7FxbuZI3EcZkxw&s=10",
    icon: FaSmile,
    tags: ["Clear Aligners", "Smile Alignment"],
  },
  {
    number: "04",
    title: "Braces & Orthodontics",
    slug: "braces-orthodontics",
    subtitle: "Bring your smile into alignment",
    description:
      "Orthodontic treatments help correct tooth positioning and bite alignment for improved dental function.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi_mbh1dtjNZp2PEsD65pk5zi4TM5EePhanS5f35fWRrWrheGnzrxJYuy2&s=10",
    icon: FaTeeth,
    tags: ["Braces", "Tooth Alignment"],
  },
  {
    number: "05",
    title: "Smile Design",
    slug: "smile-design",
    subtitle: "Enhance your natural smile",
    description:
      "Personalized cosmetic dental solutions designed to improve the appearance and harmony of your smile.",
    image:
      "https://apollodental.in/backend/web/dental-img/Dental-smile-design-img.jpg",
    icon: FaSparkles,
    tags: ["Cosmetic Dentistry", "Smile Enhancement"],
  },
  {
    number: "06",
    title: "Teeth Whitening",
    slug: "teeth-whitening",
    subtitle: "A brighter-looking smile",
    description:
      "Professional whitening options designed to reduce tooth discoloration and improve the brightness of your smile.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0Ll4dN73ekC_aB3R5I0T_zydUTTohDEgdd6LBKubpDDxTrgq6xO4kl8g&s=10",
    icon: FaSmile,
    tags: ["Dental Aesthetics", "Whitening"],
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F4FAFC] py-20 sm:py-24 lg:py-32"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-secondary" />

            <span className="text-[10px] font-extrabold tracking-[3px] text-secondary">
              OUR EXPERTISE
            </span>

            <span className="h-[2px] w-8 bg-secondary" />
          </div>

          <h2 className="font-display text-4xl leading-tight text-primary sm:text-5xl lg:text-[58px]">
            Complete Care for
            <br />
            <span className="text-secondary">Every Smile.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Discover dental treatments designed around your comfort, oral health
            and confidence. Find the care your smile deserves.
          </p>
        </motion.div>

        {/* SERVICES GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="group overflow-hidden rounded-[25px] border border-slate-100 bg-white shadow-[0_8px_35px_rgba(7,59,100,0.035)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(7,59,100,0.12)]"
              >
                {/* IMAGE */}
                <Link
                  to={`/treatments/${service.slug}`}
                  aria-label={`Explore ${service.title}`}
                  className="relative block h-[230px] overflow-hidden sm:h-[250px]"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-primary/10" />

                  {/* NUMBER */}
                  <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur-lg">
                    {service.number}
                  </span>

                  {/* ICON */}
                  <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white backdrop-blur-xl transition-all duration-500 group-hover:rotate-12 group-hover:bg-secondary">
                    <Icon size={20} />
                  </div>
                </Link>

                {/* CONTENT */}
                <div className="p-6 sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-secondary">
                    {service.subtitle}
                  </p>

                  <h3 className="mt-3 font-display text-[25px] leading-tight text-primary">
                    {service.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-xs leading-7 text-slate-500 sm:text-sm">
                    {service.description}
                  </p>

                  {/* EXPLORE TREATMENT */}
                  <Link
                    to={`/treatments/${service.slug}`}
                    className="group/btn mt-6 flex w-full items-center justify-between border-t border-slate-100 pt-5 text-xs font-extrabold text-primary transition-colors hover:text-secondary"
                  >
                    Explore Treatment
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-secondary transition-all duration-300 group-hover/btn:translate-x-1 group-hover/btn:bg-secondary group-hover/btn:text-white">
                      <FaArrowRight size={12} />
                    </span>
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col items-center justify-between gap-6 rounded-[25px] bg-primary p-7 sm:flex-row sm:p-10 lg:px-14"
        >
          <div>
            <p className="text-[10px] font-bold tracking-[2px] text-secondary">
              NOT SURE WHAT YOU NEED?
            </p>

            <h3 className="mt-3 font-display text-2xl text-white sm:text-3xl">
              Let's find the right care for your smile.
            </h3>

            <p className="mt-2 text-xs text-white/60 sm:text-sm">
              Speak with our clinic about your dental concerns.
            </p>
          </div>

          <Link
            to="/appointment"
            className="group flex shrink-0 items-center gap-4 rounded-full bg-secondary px-7 py-4 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-[#008F9B]"
          >
            Book Consultation
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
