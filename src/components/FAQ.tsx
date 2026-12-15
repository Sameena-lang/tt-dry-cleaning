import { motion } from "framer-motion";
import type { FC, ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqItem {
  question: string;
  answer: ReactNode;
}

const faqs: FaqItem[] = [
  {
    question: "How do I book a laundry or dry cleaning pickup?",
    answer:
      "You can book a pickup by messaging us on WhatsApp, calling +91 98418 71508, or submitting your details through the contact form below. We are open 8:00 AM–9:00 PM, all days.",
  },
  {
    question: "Do you offer doorstep pickup and delivery?",
    answer:
      "Yes, we provide laundry pickup and delivery in Porur, near SRM Ramapuram, and nearby areas in Chennai. Contact us to confirm availability for your location.",
  },
  {
    question: "What cleaning services do you provide?",
    answer:
      "We offer Wash & Iron, Dry Cleaning for delicate and formal garments, Steam Ironing, Curtain Cleaning, and Shoe Cleaning.",
  },
  {
    question: "Where can I check your service prices?",
    answer: (
      <>
        You can view our current rates on the{" "}
        <Link
          to="/price-list"
          className="font-semibold text-sky-500 hover:text-sky-600 underline underline-offset-2"
        >
          Price List
        </Link>{" "}
        page. Final pricing may vary based on fabric type and quantity.
      </>
    ),
  },
  {
    question: "Do you have services tailored for college students?",
    answer:
      "Yes, we offer student laundry near SRM Ramapuram and nearby hostels or PGs. Reach out to us for details.",
  },
];

const FAQ: FC = () => {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-sky-500">Frequently</span>{" "}
            <span className="text-foreground">Asked Questions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Quick answers about our pickup, cleaning services, and booking.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-card p-6 md:p-8 shadow-lg border border-border/50"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-sky-500 transition-colors">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
