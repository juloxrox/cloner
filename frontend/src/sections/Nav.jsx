import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { CALENDLY_URL, BRAND, NAV_LINKS } from "@/lib/site";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-nav"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div
          className={`flex items-center justify-between rounded-full px-4 md:px-6 py-3 transition-all duration-500 ${
            scrolled
              ? "glass-strong shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
              : "bg-transparent"
          }`}
        >
          <a href="#top" data-testid="nav-logo" className="flex items-center gap-2 group">
            <div className="relative h-8 w-8 rounded-lg bg-gradient-to-br from-electric-400 to-violet-400 grid place-items-center overflow-hidden">
              <Sparkles className="h-4 w-4 text-white" strokeWidth={2.5} />
              <span className="absolute inset-0 rounded-lg bg-gradient-to-br from-electric-400 to-violet-400 blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">{BRAND}</span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors rounded-full hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="nav-cta-button"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white text-ink-950 px-5 py-2.5 text-sm font-semibold hover:bg-white/90 transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]"
            >
              Book a call
            </a>
            <button
              data-testid="nav-mobile-toggle"
              onClick={() => setOpen(!open)}
              className="md:hidden h-10 w-10 grid place-items-center rounded-full glass"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden mt-2 glass-strong rounded-2xl p-4"
              data-testid="nav-mobile-menu"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 text-sm text-white/80 hover:bg-white/5 rounded-xl"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 px-4 py-3 text-center rounded-xl bg-white text-ink-950 font-semibold"
                >
                  Book a call
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
