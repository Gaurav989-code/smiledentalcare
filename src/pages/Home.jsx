
import About from "../sections/About";
import Contact from "../sections/Contact";
import Doctor from "../sections/Doctor";
import Gallery from "../sections/Gallery";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import Testimonials from "../sections/Testimonials";
import TrustStats from "../sections/TrustStats";
import WhyChooseUs from "../sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStats />
      <About />
      <Services />
      <WhyChooseUs />
      <Doctor />
      <Gallery />
      <Testimonials />
      <Contact />
    </>
  );
}
