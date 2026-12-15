import { CalendarCheck, Sparkles, Truck } from "lucide-react";
import { motion, easeOut } from "framer-motion";
import type { FC } from "react";

interface StepItem {
  step: string;
  title: string;
  description: string;
  icon: FC<{ className?: string }>;
}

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
    y: 30,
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

const steps: StepItem[] = [
  {
    step: "01",
    title: "Schedule Pickup",
    description: "Reach out via WhatsApp or our contact form to book a convenient pickup.",
    icon: CalendarCheck,
  },
  {
    step: "02",
    title: "Cleaning & Care",
    description: "Your garments are sorted, washed, dry-cleaned, or steamed with care.",
    icon: Sparkles,
  },
  {
    step: "03",
    title: "Fresh Delivery",
    description: "Receive your clean, neatly pressed clothes back at your doorstep.",
    icon: Truck,
  },
];

const HowItWorks: FC = () => {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-sky-500">How</span>{" "}
            <span className="text-foreground">It Works</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Simple, hassle-free laundry and dry cleaning in three easy steps.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {steps.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.step}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="rounded-3xl bg-card p-8 shadow-lg border border-border/50 flex flex-col items-start gap-4"
              >
                <div className="w-full flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  <span className="text-2xl font-bold text-sky-500/30">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-foreground">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
