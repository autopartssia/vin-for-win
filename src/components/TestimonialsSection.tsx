import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Marcus T.",
    role: "DIY Enthusiast",
    rating: 5,
    text: "I used to spend hours cross-referencing part numbers. Now I enter my VIN and see exactly what fits my 2019 Accord. Saved me from ordering the wrong brake pads twice.",
  },
  {
    name: "Sarah K.",
    role: "Independent Mechanic",
    rating: 5,
    text: "As a mechanic, I need parts fast and accurate. The VIN lookup gives me engine specs and trim details instantly — no more guessing on which alternator fits which generation.",
  },
  {
    name: "James R.",
    role: "Classic Car Owner",
    rating: 5,
    text: "Even my '98 Mustang decoded perfectly. I was skeptical, but the VIN tool nailed the engine type and trim. Finally found the right water pump on the first try.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl mb-4">
            Trusted by{" "}
            <span className="text-gradient-fire">Real Car Owners</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-primary text-primary"
                />
              ))}
            </div>
            <span className="text-muted-foreground text-sm">
              4.8/5 from 1,200+ reviews
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-gradient-card rounded-xl border border-border shadow-card"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <p className="text-foreground text-sm leading-relaxed mb-4">
                "{t.text}"
              </p>
              <div>
                <p className="font-semibold text-foreground text-sm">
                  {t.name}
                </p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
