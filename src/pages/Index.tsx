import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import StudentSection from "@/components/StudentSection";
import PickupDelivery from "@/components/PickupDelivery";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Testimonials from "@/components/Testimonials"; 
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";


import { useSeo } from "@/lib/seo";

const Index = () => {
  useSeo({
    title: "TT Dry Cleaning | Laundry & Dry Cleaning Near SRM Ramapuram, Porur Chennai",
    description: "TT Dry Cleaning offers professional laundry and dry cleaning services near SRM Ramapuram, Porur, Chennai. Wash & iron, dry cleaning, student-friendly pricing.",
    url: "https://tt-dry-cleaning.vercel.app/",
    image: "https://tt-dry-cleaning.vercel.app/hero.png",
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="overflow-x-hidden">
        <Hero />
        <Services />
        <HowItWorks />
        <StudentSection />
        <PickupDelivery />
        <FAQ />
        <Contact />
        <Testimonials />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default Index;
