
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";

import logo from "../../assets/icon/ky.dev-icon.png";

export const Navbar = () => {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (h.scrollTop / total) * 100 : 0);
      setScrolled(window.scrollY > 30);

      for (const l of NAV_LINKS) {
        const el = document.querySelector(l.href);
        if (el) {
          const r = (el as HTMLElement).getBoundingClientRect();
          if (r.top <= 120 && r.bottom >= 120) {
            setActive(l.label);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-secondary/40">
        <div
          className="h-full bg-gradient-primary transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
        <div className="absolute right-4 top-2 text-[10px] font-semibold text-muted-foreground tracking-widest flex items-center gap-2">
          <span className="hidden sm:inline">SCROLL TO EXPLORE</span>
          <span className="text-primary">{Math.round(progress)}%</span>
        </div>
      </div>

      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed top-4 left-0 right-0 z-50 mx-auto max-w-7xl px-4 transition-all"
      >
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
            scrolled
              ? "glass-card"
              : "bg-transparent backdrop-blur-none border border-transparent"
          }`}
        >
          <a
            href="#home"
            className="flex items-center gap-2"
            data-cursor="hover"
          >
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl overflow-hidden shadow-[var(--shadow-glow)]">
              <img
                src={logo}
                alt="Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-extrabold tracking-wider text-xs md:text-base">
              KALAI YARASAN . S
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  data-cursor="hover"
                  className="relative text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {active === l.label && (
                    <motion.span
                      layoutId="dot"
                      className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-primary"
                    />
                  )}
                  <span className={active === l.label ? "text-primary" : ""}>
                    {l.label}
                  </span>
                  {active === l.label && (
                    <motion.span
                      layoutId="underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-gradient-primary rounded-full"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 text-primary text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
            data-cursor="hover"
          >
            Let's Connect <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            className="lg:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mt-2 glass-card rounded-2xl p-4"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 px-3 rounded-lg hover:bg-secondary text-sm font-medium"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </motion.nav>
    </>
  );
};
