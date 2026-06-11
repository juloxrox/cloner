import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { CALENDLY_URL } from "@/lib/site";
import { SectionHeader } from "./Problem";

const tiers = [
  {
    id: "starter",
    name: "Starter",
    price: "€990",
    period: "/month",
    description: "For experts launching their personal brand.",
    cta: "Get started",
    features: [
      "8 AI videos / month",
      "Scripts written for you",
      "Monthly content calendar",
      "Monthly strategy review",
      "1 platform optimized",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "€2,500",
    period: "/month",
    description: "For founders & executives scaling reach.",
    cta: "Scale my brand",
    highlight: true,
    features: [
      "20 AI videos / month",
      "Advanced content strategy",
      "Multi-platform content",
      "Priority support",
      "Custom outfits & backgrounds",
      "Voice cloning in 5 languages",
    ],
  },
  {
    id: "authority",
    name: "Authority",
    price: "€5,000+",
    period: "/month",
    description: "Full personal brand management.",
    cta: "Become the authority",
    features: [
      "Unlimited content",
      "Full personal brand management",
      "Dedicated strategist",
      "Executive thought leadership",
      "Press & podcast pipeline",
      "White-glove production",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32" data-testid="pricing-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Pricing"
          title={
            <>
              Choose your{" "}
              <span className="text-gradient">scale</span>.
            </>
          }
          subtitle="Transparent monthly pricing. Cancel anytime. White-glove production included on every plan."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {tiers.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-testid={`pricing-card-${t.id}`}
              className={`relative rounded-3xl p-8 md:p-10 flex flex-col h-full ${
                t.highlight
                  ? "gradient-border bg-ink-800/80"
                  : "glass"
              }`}
            >
              {t.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-electric-500 to-violet-500 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_0_30px_rgba(96,165,250,0.5)]">
                  <Sparkles className="h-3 w-3" /> Most popular
                </span>
              )}

              <div className="font-display text-2xl font-semibold">{t.name}</div>
              <p className="mt-2 text-sm text-white/55 min-h-[40px]">{t.description}</p>

              <div className="mt-7 flex items-baseline gap-1">
                <span className="font-display text-5xl md:text-6xl font-bold tracking-tighter">
                  {t.price}
                </span>
                <span className="text-white/50">{t.period}</span>
              </div>

              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                data-testid={`pricing-cta-${t.id}`}
                className={`mt-7 w-full inline-flex items-center justify-center rounded-full px-5 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                  t.highlight
                    ? "bg-white text-ink-950 hover:shadow-[0_0_40px_rgba(96,165,250,0.5)]"
                    : "bg-white/5 border border-white/15 text-white hover:bg-white/10"
                }`}
              >
                {t.cta}
              </a>

              <ul className="mt-8 space-y-3 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-white/80">
                    <span className="mt-0.5 h-5 w-5 rounded-full bg-electric-500/15 text-electric-300 grid place-items-center shrink-0">
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-white/40">
          All plans include avatar setup, voice cloning, scripting, rendering, revisions and content strategy.
        </p>
      </div>
    </section>
  );
}
