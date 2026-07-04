import { Navbar } from "@/components/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { BmiCalculator } from "@/components/sections/BmiCalculator";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Programs } from "@/components/sections/Programs";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Trainers } from "@/components/sections/Trainers";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-hidden bg-[#0B0B0B]">
        <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="relative z-10">
          <Hero />
          <Stats />
          <Programs />
          <WhyChooseUs />
          <Trainers />
          <Testimonials />
          <BmiCalculator />
          <Gallery />
          <Faq />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
