import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { SectionHeader } from "./Problem";

export default function ROI() {
  const [clients, setClients] = useState(1);
  const [value, setValue] = useState(5000);

  const monthly = clients * value;
  const annual = monthly * 12;
  const fmt = (n) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(n);

  // 12-month growth bars (deterministic to satisfy hook purity)
  const bars = useMemo(() => {
    const out = [];
    for (let i = 1; i <= 12; i++) {
      const seed = (i * 9301 + 49297) % 233280;
      const noise = (seed / 233280) * 8;
      const h = Math.min(100, (i / 12) * 90 + noise);
      out.push(h);
    }
    return out;
  }, [clients, value]);

  return (
    <section id="roi" className="relative py-24 md:py-32" data-testid="roi-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="ROI calculator"
          title={
            <>
              What is staying{" "}
              <span className="text-gradient">invisible</span> costing you?
            </>
          }
          subtitle="Move the sliders. See what one additional client per month — at your average deal size — looks like in a year."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 grid lg:grid-cols-5 gap-6"
        >
          {/* Sliders */}
          <div className="lg:col-span-2 glass rounded-3xl p-7 md:p-9">
            <div>
              <div className="flex items-center justify-between">
                <label className="text-sm text-white/70">Additional clients per month</label>
                <span
                  className="font-display text-2xl font-bold text-gradient-blue"
                  data-testid="roi-clients-value"
                >
                  {clients}
                </span>
              </div>
              <Slider
                value={[clients]}
                onValueChange={(v) => setClients(v[0])}
                min={1}
                max={10}
                step={1}
                className="mt-4"
                data-testid="roi-clients-slider"
              />
              <div className="mt-2 flex justify-between text-[10px] text-white/40 font-mono-display">
                <span>1</span>
                <span>5</span>
                <span>10</span>
              </div>
            </div>

            <div className="mt-10">
              <div className="flex items-center justify-between">
                <label className="text-sm text-white/70">Average client value</label>
                <span
                  className="font-display text-2xl font-bold text-gradient-blue"
                  data-testid="roi-value-amount"
                >
                  {fmt(value)}
                </span>
              </div>
              <Slider
                value={[value]}
                onValueChange={(v) => setValue(v[0])}
                min={1000}
                max={50000}
                step={500}
                className="mt-4"
                data-testid="roi-value-slider"
              />
              <div className="mt-2 flex justify-between text-[10px] text-white/40 font-mono-display">
                <span>€1k</span>
                <span>€25k</span>
                <span>€50k</span>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3">
              <Stat label="Per month" value={fmt(monthly)} />
              <Stat label="Per year" value={fmt(annual)} highlight />
            </div>
          </div>

          {/* Chart card */}
          <div className="lg:col-span-3 relative rounded-3xl glass overflow-hidden p-7 md:p-9">
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-electric-500/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

            <div className="relative flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.22em] text-white/50">Annual revenue lift</div>
                <div
                  className="font-display text-4xl md:text-5xl font-bold mt-2"
                  data-testid="roi-annual-output"
                >
                  {fmt(annual)}
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-emerald-300">
                <TrendingUp className="h-4 w-4" /> +{Math.round((annual / 60000) * 12) || 0}% YoY
              </div>
            </div>

            <div className="relative mt-10 h-56 flex items-end gap-2 md:gap-3">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.6, delay: i * 0.04, ease: "easeOut" }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-electric-500 to-violet-400 shadow-[0_0_20px_rgba(96,165,250,0.4)]"
                  />
                  <span className="text-[10px] font-mono-display text-white/40">
                    {["J","F","M","A","M","J","J","A","S","O","N","D"][i]}
                  </span>
                </div>
              ))}
            </div>

            <p className="relative mt-6 text-sm text-white/55 leading-relaxed">
              Example: a consultant who closes 1 additional client/month at €5,000
              average value generates an extra <span className="text-white font-semibold">€60,000/year</span>.
              Your AI twin pays for itself with one extra deal.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ label, value, highlight }) {
  return (
    <div
      className={`rounded-2xl p-4 border ${
        highlight
          ? "bg-gradient-to-br from-electric-500/20 to-violet-500/20 border-electric-300/30"
          : "bg-white/5 border-white/10"
      }`}
    >
      <div className="text-[10px] uppercase tracking-[0.2em] text-white/55">{label}</div>
      <div className="mt-1 font-display text-xl md:text-2xl font-bold">{value}</div>
    </div>
  );
}
