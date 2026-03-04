import { motion } from "framer-motion";
import { XCircle, DollarSign, Clock, RotateCcw } from "lucide-react";

const painPoints = [
  {
    icon: XCircle,
    title: "Wrong Part, Wrong Fit",
    description:
      "You order a part that looks right, but it doesn't match your engine or trim — now you're stuck with a return.",
  },
  {
    icon: DollarSign,
    title: "Money Wasted on Returns",
    description:
      "Restocking fees, return shipping, and weeks of waiting. One wrong guess costs you time and money.",
  },
  {
    icon: Clock,
    title: "Hours of Research",
    description:
      "Cross-referencing part numbers, reading forums, and still not being 100% sure it'll fit your car.",
  },
  {
    icon: RotateCcw,
    title: "The Guessing Cycle",
    description:
      "Order, hope, install, realize it's wrong, return, repeat. Break the cycle with VIN-verified parts.",
  },
];

const PainPointsSection = () => {
  return (
    <section className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl mb-4">
            Tired of Buying the{" "}
            <span className="text-gradient-fire">Wrong Parts?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every car owner has been there. Here's what happens when you shop
            without knowing your exact vehicle specs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-6 bg-gradient-card rounded-xl border border-border shadow-card group hover:border-primary/30 transition-colors"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                <point.icon className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <h3 className="font-display text-xl mb-1 text-foreground">
                  {point.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {point.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PainPointsSection;
