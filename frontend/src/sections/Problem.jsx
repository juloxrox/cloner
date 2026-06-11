import { motion } from "framer-motion";
import { Clock, Users, CalendarX, DollarSign, CameraOff, TrendingDown } from "lucide-react";

const items = [
  { icon: Clock, title: "No time to film", body: "Your calendar is already packed. Filming weekly content is a fantasy." },
  { icon: Users, title: "No production team", body: "Hiring editors, videographers, and writers eats your margin." },
  { icon: CalendarX, title: "Inconsistent posting", body: "You start strong, then disappear for weeks. Your audience forgets you." },
  { icon: DollarSign, title: "Expensive video creation", body: "Studios charge €2k+ per video. Scale becomes impossible." },
  { icon: CameraOff, title: "Camera fatigue", body: "You hate filming. You restart 20 times. You give up." },
  { icon: TrendingDown, title: "Missed opportunities", body: "Every silent week is a deal, a lead, a hire walking past you." },
];

export default function Problem() {
  return (
    <section className="relative py-24 md:py-32" data-testid="problem-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="The reality"
          title={
            <>
              You know you{" "}
              <span className="text-gradient">should</span> create content.
            </>
          }
          subtitle="But six things keep killing your personal brand momentum."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              data-testid={`problem-card-${i}`}
              className="group relative rounded-3xl glass p-7 hover:bg-white/[0.06] transition-all overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-electric-500/10 blur-3xl group-hover:bg-violet-500/20 transition-colors" />
              <div className="relative">
                <div className="h-11 w-11 grid place-items-center rounded-2xl bg-white/5 border border-white/10 text-white/80 group-hover:text-white group-hover:border-electric-300/40 transition-colors">
                  <it.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">{it.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, align = "left" }) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/70">
        <span className="h-1.5 w-1.5 rounded-full bg-electric-300" />
        {eyebrow}
      </span>
      <h2 className="font-display font-bold tracking-tighter text-4xl sm:text-5xl md:text-6xl leading-[1.02] max-w-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-base md:text-lg text-white/60 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
