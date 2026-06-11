import { motion } from "framer-motion";
import {
  Bot,
  AudioLines,
  Clapperboard,
  PenLine,
  BrainCircuit,
  Factory,
  Image as ImageIcon,
  Share2,
} from "lucide-react";
import { SectionHeader } from "./Problem";

const features = [
  {
    icon: Bot,
    title: "AI Avatar Creation",
    body: "A photoreal version of you. Same face. Same posture. Same energy.",
    span: "md:col-span-2",
    accent: "from-electric-500/30 to-violet-500/20",
  },
  {
    icon: AudioLines,
    title: "Voice Cloning",
    body: "Your authentic voice in 40+ languages with native intonation.",
    accent: "from-violet-500/30 to-electric-500/20",
  },
  {
    icon: Clapperboard,
    title: "AI Video Generation",
    body: "Hollywood-grade video without a single hour in front of a camera.",
    accent: "from-electric-500/30 to-violet-500/20",
  },
  {
    icon: PenLine,
    title: "Script Writing",
    body: "AI-generated scripts tuned to your tone, niche and audience.",
    accent: "from-violet-500/30 to-electric-500/20",
  },
  {
    icon: BrainCircuit,
    title: "Brand Training",
    body: "We train your AI on your positioning, hooks and signature points of view.",
    accent: "from-electric-500/30 to-violet-500/20",
  },
  {
    icon: Factory,
    title: "Content Engine",
    body: "Weeks of content shipped in hours. Always on. Never burnt out.",
    span: "md:col-span-2",
    accent: "from-violet-500/30 to-electric-500/20",
  },
  {
    icon: ImageIcon,
    title: "Multiple Backgrounds",
    body: "Record once. Appear anywhere — studio, office, beach, stage.",
    span: "md:col-span-2",
    accent: "from-electric-500/30 to-violet-500/20",
  },
  {
    icon: Share2,
    title: "Multi-Platform Content",
    body: "LinkedIn, Instagram, TikTok, YouTube — formatted natively.",
    span: "md:col-span-2",
    accent: "from-violet-500/30 to-electric-500/20",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32" data-testid="features-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="What you get"
          title={
            <>
              Everything you need to{" "}
              <span className="text-gradient">scale your personal brand</span>.
            </>
          }
          subtitle="A complete production studio, brand strategist and content engine — packaged behind your face and voice."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              data-testid={`feature-card-${i}`}
              className={`group relative ${f.span || "md:col-span-1"} rounded-3xl glass p-7 hover:bg-white/[0.06] transition-all overflow-hidden`}
            >
              <div className={`absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br ${f.accent} blur-3xl opacity-60 group-hover:opacity-100 transition-opacity`} />
              <div className="relative">
                <div className="h-12 w-12 grid place-items-center rounded-2xl bg-white/5 border border-white/10 group-hover:border-electric-300/40 transition-colors">
                  <f.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 font-display text-xl md:text-2xl font-semibold leading-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed max-w-md">
                  {f.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
