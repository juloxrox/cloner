import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { SectionHeader } from "./Problem";

const before = [
  "10 hours/week creating content",
  "Expensive video production",
  "Inconsistent posting cadence",
  "Low visibility, slow growth",
];
const after = [
  "Content created automatically",
  "Consistent daily brand presence",
  "Compounding authority & reach",
  "More leads, deals, opportunities",
];

export default function BeforeAfter() {
  const containerRef = useRef(null);
  const [pos, setPos] = useState(50);

  const handleMove = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPos((x / rect.width) * 100);
  };

  return (
    <section className="relative py-24 md:py-32" data-testid="before-after-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Before · After"
          title={
            <>
              From invisible to{" "}
              <span className="text-gradient">unmissable</span>.
            </>
          }
          subtitle="Drag the slider to see what changes the day your AI twin goes live."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14"
        >
          <div
            ref={containerRef}
            data-testid="before-after-slider"
            onMouseMove={(e) => e.buttons === 1 && handleMove(e.clientX)}
            onTouchMove={(e) => handleMove(e.touches[0].clientX)}
            onClick={(e) => handleMove(e.clientX)}
            className="relative h-[480px] md:h-[520px] rounded-[2rem] overflow-hidden glass select-none cursor-ew-resize"
          >
            {/* AFTER side (full) */}
            <div className="absolute inset-0 bg-gradient-to-br from-electric-500/15 via-ink-900 to-violet-500/15 p-8 md:p-14">
              <Panel title="After Cloner" tone="after" items={after} />
            </div>

            {/* BEFORE side (clipped) */}
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-800 p-8 md:p-14 border-r border-white/10"
              style={{ width: `${pos}%` }}
            >
              <div className="w-[calc(100vw-2.5rem)] max-w-[calc(1280px-4rem)]">
                <Panel title="Before Cloner" tone="before" items={before} />
              </div>
            </div>

            {/* Drag handle */}
            <div
              className="absolute top-0 bottom-0 w-px bg-white/40 z-20"
              style={{ left: `${pos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-14 w-14 rounded-full bg-white text-ink-950 grid place-items-center shadow-[0_0_40px_rgba(96,165,250,0.5)]">
                <div className="flex items-center gap-0.5">
                  <span className="block h-3 w-0.5 bg-ink-950" />
                  <span className="block h-5 w-0.5 bg-ink-950" />
                  <span className="block h-3 w-0.5 bg-ink-950" />
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-white/40 text-center">
            ← drag · tap · slide →
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Panel({ title, tone, items }) {
  const isAfter = tone === "after";
  return (
    <div className="h-full flex flex-col">
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.22em] w-fit ${
          isAfter
            ? "bg-gradient-to-r from-electric-500/30 to-violet-500/30 border border-electric-300/30 text-white"
            : "bg-white/5 border border-white/10 text-white/70"
        }`}
      >
        {title}
      </span>
      <h3
        className={`mt-5 font-display font-bold tracking-tight text-3xl md:text-5xl leading-[1.05] max-w-md ${
          isAfter ? "text-white" : "text-white/70"
        }`}
      >
        {isAfter ? "Your brand on autopilot." : "You hustling content alone."}
      </h3>
      <ul className="mt-6 space-y-3 max-w-md">
        {items.map((t) => (
          <li
            key={t}
            className={`flex items-start gap-3 text-sm md:text-base ${
              isAfter ? "text-white/90" : "text-white/50"
            }`}
          >
            <span
              className={`mt-0.5 h-5 w-5 rounded-full grid place-items-center shrink-0 ${
                isAfter ? "bg-emerald-400/20 text-emerald-300" : "bg-red-400/15 text-red-300"
              }`}
            >
              {isAfter ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
