
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918167676267"
      target="_blank"
      rel="noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white text-3xl flex items-center justify-center shadow-xl shadow-green-900/20 hover:scale-110 transition-transform"
    >
      <FaWhatsapp />
    </a>
  );
}
