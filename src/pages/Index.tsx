import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FloatingCTA from "@/components/FloatingCTA";

const Services = lazy(() => import("@/components/Services"));
const HowItWorks = lazy(() => import("@/components/HowItWorks"));
const StudentSection = lazy(() => import("@/components/StudentSection"));
const PickupDelivery = lazy(() => import("@/components/PickupDelivery"));
const FAQ = lazy(() => import("@/components/FAQ"));
const Contact = lazy(() => import("@/components/Contact"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const Footer = lazy(() => import("@/components/Footer"));


import { useSeo } from "@/lib/seo";

interface DeferredSectionProps {
  id?: string;
  minHeightClass?: string;
  rootMargin?: string;
  children: React.ReactNode;
}

const DeferredSection = ({
  id,
  minHeightClass,
  rootMargin = "-10px 0px",
  children,
}: DeferredSectionProps) => {
  const [shouldMount, setShouldMount] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldMount) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMount, rootMargin]);

  return (
    <div
      id={shouldMount ? undefined : id}
      ref={containerRef}
      className={shouldMount ? undefined : minHeightClass}
    >
      {shouldMount && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  );
};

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
        <DeferredSection
          id="services"
          minHeightClass="min-h-[2030px] md:min-h-[1123px] lg:min-h-[736px]"
        >
          <Services />
        </DeferredSection>
        <DeferredSection
          id="how-it-works"
          minHeightClass="min-h-[1055px] md:min-h-[601px] lg:min-h-[528px]"
        >
          <HowItWorks />
        </DeferredSection>
        <DeferredSection
          id="students"
          minHeightClass="min-h-[1503px] md:min-h-[1163px] lg:min-h-[676px]"
        >
          <StudentSection />
        </DeferredSection>
        <DeferredSection
          id="pickup"
          minHeightClass="min-h-[1209px] md:min-h-[1269px] lg:min-h-[808px]"
        >
          <PickupDelivery />
        </DeferredSection>
        <DeferredSection
          id="faq"
          minHeightClass="min-h-[807px] md:min-h-[643px]"
        >
          <FAQ />
        </DeferredSection>
        <DeferredSection
          id="contact"
          rootMargin="400px"
          minHeightClass="min-h-[1594px] md:min-h-[1506px] lg:min-h-[876px]"
        >
          <Contact />
        </DeferredSection>
        <DeferredSection minHeightClass="min-h-[568px] md:min-h-[512px]">
          <Testimonials />
        </DeferredSection>
      </main>
      <DeferredSection minHeightClass="min-h-[1637px] md:min-h-[1085px] lg:min-h-[729px]">
        <Footer />
      </DeferredSection>
      <FloatingCTA />
    </div>
  );
};

export default Index;
