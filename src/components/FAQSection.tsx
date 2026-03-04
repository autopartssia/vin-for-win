import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Where do I find my VIN?",
    answer:
      "Your VIN (Vehicle Identification Number) is a 17-character code found on your dashboard (visible through the windshield on the driver's side), on a sticker inside the driver's door jamb, or on your vehicle registration and insurance documents.",
  },
  {
    question: "How accurate is the VIN lookup?",
    answer:
      "Our VIN decoder pulls data from authoritative sources including the NHTSA database and manufacturer records. It accurately identifies your make, model, year, engine type, transmission, and trim level. In rare cases, aftermarket modifications won't be reflected — the tool shows factory specifications.",
  },
  {
    question: "What if my VIN doesn't match my vehicle?",
    answer:
      "If the decoded information doesn't match your vehicle, it could mean the VIN was entered incorrectly, or your vehicle has been modified from factory specs. Double-check your VIN and try again. If the issue persists, contact our support team for manual assistance.",
  },
  {
    question: "Can I use this for older or classic cars?",
    answer:
      "Yes! Our VIN decoder supports vehicles from 1981 onwards (when the 17-character VIN standard was adopted). For pre-1981 vehicles, VIN formats vary by manufacturer — contact us and we'll help identify your vehicle manually.",
  },
  {
    question: "What does the 100% fitment guarantee cover?",
    answer:
      "If any part recommended through our VIN-verified system doesn't fit your vehicle, we'll cover the return shipping and provide a full refund — no questions asked. This guarantee applies to all parts purchased through VIN-matched recommendations.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl mb-4">
            Frequently Asked{" "}
            <span className="text-gradient-fire">Questions</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-gradient-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-foreground font-semibold text-left hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
