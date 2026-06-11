import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { SectionHeader } from "./Problem";

const testimonials = [
  {
    quote:
      "We replaced 14 hours of weekly filming with 30 minutes of approvals. Inbound leads tripled in 90 days.",
    name: "Mara Petrov",
    role: "Founder, NorthStar Capital",
    company: "NORTHSTAR",
    metric: "+312% inbound leads",
    img: "https://images.unsplash.com/photo-1769636929131-56dd60238266?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGVudHJlcHJlbmV1cnxlbnwwfHx8fDE3ODExNzYzNzZ8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    quote:
      "I closed two €40k retainers from LinkedIn videos my AI twin recorded while I was on holiday in Bali.",
    name: "Daniel Achebe",
    role: "Executive coach",
    company: "EXECLINE",
    metric: "€80k closed in 30 days",
    img: "https://images.unsplash.com/photo-1771898343647-bd979ad8cca5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGVudHJlcHJlbmV1cnxlbnwwfHx8fDE3ODExNzYzNzZ8MA&ixlib=rb-4.1.0&q=85",
  },
  {
    quote:
      "Our managing partners hated being on camera. Now we publish 4× a week. Our recruiting funnel is unrecognizable.",
    name: "Léa Moreau",
    role: "CMO, Halcyon Law",
    company: "HALCYON",
    metric: "4× weekly output",
    img: "https://images.unsplash.com/photo-1737574821698-862e77f044c1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1OTV8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGVudHJlcHJlbmV1cnxlbnwwfHx8fDE3ODExNzYzNzZ8MA&ixlib=rb-4.1.0&q=85",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];
  const go = (delta) =>
    setIdx((i) => (i + delta + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-24 md:py-32" data-testid="testimonials-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Proof"
          title={
            <>
              Loved by{" "}
              <span className="text-gradient">operators who ship</span>.
            </>
          }
          subtitle="Time saved, revenue generated, visibility multiplied — straight from our clients."
        />

        <div className="mt-14 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="grid lg:grid-cols-5 gap-6 items-stretch"
              data-testid={`testimonial-active-${idx}`}
            >
              <div className="lg:col-span-3 relative rounded-3xl glass p-8 md:p-12 overflow-hidden">
                <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
                <Quote className="h-10 w-10 text-electric-300/60" />
                <p className="relative mt-6 font-display text-2xl md:text-3xl leading-snug">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="relative mt-10 flex items-center gap-4">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="h-14 w-14 rounded-full object-cover border border-white/15"
                  />
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-sm text-white/60">{t.role}</div>
                  </div>
                  <div className="ml-auto hidden md:block font-display font-bold tracking-[0.18em] text-white/40 text-sm">
                    {t.company}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 grid gap-6">
                <div className="rounded-3xl glass p-8 flex flex-col justify-center bg-gradient-to-br from-electric-500/15 to-violet-500/10">
                  <div className="text-xs uppercase tracking-[0.22em] text-white/55">Result</div>
                  <div className="mt-2 font-display text-3xl md:text-4xl font-bold text-gradient-blue">
                    {t.metric}
                  </div>
                </div>
                <div className="rounded-3xl glass p-6 flex items-center justify-between">
                  <button
                    onClick={() => go(-1)}
                    data-testid="testimonial-prev"
                    className="h-12 w-12 rounded-full glass hover:bg-white/10 grid place-items-center"
                    aria-label="Previous"
                  >
                    <ArrowLeft className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-1.5">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setIdx(i)}
                        data-testid={`testimonial-dot-${i}`}
                        className={`h-1.5 rounded-full transition-all ${
                          i === idx ? "w-8 bg-white" : "w-1.5 bg-white/30"
                        }`}
                        aria-label={`Go to testimonial ${i + 1}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => go(1)}
                    data-testid="testimonial-next"
                    className="h-12 w-12 rounded-full glass hover:bg-white/10 grid place-items-center"
                    aria-label="Next"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
