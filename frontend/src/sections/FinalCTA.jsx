import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { CALENDLY_URL, DEMO_URL } from "@/lib/site";

export default function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32" data-testid="final-cta-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2.5rem] overflow-hidden border border-white/10 bg-gradient-to-br from-ink-800 to-ink-900 px-6 py-16 md:px-16 md:py-24"
        >
          {/* glow */}
          <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-electric-500/30 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-violet-500/30 blur-3xl" />
          <div className="absolute inset-0 bg-grid opacity-30 radial-fade" />

          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full glass-strong px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-electric-300 shadow-[0_0_10px_#60A5FA]" />
              Ready when you are
            </span>
            <h2 className="mt-5 font-display font-bold tracking-tighter text-4xl sm:text-5xl md:text-7xl leading-[0.98]">
              Your expertise deserves a{" "}
              <span className="shimmer-text">bigger audience</span>.
            </h2>
            <p className="mt-6 text-lg text-white/65 max-w-2xl leading-relaxed">
              Stop spending hours creating content. Start scaling your personal
              brand with an AI-powered version of yourself.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                data-testid="final-cta-primary"
                className="group inline-flex items-center gap-2 rounded-full bg-white text-ink-950 px-7 py-4 text-sm font-semibold hover:shadow-[0_0_60px_rgba(96,165,250,0.5)] transition-all hover:-translate-y-0.5"
              >
                Book your strategy call
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href={DEMO_URL}
                data-testid="final-cta-secondary"
                className="inline-flex items-center gap-2 rounded-full glass-strong px-7 py-4 text-sm font-medium hover:bg-white/10 transition-all"
              >
                <Play className="h-4 w-4" /> Watch demo
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.22em] text-white/45">
              <span>• No long-term contract</span>
              <span>• White-glove setup</span>
              <span>• 100% you-owned IP</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
