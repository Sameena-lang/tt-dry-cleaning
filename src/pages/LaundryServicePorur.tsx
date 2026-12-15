import type { FC } from "react";
import { Link } from "react-router-dom";
import { Shirt, Sparkles, Truck, ArrowRight, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { useSeo } from "@/lib/seo";

const LaundryServicePorur: FC = () => {
  useSeo({
    title: "Laundry Service in Porur, Chennai | TT Dry Cleaning",
    description:
      "Reliable laundry service in Porur, Chennai near SRM Ramapuram. Wash & fold, steam ironing, stain care, and doorstep pickup & delivery by TT Dry Cleaning.",
    url: "https://tt-dry-cleaning.vercel.app/laundry-service-porur",
    image: "https://tt-dry-cleaning.vercel.app/hero.png",
  });

  const whatsappLink =
    "https://wa.me/919841871508?text=" +
    encodeURIComponent(
      "Hi TT Dry Cleaning, I would like to book a laundry pickup in Porur."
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
              Laundry Service in Porur, Chennai
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              TT Dry Cleaning provides everyday laundry, wash and iron, and
              garment care for residents, working professionals, and students in
              Porur and around SRM Ramapuram.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3.5 rounded-xl shadow-md transition-colors w-full sm:w-auto"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Book Pickup on WhatsApp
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

          {/* Services Overview */}
          <section className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Everyday Laundry &amp; Garment Care in Porur
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-3xl bg-card p-6 shadow-lg border border-border/50">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center mb-4">
                  <Shirt className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Wash &amp; Fold / Wash &amp; Iron
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Clean washing, careful drying, and neat folding or steam
                  ironing for your daily wear.
                </p>
              </div>

              <div className="rounded-3xl bg-card p-6 shadow-lg border border-border/50">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Stain Care &amp; Dry Cleaning
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Targeted spot treatment and gentle dry cleaning for delicate
                  fabrics, ethnic wear, and formal outfits.
                </p>
              </div>

              <div className="rounded-3xl bg-card p-6 shadow-lg border border-border/50">
                <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Pickup &amp; Delivery
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Convenient doorstep pickup and delivery across Porur and near
                  SRM Ramapuram.
                </p>
              </div>
            </div>
          </section>

          {/* Local Convenience & Links */}
          <section className="rounded-3xl bg-card p-8 shadow-lg border border-border/50">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Serving Porur &amp; Near SRM Ramapuram
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Located near SRM Ramapuram in Porur, Chennai, we are open daily
              from 8:00 AM to 9:00 PM. Whether you need regular weekly laundry or
              care for special garments, you can check our rates or reach out to
              schedule a pickup.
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

export default LaundryServicePorur;
