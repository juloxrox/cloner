import { motion } from "framer-motion";
import { CalendarDays, Cpu, MessageSquare, Clapperboard, Rocket } from "lucide-react";
import { SectionHeader } from "./Problem";

const days = [
  { day: "Day 1", icon: CalendarDays, title: "Upload photos and voice samples", body: "Quick onboarding call. We collect your assets, niche, hooks and target audience." },
  { day: "Day 2", icon: Cpu, title: "AI Twin creation", body: "Avatar training, voice cloning and brand model fine-tuning kick off." },
  { day: "Day 3", icon: MessageSquare, title: "Content strategy setup", body: "Editorial calendar, scripts, hooks and platform-specific formats locked in." },
  { day: "Day 4", icon: Clapperboard, title: "Video production begins", body: "First batch of videos rendered. You review and approve in one tap." },
  { day: "Day 5", icon: Rocket, title: "Ready to publish", body: "Content goes live across platforms. Your AI twin is officially online." },
];

export default function Timeline() {
  return (
    <section id="how" className="relative py-24 md:py-32" data-testid="timeline-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="How it works"
          title={
            <>
              From photos to content in{" "}
              <span className="text-gradient">5 days</span>.
            </>
          }
          subtitle="A premium production pipeline, fully managed for you. No software to learn. No team to hire."
        />

        <div className="mt-16 relative">
          {/* Vertical line */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-electric-400/40 via-violet-400/40 to-transparent md:-translate-x-px" />

          <div className="space-y-10 md:space-y-16">
            {days.map((d, i) => (
              <motion.div
                key={d.day}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.06 }}
                data-testid={`timeline-item-${i}`}
                className={`relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-12 ${
                  i % 2 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-2 h-3 w-3 rounded-full bg-electric-400 shadow-[0_0_24px_rgba(96,165,250,0.8)]" />

                <div className={`${i % 2 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}`}>
                  <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-white/70">
                    {d.day}
                  </div>
                  <h3 className="mt-4 font-display text-2xl md:text-3xl font-semibold leading-tight">
                    {d.title}
                  </h3>
                  <p className="mt-3 text-white/60 leading-relaxed">{d.body}</p>
                </div>
                <div className={`hidden md:flex ${i % 2 ? "md:justify-end md:pr-12" : "md:justify-start md:pl-12"}`}>
                  <div className="h-24 w-24 grid place-items-center rounded-3xl glass border border-white/10 hover:border-electric-300/40 transition-colors">
                    <d.icon className="h-9 w-9 text-white/80" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
