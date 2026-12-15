import type { FC } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ShieldCheck, Truck, ArrowRight, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { useSeo } from "@/lib/seo";

const DryCleaningPorur: FC = () => {
  useSeo({
    title: "Dry Cleaning in Porur, Chennai | TT Dry Cleaning",
    description:
      "Professional dry cleaning in Porur, Chennai near SRM Ramapuram. Gentle care for delicate fabrics, ethnic wear, suits, and formal attire by TT Dry Cleaning.",
    url: "https://tt-dry-cleaning.vercel.app/dry-cleaning-porur",
    image: "https://tt-dry-cleaning.vercel.app/hero.png",
  });

  const whatsappLink =
    "https://wa.me/919841871508?text=" +
    encodeURIComponent(
      "Hi TT Dry Cleaning, I would like to book a dry cleaning pickup in Porur."
    );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Hero / H1 */}
          <section className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sky-500 font-semibold uppercase tracking-wide mb-3">
              Porur, Chennai
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Dry Cleaning in Porur, Chennai
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              TT Dry Cleaning offers specialized dry cleaning and stain care in
              Porur, near SRM Ramapuram, helping preserve the look and texture
              of your delicate and formal garments.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md transition-colors w-full sm:w-auto"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Book Dry Cleaning on WhatsApp
              </a>
              <Link
                to="/price-list"
                className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md transition-colors w-full sm:w-auto"
              >
                View Price List
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* Dry Cleaning Services */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Specialized Care for Delicate &amp; Formal Garments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-3xl bg-card p-6 shadow-lg border border-border/50">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Delicate &amp; Ethnic Wear
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Gentle dry cleaning for silk sarees, lehengas, kurtas, and
                  fabrics that need extra care.
                </p>
              </div>

              <div className="rounded-3xl bg-card p-6 shadow-lg border border-border/50">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Suits, Blazers &amp; Stain Care
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Careful spot treatment and finishing for formal wear, jackets,
                  and office attire.
                </p>
              </div>

              <div className="rounded-3xl bg-card p-6 shadow-lg border border-border/50">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Doorstep Pickup &amp; Delivery
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Convenient pickup and delivery across Porur and near SRM
                  Ramapuram.
                </p>
              </div>
            </div>
          </section>

          {/* Local Info & Links */}
          <section className="rounded-3xl bg-card p-8 shadow-lg border border-border/50">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Visit or Book in Porur, Chennai
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We are located near SRM Ramapuram in Porur, Chennai and open daily
              from 8:00 AM to 9:00 PM. Check our Price List for current rates or
              contact us to arrange a pickup.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 font-semibold text-sky-500 hover:text-sky-600 transition-colors"
              >
                Back to Home
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/price-list"
                className="inline-flex items-center gap-1.5 font-semibold text-sky-500 hover:text-sky-600 transition-colors"
              >
                View Price List
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="/#contact"
                className="inline-flex items-center gap-1.5 font-semibold text-sky-500 hover:text-sky-600 transition-colors"
              >
                Contact Us
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default DryCleaningPorur;
