import CodingPage from "./components/coding/Coding";
import ContactSection from "./components/contactbanner/ContactBanner";
import Footer from "./components/footer/Footer";
import HomePage from "./components/home/Home";
import OurService from "./components/service/OurService";
import TechSlider from "./components/techslider/TechnologySlider";
import TestimonialCarousel from "./components/Testimonial/Testimonial";
export default function Home() {
  return (
    <>
      <div className="pt-[55px] md:pt-[105px]">
        <HomePage />
        <TechSlider />
        <OurService />
        <CodingPage />

        <TestimonialCarousel />
        <ContactSection />

        <Footer />
      </div>
    </>
  );
}
