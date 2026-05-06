// import { useEffect, useRef, useState } from "react";
// import { motion } from "framer-motion";
// import { CheckCircle2, ExternalLink, Code2 } from "lucide-react";
// import { PROJECTS } from "@/lib/data";

// export const Projects = () => {
//   const wrapperRef = useRef<HTMLDivElement>(null);
//   const trackRef = useRef<HTMLDivElement>(null);
//   const [active, setActive] = useState(0);

//   useEffect(() => {
//     const onScroll = () => {
//       const el = wrapperRef.current;
//       const track = trackRef.current;
//       if (!el || !track) return;
//       const rect = el.getBoundingClientRect();
//       const total = el.offsetHeight - window.innerHeight;
//       const scrolled = Math.min(Math.max(-rect.top, 0), total);
//       const progress = total > 0 ? scrolled / total : 0;
//       const max = track.scrollWidth - window.innerWidth;
//       track.style.transform = `translate3d(${-progress * max}px, 0, 0)`;
//       setActive(Math.round(progress * (PROJECTS.length - 1)));
//     };
//     window.addEventListener("scroll", onScroll, { passive: true });
//     onScroll();
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   return (
//     <section
//       id="projects"
//       ref={wrapperRef}
//       style={{ height: `${PROJECTS.length * 100}vh` }}
//       className="relative"
//     >
//       <div className="sticky top-0 h-screen overflow-hidden flex items-center">
//         <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col gap-3">
//           {PROJECTS.map((p, i) => (
//             <div
//               key={p.id}
//               className={`text-xs font-bold tracking-widest transition-all ${active === i ? "text-primary scale-125" : "text-muted-foreground/50"}`}
//             >
//               {p.id}
//             </div>
//           ))}
//         </div>

//         <div
//           ref={trackRef}
//           className="flex h-full will-change-transform transition-transform duration-100 ease-out"
//         >
//           {PROJECTS.map((p, i) => (
//             <div
//               key={p.id}
//               className="w-screen h-full flex-shrink-0 flex items-center px-4 md:px-16"
//             >
//               <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-10 items-center">
//                 <motion.div
//                   initial={{ opacity: 0, x: -30 }}
//                   animate={
//                     active === i
//                       ? { opacity: 1, x: 0 }
//                       : { opacity: 0.3, x: -10 }
//                   }
//                   transition={{ duration: 0.5 }}
//                 >
//                   <div className="text-primary text-xs font-bold tracking-widest mb-3">
//                     • MY PROJECTS
//                   </div>
//                   <div className="pill-badge mb-4">{p.tag}</div>
//                   <h3 className="text-4xl md:text-5xl font-extrabold mb-4">
//                     {p.title}
//                   </h3>
//                   <p className="text-muted-foreground mb-6 leading-relaxed">
//                     {p.description}
//                   </p>
//                   <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
//                     {p.features.map((f) => (
//                       <li key={f} className="flex items-center gap-2 text-sm">
//                         <CheckCircle2 className="w-4 h-4 text-primary" /> {f}
//                       </li>
//                     ))}
//                   </ul>
//                   <div className="mb-6">
//                     <div className="text-xs font-bold text-muted-foreground mb-2">
//                       Tech Stack:
//                     </div>
//                     <div className="flex flex-wrap gap-2">
//                       {p.stack.map((s) => (
//                         <span
//                           key={s}
//                           className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-primary border border-primary/15"
//                         >
//                           {s}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="flex gap-3">
//                     <a href="#" className="btn-primary" data-cursor="hover">
//                       <ExternalLink className="w-4 h-4" /> Live Demo
//                     </a>
//                     <a
//                       href="https://github.com/Kalaiyarasan63"
//                       target="_blank"
//                       rel="noreferrer"
//                       className="btn-outline"
//                       data-cursor="hover"
//                     >
//                       <Code2 className="w-4 h-4" /> View Code
//                     </a>
//                   </div>
//                   <div className="mt-6 text-xs text-muted-foreground">
//                     — Scroll to navigate projects
//                   </div>
//                 </motion.div>

//                 <motion.div
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   animate={
//                     active === i
//                       ? { opacity: 1, scale: 1 }
//                       : { opacity: 0.4, scale: 0.95 }
//                   }
//                   transition={{ duration: 0.6 }}
//                   className="relative"
//                 >
//                   <div className="absolute -inset-6 bg-gradient-primary opacity-20 blur-3xl rounded-3xl" />
//                   <img
//                     src={p.image}
//                     alt={p.title}
//                     loading="lazy"
//                     className="relative rounded-2xl shadow-[var(--shadow-card)] border border-primary/15 w-full"
//                   />
//                 </motion.div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };





import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Code2 } from "lucide-react";
import { PROJECTS } from "@/lib/data";

export const Projects = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      const track = trackRef.current;
      if (!el || !track) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const progress = total > 0 ? scrolled / total : 0;
      const max = track.scrollWidth - window.innerWidth;
      track.style.transform = `translate3d(${-progress * max}px, 0, 0)`;
      setActive(Math.round(progress * (PROJECTS.length - 1)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="projects"
      ref={wrapperRef}
      style={{ height: `${PROJECTS.length * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col gap-3">
          {PROJECTS.map((p, i) => (
            <div
              key={p.id}
              className={`text-xs font-bold tracking-widest transition-all ${active === i ? "text-primary scale-125" : "text-muted-foreground/50"}`}
            >
              {p.id}
            </div>
          ))}
        </div>

        <div
          ref={trackRef}
          className="flex h-full will-change-transform transition-transform duration-100 ease-out"
        >
          {PROJECTS.map((p, i) => (
            <div
              key={p.id}
              className="w-screen h-full flex-shrink-0 flex items-center px-4 md:px-16"
            >
              <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-6 lg:gap-10 items-center">

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={
                    active === i
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0.3, x: -10 }
                  }
                  transition={{ duration: 0.5 }}
                >
                  <div className="text-primary text-xs font-bold tracking-widest mb-3">
                    • MY PROJECTS
                  </div>
                  <div className="pill-badge mb-4">{p.tag}</div>
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 leading-tight">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed text-sm md:text-base">
                    {p.description}
                  </p>

                  {/* Tablet only image - content கீழே */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={
                      active === i
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0.4, scale: 0.95 }
                    }
                    transition={{ duration: 0.6 }}
                    className="relative block lg:hidden mb-4"
                  >
                    <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-2xl rounded-2xl" />
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="relative rounded-xl shadow-[var(--shadow-card)] border border-primary/15 w-full max-h-44 object-cover"
                    />
                  </motion.div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mb-4">
                    <div className="text-xs font-bold text-muted-foreground mb-2">
                      Tech Stack:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-primary border border-primary/15"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <a href="#" className="btn-primary" data-cursor="hover">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                    <a
                      href="https://github.com/Kalaiyarasan63"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline"
                      data-cursor="hover"
                    >
                      <Code2 className="w-4 h-4" /> View Code
                    </a>
                  </div>
                  <div className="mt-4 text-xs text-muted-foreground">
                    — Scroll to navigate projects
                  </div>
                </motion.div>

                {/* Desktop right side image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={
                    active === i
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0.4, scale: 0.95 }
                  }
                  transition={{ duration: 0.6 }}
                  className="relative hidden lg:block"
                >
                  <div className="absolute -inset-6 bg-gradient-primary opacity-20 blur-3xl rounded-3xl" />
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="relative rounded-2xl shadow-[var(--shadow-card)] border border-primary/15 w-full"
                  />
                </motion.div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};