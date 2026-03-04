import { motion } from "framer-motion";
import { CheckCircle, Shield, Zap, Target } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get your vehicle specs decoded in under 2 seconds. No waiting, no manual lookups.",
  },
  {
    icon: Target,
    title: "Exact Fitment Match",
    description:
      "Every part recommendation is matched to your specific make, model, year, engine, and trim.",
  },
  {
    icon: Shield,
    title: "100% Fitment Guarantee",
    description:
      "If a recommended part doesn't fit, we'll take it back — no questions asked, free return.",
  },
  {
    icon: CheckCircle,
    title: "Trusted Data Sources",
    description:
      "Vehicle data pulled from NHTSA, manufacturer databases, and verified OEM records.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-24 bg-gradient-dark relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full glow-orange opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl mb-4">
            Why VIN Lookup{" "}
            <span className="text-gradient-fire">Changes Everything</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Shopping by VIN means every part is verified for your exact vehicle.
            Here's what you get.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-6 rounded-xl bg-gradient-card border border-border shadow-card hover:border-primary/30 transition-colors"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-xl mb-1 text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
