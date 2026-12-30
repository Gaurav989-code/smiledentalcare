
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaArrowRight,
  FaXmark,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaImages,
} from "react-icons/fa6";

const galleryImages = [
  {
    id: 1,
    category: "Clinic",
    title: "Modern Dental Interior",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
    size: "large",
  },
  {
    id: 2,
    category: "Equipment",
    title: "Advanced Dental Equipment",
    image:
      "https://5krorwxhkqoprik.leadongcdn.com/cloud/kqBplKjiRilSpinrnmlki/QQtupian20220630112621_fuben.jpg",
    size: "small",
  },
  {
    id: 3,
    category: "Clinic",
    title: "Comfortable Treatment Space",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnbM9_k4ki_eVNWuD_0VwQ06RCeojzCGAWuTNxzGkdPV5vf709qiL9Yhw&s=10",
    size: "small",
  },
  {
    id: 4,
    category: "Care",
    title: "Professional Dental Care",
    image:
      "https://elysiandental.in/wp-content/uploads/2026/07/teeth-whitening-kondapur-1024x576.jpg",
    size: "medium",
  },
  {
    id: 5,
    category: "Clinic",
    title: "Dental Clinic Environment",
    image:
      "/images/clinic-hero.png",
    size: "medium",
  },
  {
    id: 6,
    category: "Care",
    title: "Modern Dentistry",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGveCwLBoderjbw8YKaVjAuoIbvIG5AH_8_8-O7swnn8V5oW7ojPJmQadk&s=10",
    size: "medium",
  },
];

const categories = ["All", "Clinic", "Equipment", "Care"];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((image) => image.category === activeCategory);

  const currentIndex = filteredImages.findIndex(
    (image) => image.id === selectedImage?.id,
  );

  const showNext = () => {
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  };

  const showPrevious = () => {
    const previousIndex =
      (currentIndex - 1 + filteredImages.length) % filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage, currentIndex, filteredImages.length]);

  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <section
      id="gallery"
      className="relative isolate overflow-hidden bg-[#F1F9FB] py-24 sm:py-28 lg:py-32"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-[140px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-secondary" />

              <span className="text-[10px] font-extrabold tracking-[3px] text-secondary">
                A CLOSER LOOK
              </span>
            </div>

            <h2 className="font-display text-4xl leading-tight text-primary sm:text-5xl lg:text-[62px]">
              Moments That
              <br />
              <span className="text-secondary">Make Us Smile.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-slate-500 sm:text-base">
              Take a look inside our dental care environment and discover the
              attention we bring to every detail.
            </p>
          </div>

          {/* GALLERY COUNT */}
          <div className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-white px-5 py-4 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
              <FaImages size={22} />
            </div>

            <div>
              <p className="font-display text-2xl text-primary">06</p>

              <p className="text-[10px] font-bold tracking-wider text-slate-500">
                PHOTO COLLECTION
              </p>
            </div>
          </div>
        </motion.div>

        {/* CATEGORY FILTERS */}
        <div className="mb-9 flex flex-wrap items-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2.5 text-xs font-bold transition-all duration-300 ${
                activeCategory === category
                  ? "border-secondary bg-secondary text-white shadow-lg shadow-secondary/20"
                  : "border-primary/10 bg-white text-primary hover:border-secondary hover:text-secondary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* GALLERY GRID */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((item, index) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                onClick={() => setSelectedImage(item)}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                className={`group relative isolate block w-full overflow-hidden rounded-[22px] text-left outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                  item.size === "large"
                    ? "lg:row-span-2 lg:min-h-[490px]"
                    : "min-h-[230px] sm:min-h-[235px] lg:min-h-[235px]"
                }`}
              >
                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#041D30]/90 via-[#041D30]/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                {/* TOP CATEGORY */}
                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[9px] font-extrabold tracking-wider text-white backdrop-blur-xl">
                  {item.category.toUpperCase()}
                </span>

                {/* EXPAND ICON */}
                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-xl transition-all duration-300 group-hover:opacity-100 group-hover:rotate-12">
                  <FaExpand size={13} />
                </div>

                {/* BOTTOM CONTENT */}
                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                  <div>
                    <p className="mb-2 text-[9px] font-bold tracking-[2px] text-[#43D5D1]">
                      SMILE DENTAL CARE
                    </p>

                    <h3 className="font-display text-xl text-white sm:text-2xl">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary">
                    <FaArrowRight size={13} />
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* BOTTOM NOTE */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-primary/10 pt-8 sm:flex-row">
          <p className="text-xs leading-6 text-slate-500">
            A welcoming environment for every smile.
          </p>

          <a
            href="#appointment"
            className="group flex items-center gap-3 text-sm font-bold text-secondary transition-colors hover:text-primary"
          >
            Visit Our Clinic
            <FaArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-[#04111F]/95 p-4 backdrop-blur-xl sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              {/* CLOSE */}
              <button
                type="button"
                aria-label="Close gallery"
                onClick={() => setSelectedImage(null)}
                className="absolute -right-1 -top-14 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-secondary"
              >
                <FaXmark size={18} />
              </button>

              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-2xl bg-[#102D45]">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="max-h-[75vh] min-h-[250px] w-full object-contain"
                />

                {/* PREVIOUS */}
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={showPrevious}
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-lg transition-colors hover:bg-secondary sm:left-5"
                >
                  <FaChevronLeft />
                </button>

                {/* NEXT */}
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={showNext}
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-lg transition-colors hover:bg-secondary sm:right-5"
                >
                  <FaChevronRight />
                </button>
              </div>

              {/* IMAGE INFORMATION */}
              <div className="flex items-center justify-between gap-4 px-2 pt-5">
                <div>
                  <p className="text-[10px] font-bold tracking-[2px] text-[#43D5D1]">
                    {selectedImage.category.toUpperCase()}
                  </p>

                  <h3 className="mt-1 font-display text-xl text-white sm:text-2xl">
                    {selectedImage.title}
                  </h3>
                </div>

                <span className="shrink-0 text-xs font-bold text-white/50">
                  {currentIndex + 1} / {filteredImages.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
