import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeader } from "./Problem";

const faqs = [
  {
    q: "How realistic are the avatars?",
    a: "Indistinguishable to most viewers. We use the most advanced visual and lip-sync models available, fine-tuned on your photos. Friends and clients regularly comment on the videos thinking they were filmed live.",
  },
  {
    q: "How many photos do I need?",
    a: "Around 20–30 photos covering different angles, lighting and expressions. We give you a precise capture guide. If you have professional brand photography, that's even better.",
  },
  {
    q: "Can my avatar speak multiple languages?",
    a: "Yes. Voice cloning supports 40+ languages with native pronunciation and your own vocal characteristics. Many clients run English + 1–4 native markets simultaneously.",
  },
  {
    q: "Do I need to film videos?",
    a: "No. That's the entire point. After the initial photo + voice capture (under 30 minutes), you never have to be on camera again. We handle scripting, rendering and approvals.",
  },
  {
    q: "Who owns the content?",
    a: "You do. Avatar, voice clone, scripts and final videos are 100% your property. We sign airtight IP and confidentiality terms before any work begins.",
  },
  {
    q: "How long does setup take?",
    a: "About 5 working days from kickoff. Day 1: onboarding. Days 2–3: AI twin + strategy. Days 4–5: production and first batch ready to publish.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32" data-testid="faq-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="FAQ"
          title={
            <>
              Everything you{" "}
              <span className="text-gradient">should ask</span>.
            </>
          }
          subtitle="Still curious? Book a 20-minute call and we'll show you a personalized demo."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 max-w-3xl mx-auto rounded-3xl glass p-2 md:p-4"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-white/5 last:border-0 px-4 md:px-6"
                data-testid={`faq-item-${i}`}
              >
                <AccordionTrigger className="py-5 text-left font-display text-lg md:text-xl font-medium hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/65 text-base leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
