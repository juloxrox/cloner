import { motion } from "framer-motion";
import { ArrowUpRight, Play, Mic, Video, Wand2, Languages, Shirt, MapPin } from "lucide-react";
import { CALENDLY_URL, DEMO_URL } from "@/lib/site";

const stats = [
  { value: "10×", label: "Content output" },
  { value: "90%", label: "Less production time" },
  { value: "24/7", label: "Personal brand presence" },
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-16 md:pb-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-white/70"
              data-testid="hero-eyebrow"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-electric-300 shadow-[0_0_10px_#60A5FA]" />
              AI Personal Brand Agency
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              data-testid="hero-headline"
              className="font-display font-bold tracking-tighter mt-6 text-5xl sm:text-6xl md:text-7xl leading-[0.95]"
            >
              Scale Yourself.{" "}
              <span className="text-gradient">Not Your Schedule.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              data-testid="hero-subheadline"
              className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed"
            >
              Turn your expertise into unlimited content with your own
              AI-powered digital twin. We create your avatar, clone your voice,
              generate scripts, and produce videos — while you focus on growing
              your business.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noreferrer"
                data-testid="hero-primary-cta"
                className="group inline-flex items-center gap-2 rounded-full bg-white text-ink-950 px-6 py-3.5 text-sm font-semibold hover:shadow-[0_0_40px_rgba(96,165,250,0.4)] transition-all hover:-translate-y-0.5"
              >
                Book a Strategy Call
                <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a
                href={DEMO_URL}
                data-testid="hero-secondary-cta"
                className="group inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-medium hover:bg-white/10 transition-all"
              >
                <Play className="h-4 w-4" /> See How It Works
              </a>
            </motion.div>

            {/* Floating stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-12 grid grid-cols-3 gap-3 md:gap-5 max-w-xl"
              data-testid="hero-stats"
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="glass rounded-2xl p-4 md:p-5 hover:bg-white/10 transition-colors"
                >
                  <div className="font-display text-2xl md:text-4xl font-bold text-gradient-blue">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[11px] md:text-xs uppercase tracking-widest text-white/55">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: avatar dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative"
            data-testid="hero-mockup"
          >
            <AvatarMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AvatarMockup() {
  return (
    <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
      {/* Backdrop glow */}
      <div className="absolute -inset-10 bg-gradient-to-br from-electric-500/30 via-violet-500/20 to-transparent blur-3xl rounded-full" />

      {/* Main card */}
      <div className="relative h-full w-full rounded-[2rem] glass-strong overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />

        {/* Top bar */}
        <div className="absolute top-0 inset-x-0 flex items-center justify-between px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/50 font-mono-display">
            cloner.studio
          </span>
        </div>

        {/* Avatar canvas */}
        <div className="absolute inset-x-6 top-16 bottom-24 rounded-2xl bg-gradient-to-br from-ink-700 to-ink-800 overflow-hidden border border-white/5">
          {/* Avatar silhouette */}
          <div className="absolute inset-0 flex items-end justify-center">
            <div className="relative h-[88%] w-[78%]">
              {/* head */}
              <div className="absolute left-1/2 -translate-x-1/2 top-2 h-24 w-24 rounded-full bg-gradient-to-b from-violet-400/50 to-electric-400/50 blur-[2px]" />
              <div className="absolute left-1/2 -translate-x-1/2 top-3 h-[88px] w-[88px] rounded-full bg-gradient-to-br from-violet-300 via-electric-300 to-violet-500" />
              {/* body */}
              <div className="absolute left-1/2 -translate-x-1/2 top-[110px] h-44 w-44 rounded-t-[120px] bg-gradient-to-b from-ink-600 to-ink-800 border-t border-white/10" />
              {/* shoulders glow */}
              <div className="absolute left-1/2 -translate-x-1/2 top-[110px] h-44 w-44 rounded-t-[120px] bg-gradient-to-t from-transparent to-electric-400/20" />
            </div>
          </div>

          {/* scan ring */}
          <div className="absolute left-1/2 top-12 -translate-x-1/2 h-44 w-44 rounded-full border border-electric-300/40 animate-ping-slow" />

          {/* corner badges */}
          <div className="absolute top-3 left-3 rounded-full glass px-2.5 py-1 text-[10px] uppercase tracking-widest text-white/80">
            ● REC
          </div>
          <div className="absolute top-3 right-3 rounded-full glass px-2.5 py-1 text-[10px] font-mono-display text-white/70">
            4K · 30fps
          </div>
        </div>

        {/* Bottom controls */}
        <div className="absolute bottom-0 inset-x-0 px-5 py-4 border-t border-white/5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-2/3 bg-gradient-to-r from-electric-400 to-violet-400 animate-pulse" />
            </div>
            <span className="text-[10px] font-mono-display text-white/60">
              Rendering · 67%
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-[10px] text-white/60">
            <span className="rounded-full glass px-2 py-1">Script ready</span>
            <span className="rounded-full glass px-2 py-1">Voice cloned</span>
            <span className="rounded-full bg-gradient-to-r from-electric-500/30 to-violet-500/30 border border-white/10 px-2 py-1 text-white/90">
              Generating
            </span>
          </div>
        </div>
      </div>

      {/* Floating chips */}
      <FloatingChip
        icon={<Shirt className="h-4 w-4" />}
        label="Outfit · Suit"
        className="absolute -left-6 top-16 animate-float"
      />
      <FloatingChip
        icon={<MapPin className="h-4 w-4" />}
        label="Tokyo skyline"
        className="absolute -right-2 top-32 animate-float-slow"
        accent="violet"
      />
      <FloatingChip
        icon={<Mic className="h-4 w-4" />}
        label="Voice cloned"
        className="absolute -left-4 bottom-32 animate-float"
        accent="violet"
      />
      <FloatingChip
        icon={<Languages className="h-4 w-4" />}
        label="40+ languages"
        className="absolute -right-6 bottom-20 animate-float-slow"
      />
      <FloatingChip
        icon={<Wand2 className="h-4 w-4" />}
        label="Script generated"
        className="absolute -left-2 -bottom-2 animate-float-slow"
      />
      <FloatingChip
        icon={<Video className="h-4 w-4" />}
        label="Video ready · 1:24"
        className="absolute -right-4 -bottom-1 animate-float"
        accent="violet"
      />
    </div>
  );
}

function FloatingChip({ icon, label, className = "", accent = "blue" }) {
  const accentMap = {
    blue: "from-electric-400/30 to-electric-500/10 border-electric-300/30",
    violet: "from-violet-400/30 to-violet-500/10 border-violet-300/30",
  };
  return (
    <div
      className={`glass-strong rounded-full pl-1 pr-3 py-1 flex items-center gap-2 text-xs whitespace-nowrap shadow-2xl ${className}`}
    >
      <span
        className={`h-7 w-7 grid place-items-center rounded-full bg-gradient-to-br ${accentMap[accent]} border`}
      >
        {icon}
      </span>
      <span className="text-white/90">{label}</span>
    </div>
  );
}
