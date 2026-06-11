import { motion } from "framer-motion";
import { Upload, Mic, Cpu, Send } from "lucide-react";
import { SectionHeader } from "./Problem";

const steps = [
  {
    n: "01",
    icon: Upload,
    title: "Upload photos",
    body: "Send us 20–30 photos of yourself. No studio. No film crew.",
  },
  {
    n: "02",
    icon: Mic,
    title: "Record your voice",
    body: "A 3-minute voice sample on your phone. That's enough.",
  },
  {
    n: "03",
    icon: Cpu,
    title: "We build your AI twin",
    body: "Our team trains your avatar, voice and brand model in days.",
  },
  {
    n: "04",
    icon: Send,
    title: "Publish unlimited content",
    body: "Approve scripts. We render videos. You post and grow.",
  },
];

export default function Solution() {
  return (
    <section className="relative py-24 md:py-32" data-testid="solution-section">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="The solution"
          title={
            <>
              We build your{" "}
              <span className="text-gradient">AI twin</span>.
            </>
          }
          subtitle="A hyper-realistic version of you that talks, teaches and sells — at the scale of the internet."
        />

        <div className="mt-16 relative">
          {/* connecting line */}
          <div className="hidden lg:block absolute top-[68px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                data-testid={`solution-step-${i}`}
                className="relative"
              >
                <div className="relative rounded-3xl glass p-6 h-full hover:bg-white/[0.06] transition-colors group">
                  <div className="flex items-center justify-between">
                    <div className="h-14 w-14 grid place-items-center rounded-2xl bg-gradient-to-br from-electric-500/20 to-violet-500/20 border border-white/10 group-hover:border-electric-300/40 transition-colors">
                      <s.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="font-mono-display text-xs text-white/40 tracking-widest">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/60 leading-relaxed">
                    {s.body}
                  </p>

                  {/* dot on timeline */}
                  <div className="hidden lg:block absolute -top-[26px] left-8 h-3 w-3 rounded-full bg-electric-400 shadow-[0_0_20px_#60A5FA]" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
