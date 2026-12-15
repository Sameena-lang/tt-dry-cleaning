import { IndianRupee, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

type PriceItem = {
  service: string;
  price: string;
};

const priceList: PriceItem[] = [
  { service: "Wash & Iron", price: "₹80 / kg" },
  { service: "Dry Cleaning", price: "Starts from ₹120" },
  { service: "Steam Iron", price: "₹20 / cloth" },
  { service: "Curtain Cleaning", price: "₹60 / kg" },
  { service: "Shoe Cleaning", price: "₹300 / pair" },
];

import { useSeo } from "@/lib/seo";

const PriceList: React.FC = () => {
  useSeo({
    title: "Price List | TT Dry Cleaning – Laundry & Dry Cleaning in Porur, Chennai",
    description: "View TT Dry Cleaning's transparent price list for wash & iron, dry cleaning, steam ironing, curtain cleaning, and shoe cleaning near SRM Ramapuram, Porur, Chennai.",
    url: "https://tt-dry-cleaning.vercel.app/price-list",
    image: "https://tt-dry-cleaning.vercel.app/hero.png",
    type: "article",
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="min-h-screen bg-slate-50 py-20">
          <div className="max-w-4xl mx-auto px-6">

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h1 className="text-3xl font-bold text-center mb-2">
                Price List
              </h1>

              <h2 className="text-lg font-medium text-center text-gray-600 mb-8">
                Transparent Rates for Laundry &amp; Dry Cleaning Services
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                {priceList.map((item) => (
                  <div
                    key={item.service}
                    className="flex items-center justify-between border rounded-xl px-5 py-4 hover:shadow-sm transition"
                  >
                    <div className="flex items-center gap-3">
                      <IndianRupee className="w-5 h-5 text-sky-500" aria-hidden="true" />
                      <span className="font-medium">
                        {item.service}
                      </span>
                    </div>

                    <span className="font-semibold text-sky-600">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-center text-sm text-gray-500 mt-6">
                * Prices may vary based on fabric type and quantity.
              </p>

              <div className="mt-8 pt-6 border-t flex flex-wrap items-center justify-center gap-6 text-sm font-semibold">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-sky-500 hover:text-sky-600 transition-colors"
                >
                  Back to Home
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/laundry-service-porur"
                  className="inline-flex items-center gap-1.5 text-sky-500 hover:text-sky-600 transition-colors"
                >
                  Laundry Service in Porur
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/dry-cleaning-porur"
                  className="inline-flex items-center gap-1.5 text-sky-500 hover:text-sky-600 transition-colors"
                >
                  Dry Cleaning in Porur
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default PriceList;
