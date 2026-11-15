import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Logos from "./components/Logos";
import AIServices from "./components/AIServices";
import FullStack from "./components/FullStack";
import WhyUs from "./components/WhyUs";
import CaseStudies from "./components/CaseStudies";
import Reviews from "./components/Reviews";
import CTA from "./components/CTA";
import Banner from "./components/Banner";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <AIServices />
        <FullStack />
        <WhyUs />
        <CaseStudies />
        <Reviews />
        <CTA />
        <Banner />
      </main>
      <Footer />
    </>
  );
}
