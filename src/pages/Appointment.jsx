import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaTooth,
  FaCalendarCheck,
  FaPhone,
  FaArrowRight,
  FaClock,
  FaLocationDot,
  FaShieldHeart,
  FaStar,
  FaGoogle,
} from "react-icons/fa6";

import { FaDirections } from "react-icons/fa";


const treatments = [
  "General Dental Checkup",
  "Root Canal Treatment",
  "Dental Implants",
  "Clear Aligners",
  "Braces & Orthodontics",
  "Smile Design",
  "Teeth Whitening",
  "Other",
];

const timeSlots = [
  "Morning (9 AM - 12 PM)",
  "Afternoon (12 PM - 3 PM)",
  "Evening (3 PM - 8 PM)",
];

const clinicAddress =
  "Second Floor, Top Ten Imperial, above Reliance Digital, Suyog Colony, Sangamner, Maharashtra 422605";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Dr+Godge%27s+Smile+Dental+Care+Sangamner";

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    treatment: "",
    date: "",
    time: "",
    message: "",
  });

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `
Hello Dr Godge's Smile Dental Care,

I would like to request an appointment.

Patient Name: ${formData.name}
Mobile Number: ${formData.phone}
Treatment: ${formData.treatment}
Preferred Date: ${formData.date}
Preferred Time: ${formData.time}

Additional Message: ${formData.message || "Not provided"}

Please confirm the appointment availability. Thank you.
`;

    const whatsappURL = `https://wa.me/918167676267?text=${encodeURIComponent(
      message,
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#F1F9FB] pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40">
      {/* BACKGROUND DECORATIONS */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-secondary/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-primary/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1350px] px-5 sm:px-8 lg:px-12">
        {/* PAGE HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-secondary/20 bg-white px-5 py-3 text-[10px] font-extrabold tracking-[2px] text-secondary shadow-sm">
            <FaCalendarCheck size={14} />
            APPOINTMENT BOOKING
          </div>

          <h1 className="font-display text-4xl leading-tight text-primary sm:text-5xl lg:text-6xl">
            Your Smile Deserves
            <span className="block text-secondary">The Best Care.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
            Take the first step towards a healthier smile. Share your details
            and preferred appointment time with our clinic.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* LEFT CONTACT INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-5"
          >
            {/* CLINIC INTRO */}
            <div className="overflow-hidden rounded-[28px] bg-primary p-8 text-white sm:p-9">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-white">
                <FaTooth size={27} />
              </div>

              <p className="mb-3 text-[10px] font-extrabold tracking-[2px] text-[#43D5D1]">
                DR GODGE'S
              </p>

              <h2 className="font-display text-3xl leading-snug sm:text-4xl">
                Smile Dental Care
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/65">
                We're here to help you achieve a healthy, confident smile with
                attentive dental care.
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <FaShieldHeart className="text-[#43D5D1]" size={22} />

                <p className="text-xs font-semibold text-white/80">
                  Your comfort and care matter to us.
                </p>
              </div>
            </div>

            {/* GOOGLE RATING */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8FCFD] text-[#4285F4]">
                  <FaGoogle size={23} />
                </div>

                <div className="flex-1">
                  <p className="text-[10px] font-extrabold tracking-wider text-slate-400">
                    GOOGLE RATING
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="font-display text-2xl text-primary">
                      5.0
                    </span>

                    <div className="flex gap-1 text-[#F5B82E]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar key={star} size={12} />
                      ))}
                    </div>

                    <span className="text-xs text-slate-500">
                      (420 Reviews)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* PHONE */}
            <a
              href="tel:08167676267"
              className="group flex items-center gap-4 rounded-2xl border border-primary/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-white">
                <FaPhone />
              </div>

              <div>
                <p className="text-[10px] font-extrabold tracking-wider text-slate-400">
                  NEED HELP?
                </p>

                <p className="mt-1 font-extrabold text-primary">081676 76267</p>

                <p className="mt-1 text-xs text-slate-500">
                  Call our clinic for enquiries.
                </p>
              </div>

              <FaArrowRight className="ml-auto text-secondary transition-transform group-hover:translate-x-1" />
            </a>

            {/* LOCATION */}
            <div className="rounded-2xl border border-primary/10 bg-white p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <FaLocationDot />
                </div>

                <div>
                  <p className="text-[10px] font-extrabold tracking-wider text-slate-400">
                    VISIT OUR CLINIC
                  </p>

                  <p className="mt-2 text-sm font-semibold leading-7 text-primary">
                    {clinicAddress}
                  </p>
                </div>
              </div>

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-secondary transition-colors hover:text-primary"
              >
                <FaDirections />
                Get Directions
                <FaArrowRight />
              </a>
            </div>

            {/* GOOGLE MAP */}
            {/* <div className="relative h-[270px] overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
              <iframe
                title="Dr Godge's Smile Dental Care location"
                src="https://maps.google.com/maps?q=Dr%20Godge%27s%20Smile%20Dental%20Care%2C%20Sangamner%2C%20Maharashtra&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 h-full w-full"
                style={{ border: 0, filter: "none" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div> */}
          </motion.div>

          {/* APPOINTMENT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-[28px] border border-primary/10 bg-white p-6 shadow-[0_20px_70px_rgba(7,59,100,0.07)] sm:p-9 lg:p-10"
          >
            <div className="mb-8">
              <p className="mb-3 text-[10px] font-extrabold tracking-[2px] text-secondary">
                BOOK YOUR VISIT
              </p>

              <h2 className="font-display text-3xl text-primary sm:text-4xl">
                Appointment Details
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Fill in the details below to send your appointment request.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* NAME AND PHONE */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-extrabold text-primary"
                  >
                    Patient Name *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-primary/10 bg-[#F8FCFD] px-4 py-4 text-sm text-primary outline-none transition-all placeholder:text-slate-400 focus:border-secondary focus:ring-4 focus:ring-secondary/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-extrabold text-primary"
                  >
                    Mobile Number *
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-primary/10 bg-[#F8FCFD] px-4 py-4 text-sm text-primary outline-none transition-all placeholder:text-slate-400 focus:border-secondary focus:ring-4 focus:ring-secondary/10"
                  />
                </div>
              </div>

              {/* TREATMENT */}
              <div>
                <label
                  htmlFor="treatment"
                  className="mb-2 block text-xs font-extrabold text-primary"
                >
                  Select Treatment *
                </label>

                <select
                  id="treatment"
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleChange}
                  required
                  className="w-full appearance-none rounded-xl border border-primary/10 bg-[#F8FCFD] px-4 py-4 text-sm text-primary outline-none transition-all focus:border-secondary focus:ring-4 focus:ring-secondary/10"
                >
                  <option value="" disabled>
                    Choose your treatment
                  </option>

                  {treatments.map((treatment) => (
                    <option key={treatment} value={treatment}>
                      {treatment}
                    </option>
                  ))}
                </select>
              </div>

              {/* DATE AND TIME */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="date"
                    className="mb-2 flex items-center gap-2 text-xs font-extrabold text-primary"
                  >
                    <FaCalendarCheck className="text-secondary" />
                    Preferred Date *
                  </label>

                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={today}
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-primary/10 bg-[#F8FCFD] px-4 py-4 text-sm text-primary outline-none transition-all focus:border-secondary focus:ring-4 focus:ring-secondary/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="time"
                    className="mb-2 flex items-center gap-2 text-xs font-extrabold text-primary"
                  >
                    <FaClock className="text-secondary" />
                    Preferred Time *
                  </label>

                  <select
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-primary/10 bg-[#F8FCFD] px-4 py-4 text-sm text-primary outline-none transition-all focus:border-secondary focus:ring-4 focus:ring-secondary/10"
                  >
                    <option value="" disabled>
                      Select time
                    </option>

                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-extrabold text-primary"
                >
                  Additional Message
                  <span className="ml-1 font-medium text-slate-400">
                    (Optional)
                  </span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tell us anything else about your dental concern..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full resize-none rounded-xl border border-primary/10 bg-[#F8FCFD] px-4 py-4 text-sm text-primary outline-none transition-all placeholder:text-slate-400 focus:border-secondary focus:ring-4 focus:ring-secondary/10"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-secondary px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-secondary/20 transition-all duration-300 hover:-translate-y-1 hover:bg-primary"
              >
                Send Appointment Request
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-center text-xs leading-6 text-slate-400">
                Your request will open WhatsApp. The clinic will need to confirm
                your appointment availability.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
