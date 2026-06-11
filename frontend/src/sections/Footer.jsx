import { Sparkles, Linkedin, Instagram, Youtube, Twitter } from "lucide-react";
import { BRAND, CALENDLY_URL } from "@/lib/site";

const cols = [
  {
    title: "Services",
    links: ["AI Avatar Creation", "Voice Cloning", "Content Engine", "Brand Strategy"],
  },
  {
    title: "Company",
    links: ["Pricing", "Case Studies", "FAQ", "Contact"],
  },
  {
    title: "Resources",
    links: ["Playbook", "ROI Calculator", "Blog", "Demo"],
  },
];

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 border-t border-white/5" data-testid="site-footer">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-electric-400 to-violet-400 grid place-items-center">
                <Sparkles className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-2xl">{BRAND}</span>
            </div>
            <p className="mt-5 text-white/55 max-w-sm leading-relaxed">
              The AI personal brand agency for founders, executives and experts who refuse to spend
              their week in front of a camera.
            </p>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="footer-cta"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-ink-950 px-5 py-2.5 text-sm font-semibold hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] transition-all"
            >
              Book a strategy call
            </a>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="text-xs uppercase tracking-[0.22em] text-white/40">{c.title}</div>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-white/75 hover:text-white transition-colors"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="text-xs uppercase tracking-[0.22em] text-white/40">Social</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Youtube, label: "YouTube" },
                { Icon: Twitter, label: "Twitter" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  data-testid={`footer-social-${label.toLowerCase()}`}
                  className="h-10 w-10 grid place-items-center rounded-full glass hover:bg-white/10 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-white/5 pt-8">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {BRAND}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/50">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
