import { motion } from "framer-motion";
import { ArrowRight, Shield } from "lucide-react";

const FinalCTASection = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full glow-orange opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">
              100% Fitment Guarantee
            </span>
          </div>

          <h2 className="font-display text-4xl md:text-7xl mb-6">
            Ready to Find Parts That{" "}
            <span className="text-gradient-fire">Actually Fit?</span>
          </h2>

          <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
            Enter your VIN, see your exact vehicle specs, and shop with
            confidence. It takes less than 30 seconds.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-fire text-primary-foreground font-semibold text-lg rounded-xl hover:opacity-90 transition-all shadow-fire animate-pulse-glow"
          >
            Find Your Parts Now
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="mt-6 text-muted-foreground text-sm">
            Trusted by mechanics and DIY enthusiasts • 100 years in auto parts
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;
