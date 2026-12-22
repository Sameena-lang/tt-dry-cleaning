import { Shirt, Sparkles, Wind, Scissors, ArrowRight } from "lucide-react";
import { m, easeOut } from "framer-motion";
import { Link } from "react-router-dom";
import type { FC } from "react";

import laundryImg from "../assets/laundry-optimized-800-q78.webp";
import laundryImgSmall from "../assets/laundry-optimized-400.webp";
import dryCleanImg from "../assets/dry-cleaning-800.webp";
import dryCleanImgSmall from "../assets/dry-cleaning-400.webp";
import ironingImg from "../assets/ironing.webp";
import ironingImgSmall from "../assets/ironing-400.webp";
import stainImg from "../assets/express-800.webp";
import stainImgSmall from "../assets/express-400.webp";
/* 🔹 Types */
interface ServiceItem {
  title: string;
  description: string;
  alt: string;
  image: string;
  imageSmall: string;
  width: number;
  height: number;
  icon: FC<{ className?: string }>;
}

/* 🔹 Animation Variants */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easeOut,
    },
  },
};

const Services: FC = () => {
  const services: ServiceItem[] = [
    {
      title: "Laundry Express",
      description: "Everyday wash and fold care for your regular clothes with neat finishing.",
      alt: "Laundry Express wash and fold service at TT Dry Cleaning",
      image: laundryImg,
      imageSmall: laundryImgSmall,
      width: 800,
      height: 534,
      icon: Shirt,
    },
    {
      title: "Stain Cleaning",
      description: "Targeted pre-treatment and gentle stain removal for tough spots on garments.",
      alt: "Stain Cleaning and garment spot treatment at TT Dry Cleaning",
      image: stainImg,
      imageSmall: stainImgSmall,
      width: 800,
      height: 533,
      icon: Scissors,
    },
    {
      title: "Dry Cleaning",
      description: "Specialized dry cleaning for delicate fabrics, ethnic wear, suits, and formal attire.",
      alt: "Professional Dry Cleaning service for delicate garments at TT Dry Cleaning",
      image: dryCleanImg,
      imageSmall: dryCleanImgSmall,
      width: 800,
      height: 533,
      icon: Sparkles,
    },
    {
      title: "Ironing Service",
      description: "Crisp steam ironing to keep your daily and formal outfits wrinkle-free.",
      alt: "Steam Ironing Service for crisp, wrinkle-free clothes at TT Dry Cleaning",
      image: ironingImg,
      imageSmall: ironingImgSmall,
      width: 550,
      height: 400,
      icon: Wind,
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">

        {/* 🔹 Section Header */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-sky-500">Services</span>{" "}
            <span className="text-foreground">
              Designed For Your Convenience
            </span>
          </h2>

          <p className="text-muted-foreground text-lg">
            Enjoy a smoother, smarter laundry experience with services thoughtfully
            designed around your comfort and schedule.
          </p>
        </m.div>

        {/* 🔹 Services Cards */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <m.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className="rounded-3xl overflow-hidden shadow-lg bg-card"
              >
                {/* 🔹 Image */}
                <div className="relative">
                  <img
                    src={service.image}
                    srcSet={`${service.imageSmall} 400w, ${service.image} ${service.width}w`}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    alt={service.alt}
                    width={service.width}
                    height={service.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-64 object-cover"
                  />

                  {/* 🔹 Floating Label */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-xl px-5 py-3 flex items-center gap-3 shadow-xl">
                    <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold text-gray-900 whitespace-nowrap">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* 🔹 Card Body */}
                <div className="p-5 flex flex-col justify-between gap-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    to="/price-list"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-500 hover:text-sky-600 transition-colors"
                  >
                    View Price List
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </m.div>
            );
          })}
        </m.div>

      </div>
    </section>
  );
};

export default Services;
