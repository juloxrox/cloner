import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CALENDLY_URL } from "@/lib/site";

export default function StickyMobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      data-testid="sticky-mobile-cta"
      className={`md:hidden fixed inset-x-3 bottom-3 z-40 safe-bottom transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0 pointer-events-none"
      }`}
    >
      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-between rounded-2xl glass-strong px-5 py-3.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.7)]"
      >
        <span className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/55">
            Ready to scale
          </span>
          <span className="font-display text-base font-semibold">Book a strategy call</span>
        </span>
        <span className="h-10 w-10 rounded-full bg-white text-ink-950 grid place-items-center">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </a>
    </div>
  );
}
