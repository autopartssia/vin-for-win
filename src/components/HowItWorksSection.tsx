import { motion } from "framer-motion";
import { Keyboard, Cpu, Car, ShoppingCart } from "lucide-react";

const steps = [
  {
    icon: Keyboard,
    step: "01",
    title: "Enter Your VIN",
    description:
      "Type or paste your 17-character Vehicle Identification Number. Find it on your dashboard, driver's door, or registration.",
  },
  {
    icon: Cpu,
    step: "02",
    title: "Instant VIN Decode",
    description:
      "Our system cross-references NHTSA and manufacturer databases to decode your vehicle data in under 2 seconds.",
  },
  {
    icon: Car,
    step: "03",
    title: "See Your Exact Specs",
    description:
      "Get your vehicle's make, model, year, engine type, transmission, trim level, and more — all verified and accurate.",
  },
  {
    icon: ShoppingCart,
    step: "04",
    title: "Shop With Confidence",
    description:
      "Browse a curated list of parts guaranteed to fit your specific vehicle. No guessing, no returns.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl mb-4">
            How It <span className="text-gradient-fire">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Four simple steps from VIN entry to the perfect part — in under a
            minute.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-border" />
              )}
              <div className="relative z-10 w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-card border border-border flex items-center justify-center group-hover:border-primary/50 transition-colors shadow-card">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <span className="font-display text-3xl text-gradient-fire">
                {step.step}
              </span>
              <h3 className="font-display text-xl mt-2 mb-2 text-foreground">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
