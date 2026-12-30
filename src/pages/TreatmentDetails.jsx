import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheck,
  FaCalendarCheck,
  FaTooth,
  FaShieldHeart,
  FaCircleQuestion,
  FaChevronDown,
  FaPhone,
  FaClock,
} from "react-icons/fa6";

const treatmentsData = {
  "root-canal": {
    number: "01",
    title: "Root Canal Treatment",
    subtitle: "Save Your Natural Tooth",
    description:
      "A root canal is a dental procedure used to address infection or inflammation inside a tooth. It helps remove affected pulp tissue and preserve the natural tooth when possible.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1600&q=90",
    intro:
      "When the inside of a tooth becomes infected or damaged, root canal treatment may help relieve the problem and retain the natural tooth. Your dentist will examine the tooth and explain whether this treatment is appropriate.",
    signs: [
      "Persistent or severe toothache",
      "Sensitivity to hot or cold that lingers",
      "Pain while biting or chewing",
      "Swelling or tenderness around the gums",
      "Tooth discolouration",
    ],
    benefits: [
      "Helps preserve your natural tooth",
      "Addresses infection inside the tooth",
      "May relieve pain caused by pulp inflammation",
      "Helps maintain normal chewing function",
      "Can reduce the need for tooth extraction",
    ],
    process: [
      {
        title: "Dental Examination",
        description:
          "The dentist examines the affected tooth and may recommend an X-ray to assess the condition.",
      },
      {
        title: "Cleaning the Tooth",
        description:
          "The affected pulp tissue is removed and the inside of the tooth is carefully cleaned.",
      },
      {
        title: "Filling and Sealing",
        description:
          "The cleaned root canals are filled and sealed to help prevent further infection.",
      },
      {
        title: "Final Restoration",
        description:
          "A suitable restoration, such as a crown, may be recommended to protect the treated tooth.",
      },
    ],
    faqs: [
      {
        question: "Is root canal treatment painful?",
        answer:
          "The procedure is generally performed using local anaesthesia. Some tenderness may occur afterwards, and your dentist can advise you on aftercare.",
      },
      {
        question: "How long does a root canal take?",
        answer:
          "The time required depends on the tooth and complexity of the treatment. Your dentist can explain the expected number of visits after examination.",
      },
      {
        question: "Will I need a crown after treatment?",
        answer:
          "A crown may be recommended depending on the location and remaining structure of the treated tooth.",
      },
    ],
  },

  "dental-implants": {
    number: "02",
    title: "Dental Implants",
    subtitle: "Restore Your Confident Smile",
    description:
      "Dental implants are designed to replace missing teeth. An implant is placed in the jawbone and can support a replacement tooth once the area has healed.",
    image:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1600&q=90",
    intro:
      "Missing teeth can affect chewing, speech and the appearance of your smile. Dental implants are one option for replacing missing teeth. Suitability depends on your oral health, bone condition and individual treatment needs.",
    signs: [
      "One or more missing teeth",
      "Difficulty chewing because of missing teeth",
      "A gap affecting your smile",
      "Difficulty with an existing removable replacement",
      "Interest in a fixed tooth replacement option",
    ],
    benefits: [
      "Designed to replace missing teeth",
      "Can help restore chewing function",
      "Provides a fixed replacement option",
      "Designed to look similar to natural teeth",
      "Can help support the surrounding dental structure",
    ],
    process: [
      {
        title: "Consultation and Assessment",
        description:
          "Your dentist evaluates your oral health, gums and jawbone to determine whether implants may be suitable.",
      },
      {
        title: "Treatment Planning",
        description:
          "A personalised plan is prepared based on the number of missing teeth and your clinical needs.",
      },
      {
        title: "Implant Placement",
        description:
          "The implant is placed in the jawbone by a suitably trained dental professional.",
      },
      {
        title: "Final Tooth Restoration",
        description:
          "After the necessary healing period, a replacement tooth may be attached to the implant.",
      },
    ],
    faqs: [
      {
        question: "Are dental implants suitable for everyone?",
        answer:
          "Not everyone is an immediate candidate. Gum health, bone condition, general health and other factors need to be assessed first.",
      },
      {
        question: "How long does implant treatment take?",
        answer:
          "Treatment can take several months depending on healing, bone condition and whether additional procedures are needed.",
      },
      {
        question: "Do dental implants need special care?",
        answer:
          "Implants need regular brushing, interdental cleaning and professional dental checkups, just like natural teeth.",
      },
    ],
  },

  "clear-aligners": {
    number: "03",
    title: "Clear Aligners",
    subtitle: "A Discreet Way to Straighten Teeth",
    description:
      "Clear aligners are removable, transparent trays designed to gradually move teeth into planned positions under dental supervision.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1600&q=90",
    intro:
      "Clear aligners offer a discreet orthodontic option for selected alignment concerns. A dentist or orthodontist assesses your teeth and bite before deciding whether aligners are suitable.",
    signs: [
      "Crowded or overlapping teeth",
      "Spaces between teeth",
      "Mild to moderate alignment concerns",
      "Teeth that have shifted after previous orthodontic treatment",
      "Interest in a removable orthodontic option",
    ],
    benefits: [
      "Transparent appearance",
      "Removable for eating and cleaning",
      "Custom planned for your teeth",
      "No fixed brackets or wires",
      "Can make oral hygiene easier compared with fixed braces",
    ],
    process: [
      {
        title: "Smile Assessment",
        description:
          "Your teeth and bite are examined to assess whether clear aligners are an appropriate option.",
      },
      {
        title: "Digital Treatment Planning",
        description:
          "Records and scans may be used to plan the intended tooth movements.",
      },
      {
        title: "Custom Aligners",
        description:
          "A series of aligners is prepared according to the treatment plan.",
      },
      {
        title: "Progress Monitoring",
        description:
          "You wear the aligners as instructed and attend follow-up visits to monitor progress.",
      },
    ],
    faqs: [
      {
        question: "Can I remove clear aligners?",
        answer:
          "Yes. They are removable, but they should be worn for the daily duration recommended by your treating dentist.",
      },
      {
        question: "Are clear aligners suitable for all cases?",
        answer:
          "No. Some complex bite and tooth-positioning problems may need other orthodontic approaches.",
      },
      {
        question: "Will I need retainers afterwards?",
        answer:
          "Retainers are commonly recommended after orthodontic treatment to help maintain the corrected tooth positions.",
      },
    ],
  },

  "braces-orthodontics": {
    number: "04",
    title: "Braces & Orthodontics",
    subtitle: "Bring Your Smile Into Alignment",
    description:
      "Orthodontic treatment helps correct tooth positioning and bite alignment using braces or other suitable appliances.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90",
    intro:
      "Teeth that are crowded, spaced or incorrectly positioned can affect your bite and oral hygiene. Orthodontic assessment helps determine the most suitable approach for improving alignment.",
    signs: [
      "Crooked or crowded teeth",
      "Noticeable gaps between teeth",
      "Overbite or underbite concerns",
      "Difficulty cleaning between misaligned teeth",
      "Bite discomfort or uneven tooth contact",
    ],
    benefits: [
      "Helps improve tooth alignment",
      "Can improve bite function",
      "May make teeth easier to clean",
      "Can improve the appearance of your smile",
      "Treatment can be planned for individual needs",
    ],
    process: [
      {
        title: "Orthodontic Assessment",
        description:
          "Your dentist evaluates tooth positions, jaw relationship and bite.",
      },
      {
        title: "Personalised Treatment Plan",
        description:
          "The suitable appliance and expected treatment approach are discussed.",
      },
      {
        title: "Braces Placement",
        description:
          "The selected braces are fitted and instructions for care are provided.",
      },
      {
        title: "Regular Adjustments",
        description:
          "Follow-up visits help monitor tooth movement and make necessary adjustments.",
      },
    ],
    faqs: [
      {
        question: "At what age can someone get braces?",
        answer:
          "Orthodontic treatment can be considered for children, teenagers and adults. The appropriate timing depends on dental development and the problem being treated.",
      },
      {
        question: "How long does braces treatment take?",
        answer:
          "Treatment duration varies according to the complexity of tooth movement and individual response.",
      },
      {
        question: "Do braces require special care?",
        answer:
          "Yes. Careful brushing, cleaning around brackets and following dietary instructions help maintain oral hygiene during treatment.",
      },
    ],
  },

  "smile-design": {
    number: "05",
    title: "Smile Design",
    subtitle: "Enhance Your Natural Smile",
    description:
      "Smile design involves assessing the appearance of your teeth and gums and discussing suitable cosmetic dental options to improve smile aesthetics.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=90",
    intro:
      "Every smile is different. Smile design begins with understanding your concerns and evaluating factors such as tooth shape, colour, spacing and gum appearance before discussing suitable options.",
    signs: [
      "Uneven or irregularly shaped teeth",
      "Visible gaps between teeth",
      "Tooth discolouration",
      "Chipped or worn teeth",
      "Concerns about the overall appearance of your smile",
    ],
    benefits: [
      "Personalised cosmetic treatment planning",
      "Focus on natural-looking results",
      "Considers tooth shape and proportions",
      "May combine different cosmetic treatments",
      "Designed around individual smile concerns",
    ],
    process: [
      {
        title: "Smile Consultation",
        description:
          "Discuss your expectations and the aspects of your smile you would like to improve.",
      },
      {
        title: "Dental Assessment",
        description:
          "Your dentist evaluates your teeth, gums, bite and oral health.",
      },
      {
        title: "Treatment Planning",
        description:
          "Suitable cosmetic options are explained along with their benefits and limitations.",
      },
      {
        title: "Treatment and Review",
        description:
          "The agreed treatment is carried out and reviewed according to your plan.",
      },
    ],
    faqs: [
      {
        question: "What treatments can be included in smile design?",
        answer:
          "Depending on your needs, options may include whitening, bonding, veneers or orthodontic treatment. Not every option is suitable for every patient.",
      },
      {
        question: "Is smile design a single procedure?",
        answer:
          "No. It is a planning approach that may involve one or several dental procedures.",
      },
      {
        question: "Will the result look natural?",
        answer:
          "Treatment planning aims to consider your facial features, tooth proportions and personal preferences.",
      },
    ],
  },

  "teeth-whitening": {
    number: "06",
    title: "Teeth Whitening",
    subtitle: "A Brighter-Looking Smile",
    description:
      "Professional teeth whitening uses dental whitening products to reduce certain types of tooth discolouration and improve the appearance of your smile.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1600&q=90",
    intro:
      "Tooth colour can change due to food, drinks, ageing and other factors. A dental assessment helps identify the cause of discolouration and whether professional whitening is appropriate.",
    signs: [
      "Yellowing or darkening of teeth",
      "Surface stains from food and drinks",
      "Discolouration associated with ageing",
      "Uneven tooth colour",
      "Interest in a brighter-looking smile",
    ],
    benefits: [
      "Helps reduce certain types of tooth stains",
      "Professionally assessed treatment",
      "Can improve the appearance of natural teeth",
      "Treatment can be selected based on tooth condition",
      "Includes guidance on maintaining results",
    ],
    process: [
      {
        title: "Dental Checkup",
        description:
          "Your dentist checks your teeth and gums and identifies possible causes of discolouration.",
      },
      {
        title: "Whitening Assessment",
        description:
          "The dentist determines whether whitening is suitable and discusses expected results.",
      },
      {
        title: "Whitening Treatment",
        description:
          "The selected professional whitening method is carried out according to the treatment plan.",
      },
      {
        title: "Aftercare Guidance",
        description:
          "You receive advice on oral hygiene and habits that may help maintain your results.",
      },
    ],
    faqs: [
      {
        question: "Does teeth whitening work on every stain?",
        answer:
          "No. Some stains respond differently, and whitening does not change the colour of crowns, fillings or other restorations.",
      },
      {
        question: "Can teeth feel sensitive after whitening?",
        answer:
          "Temporary sensitivity can occur. Your dentist can assess your teeth and advise on suitable care.",
      },
      {
        question: "How long do whitening results last?",
        answer:
          "Results vary depending on your teeth, diet, oral hygiene and lifestyle habits.",
      },
    ],
  },
};

const TreatmentDetails = () => {
  const { slug } = useParams();
  const treatment = treatmentsData[slug];
  const [openFaq, setOpenFaq] = useState(0);

  if (!treatment) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-[#F1F9FB] px-5 pt-28">
        <div className="text-center">
          <FaTooth className="mx-auto mb-5 text-5xl text-secondary" />
          <h1 className="font-display text-4xl text-primary">
            Treatment Not Found
          </h1>
          <p className="mt-4 text-sm text-slate-500">
            The treatment page you're looking for doesn't exist.
          </p>
          <Link
            to="/#services"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-4 text-sm font-bold text-white transition hover:bg-secondary"
          >
            Explore Treatments <FaArrowRight />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden bg-[#F1F9FB] pt-28 sm:pt-32">
      {/* HERO */}

      <div className="mx-auto max-w-[1450px] px-5 pb-16 sm:px-8 lg:px-14 lg:pb-24 xl:px-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* BACK TO TREATMENTS */}
            <Link
              to="/#services"
              className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-secondary"
            >
              <FaArrowRight className="rotate-180" size={13} />
              Back to All Treatments
            </Link>

            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-secondary" />
              <span className="text-[10px] font-extrabold tracking-[3px] text-secondary">
                DENTAL TREATMENT {treatment.number}
              </span>
            </div>

            <p className="mb-4 text-xs font-extrabold uppercase tracking-[2px] text-secondary">
              {treatment.subtitle}
            </p>

            <h1 className="font-display text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
              {treatment.title}
              <span className="mt-2 block text-secondary">
                Expert Dental Care.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
              {treatment.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/appointment"
                className="group inline-flex items-center gap-4 rounded-full bg-secondary px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-secondary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary"
              >
                Book Appointment
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-1">
                  <FaArrowRight size={13} />
                </span>
              </Link>

              <a
                href="tel:08167676267"
                className="inline-flex items-center gap-3 rounded-full border border-primary/15 bg-white px-6 py-4 text-sm font-bold text-primary transition hover:border-secondary hover:text-secondary"
              >
                <FaPhone />
                Call Clinic
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[350px] overflow-hidden rounded-[30px] sm:h-[450px] lg:h-[520px]">
              <img
                src={treatment.image}
                alt={treatment.title}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#041D30]/60 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-xl sm:bottom-7 sm:left-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                <FaTooth size={23} />
              </div>

              <div>
                <p className="font-display text-lg text-primary">
                  Smile Dental Care
                </p>
                <p className="text-[10px] font-bold tracking-wider text-slate-400">
                  SANGAMNER
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ABOUT TREATMENT */}
      <div className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-5 text-[10px] font-extrabold tracking-[3px] text-secondary">
              UNDERSTANDING THE TREATMENT
            </p>

            <h2 className="font-display text-3xl leading-tight text-primary sm:text-4xl">
              Know More About
              <span className="block text-secondary">Your Dental Care.</span>
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-slate-500 sm:text-base">
              {treatment.intro}
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl bg-[#F1F9FB] p-5">
              <FaShieldHeart className="mt-1 shrink-0 text-xl text-secondary" />
              <p className="text-sm leading-7 text-slate-600">
                Every treatment begins with an individual dental assessment.
                Your dentist will explain suitable options, possible risks,
                expected outcomes and aftercare.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SIGNS AND BENEFITS */}
      <div className="mx-auto grid max-w-[1250px] gap-7 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[28px] bg-white p-7 shadow-[0_15px_50px_rgba(7,59,100,0.05)] sm:p-9"
        >
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
            <FaCircleQuestion size={22} />
          </div>

          <h2 className="font-display text-2xl text-primary sm:text-3xl">
            When Should You Consider It?
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            You may want to discuss this treatment with your dentist if you
            experience any of the following:
          </p>

          <div className="mt-7 space-y-4">
            {treatment.signs.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <FaCheck size={10} />
                </span>
                <p className="text-sm leading-6 text-slate-600">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="rounded-[28px] bg-primary p-7 text-white sm:p-9"
        >
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-white">
            <FaShieldHeart size={22} />
          </div>

          <h2 className="font-display text-2xl sm:text-3xl">
            Benefits of This Treatment
          </h2>

          <p className="mt-3 text-sm leading-7 text-white/55">
            Your dentist will help determine the benefits you can reasonably
            expect based on your individual dental condition.
          </p>

          <div className="mt-7 space-y-4">
            {treatment.benefits.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                  <FaCheck size={10} />
                </span>
                <p className="text-sm leading-6 text-white/80">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* TREATMENT PROCESS */}
      <div className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-[10px] font-extrabold tracking-[3px] text-secondary">
              YOUR TREATMENT JOURNEY
            </p>

            <h2 className="font-display text-3xl text-primary sm:text-4xl lg:text-5xl">
              How The Process Works
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-500">
              Your treatment plan is based on your dental assessment and
              individual requirements.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {treatment.process.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative rounded-2xl border border-primary/10 bg-[#F8FCFD] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-secondary/40 hover:shadow-xl"
              >
                <span className="font-display text-4xl text-secondary/30">
                  0{index + 1}
                </span>

                <h3 className="mt-5 font-display text-xl text-primary">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mx-auto max-w-[950px] px-5 py-20 sm:px-8 lg:py-24">
        <div className="mb-10 text-center">
          <p className="mb-4 text-[10px] font-extrabold tracking-[3px] text-secondary">
            COMMON QUESTIONS
          </p>

          <h2 className="font-display text-3xl text-primary sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {treatment.faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-primary/10 bg-white"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                aria-expanded={openFaq === index}
                className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
              >
                <span className="text-sm font-extrabold text-primary sm:text-base">
                  {faq.question}
                </span>

                <FaChevronDown
                  className={`shrink-0 text-secondary transition-transform duration-300 ${
                    openFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="border-t border-primary/10 px-5 py-5 text-sm leading-7 text-slate-500 sm:px-6">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <div className="px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[30px] bg-primary px-7 py-12 text-white sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:px-16">
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 right-40 h-72 w-72 rounded-full bg-secondary/10 blur-2xl" />

          <div className="relative max-w-2xl">
            <p className="text-[10px] font-extrabold tracking-[3px] text-[#43D5D1]">
              DR GODGE'S SMILE DENTAL CARE
            </p>

            <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Take the next step towards
              <span className="block text-[#43D5D1]">a healthier smile.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/60">
              Schedule a consultation to discuss your dental concerns and
              suitable treatment options.
            </p>
          </div>

          <Link
            to="/appointment"
            className="group relative mt-8 inline-flex shrink-0 items-center gap-4 rounded-full bg-secondary px-6 py-4 text-sm font-extrabold text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary lg:mt-0"
          >
            Book Appointment
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition duration-300 group-hover:translate-x-1 group-hover:rotate-45 group-hover:bg-primary/10">
              <FaArrowRight />
            </span>
          </Link>
        </div>
      </div>

      {/* DISCLAIMER */}
      <div className="mx-auto max-w-[1200px] px-5 pb-10 text-center sm:px-8">
        <p className="text-xs leading-6 text-slate-400">
          Treatment suitability, expected results, duration and risks vary
          between individuals. A dental consultation is required before deciding
          on treatment.
        </p>
      </div>
    </section>
  );
};

export default TreatmentDetails;
