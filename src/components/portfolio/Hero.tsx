// import { motion } from "framer-motion";
// import {
//   Download,
//   Briefcase,
//   Github,
//   Linkedin,
//   Mail,
//   Instagram,
// } from "lucide-react";
// import devImg from "@/assets/developer.png";
// import { STATS } from "@/lib/data";

// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   show: (i: number) => ({
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.7, delay: i * 0.1 },
//   }),
// };

// export const Hero = () => {
//   return (
//     <section id="home" className="relative pt-32 pb-12 overflow-hidden">
//       <div
//         className="glow-orb w-[400px] h-[400px] -top-20 -left-20"
//         style={{ background: "hsl(239 95% 67% / 0.4)" }}
//       />
//       <div
//         className="glow-orb w-[500px] h-[500px] top-40 -right-40"
//         style={{ background: "hsl(258 91% 67% / 0.35)" }}
//       />

//       <div className="relative max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
//         <div>
//           <motion.div
//             custom={0}
//             variants={fadeUp}
//             initial="hidden"
//             animate="show"
//             className="pill-badge mb-6"
//           >
//             <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
//             FULL STACK MERN DEVELOPER & PRODUCT DEVELOPER
//           </motion.div>

//           <motion.h1
//             custom={1}
//             variants={fadeUp}
//             initial="hidden"
//             animate="show"
//             className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-2"
//           >
//             Hi, I'm{" "}
//             <motion.span
//               animate={{ rotate: [0, 14, -8, 14, 0] }}
//               transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2 }}
//               className="inline-block origin-[70%_70%]"
//             >
//               👋
//             </motion.span>
//           </motion.h1>
//           <motion.h2
//             custom={2}
//             variants={fadeUp}
//             initial="hidden"
//             animate="show"
//             className="text-5xl md:text-6xl lg:text-7xl font-extrabold gradient-text mb-6 leading-[1.05]"
//           >
//             Kalai Yarasan
//           </motion.h2>

//           <motion.p
//             custom={3}
//             variants={fadeUp}
//             initial="hidden"
//             animate="show"
//             className="text-muted-foreground text-lg mb-8 max-w-lg leading-relaxed"
//           >
//             I build exceptional digital experiences using the MERN stack.
//             Currently working on real-time ERP and product-based applications.
//           </motion.p>

//           <motion.div
//             custom={4}
//             variants={fadeUp}
//             initial="hidden"
//             animate="show"
//             className="flex flex-wrap gap-4 mb-10"
//           >
//             <a href="#projects" className="btn-primary" data-cursor="hover">
//               <Briefcase className="w-4 h-4" /> View My Work
//             </a>
//             <a
//               href="/Kalai_Yarasan_Resume.pdf"
//               download
//               className="btn-outline"
//               data-cursor="hover"
//             >
//               <Download className="w-4 h-4" /> Download CV
//             </a>
//           </motion.div>

//           <motion.div
//             custom={5}
//             variants={fadeUp}
//             initial="hidden"
//             animate="show"
//           >
//             <p className="text-xs font-semibold tracking-widest text-muted-foreground mb-3">
//               CONNECT WITH ME
//             </p>
//             <div className="flex gap-3">
//               <a
//                 href="https://github.com/Kalaiyarasan63"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="icon-chip"
//                 data-cursor="hover"
//               >
//                 <Github className="w-4 h-4" />
//               </a>
//               <a
//                 href="https://linkedin.com/in/kalaiyarasan"
//                 target="_blank"
//                 rel="noreferrer"
//                 className="icon-chip"
//                 data-cursor="hover"
//               >
//                 <Linkedin className="w-4 h-4" />
//               </a>
//               <a
//                 href="mailto:kalaiyarasanks248@gmail.com"
//                 className="icon-chip"
//                 data-cursor="hover"
//               >
//                 <Mail className="w-4 h-4" />
//               </a>
//               {/* <a
//                 href="https://www.instagram.com/lovelan_boy_kalai?igsh=NXdlMXVmdWc3Y2xi"
//                 className="icon-chip"
//                 data-cursor="hover"
//               >
//                 <Instagram className="w-4 h-4" />
//               </a> */}
//               <a
//                 href="#"
//                 className="icon-chip"
//                 data-cursor="hover"
//               >
//                 <Instagram className="w-4 h-4" />
//               </a>
//             </div>
//           </motion.div>
//         </div>

//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1 }}
//           className="relative flex justify-center items-center"
//         >
//           <div className="absolute w-[460px] h-[460px] rounded-full border border-primary/20 animate-spin-slow" />
//           <div className="absolute w-[360px] h-[360px] rounded-full border border-accent/30" />
//           <div className="absolute w-[460px] h-[460px] rounded-full bg-gradient-primary opacity-20 blur-3xl animate-pulse-glow" />
//           <div className="absolute top-10 right-0 w-3 h-3 rounded-full bg-primary shadow-[0_0_20px_hsl(var(--primary))]" />
//           <div className="absolute bottom-20 left-4 w-2 h-2 rounded-full bg-accent shadow-[0_0_15px_hsl(var(--accent))]" />

//           <motion.img
//             src={devImg}
//             alt="Kalai Yarasan"
//             className="relative z-10 w-[280px] md:w-[360px] drop-shadow-[0_30px_40px_rgba(91,95,251,0.3)]"
//             animate={{ y: [0, -12, 0] }}
//             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//           />

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.8 }}
//             className="absolute bottom-12 -right-2 md:right-0 glass-card rounded-2xl px-4 py-3 flex items-center gap-3"
//           >
//             <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white">
//               <Briefcase className="w-5 h-5" />
//             </div>
//             <div>
//               <div className="text-xl font-extrabold leading-none">6+</div>
//               <div className="text-[11px] text-muted-foreground">
//                 Projects Completed
//               </div>
//             </div>
//           </motion.div>

//           <motion.div
//             animate={{ y: [0, -10, 0] }}
//             transition={{ duration: 4, repeat: Infinity }}
//             className="absolute top-8 -right-2 md:right-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-xs font-bold text-primary border border-primary/20"
//           >
//             1
//           </motion.div>
//         </motion.div>
//       </div>

//       <div className="relative max-w-7xl mx-auto px-4 mt-16">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="glass-card rounded-3xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6"
//         >
//           {STATS.map((s) => (
//             <div key={s.label} className="flex items-center gap-4">
//               <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary">
//                 <Briefcase className="w-5 h-5" />
//               </div>
//               <div>
//                 <div className="text-2xl md:text-3xl font-extrabold">
//                   {s.value}
//                 </div>
//                 <div className="text-xs text-muted-foreground">{s.label}</div>
//               </div>
//             </div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// };





import { motion } from "framer-motion";
import {
  Download,
  Briefcase,
  Github,
  Linkedin,
  Mail,
  Instagram,
} from "lucide-react";
import devImg from "@/assets/developer.png";
import { STATS } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1 },
  }),
};

export const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-12 overflow-hidden">
      <div
        className="glow-orb w-[400px] h-[400px] -top-20 -left-20"
        style={{ background: "hsl(239 95% 67% / 0.4)" }}
      />
      <div
        className="glow-orb w-[500px] h-[500px] top-40 -right-40"
        style={{ background: "hsl(258 91% 67% / 0.35)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="pill-badge mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            FULL STACK MERN DEVELOPER
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] mb-2"
          >
            Hi, I'm{" "}
            <motion.span
              animate={{ rotate: [0, 14, -8, 14, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2 }}
              className="inline-block origin-[70%_70%]"
            >
              👋
            </motion.span>
          </motion.h1>
          <motion.h2
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold gradient-text mb-6 leading-[1.05]"
          >
            Kalai Yarasan
          </motion.h2>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-muted-foreground text-lg mb-8 max-w-lg leading-relaxed"
          >
            Full Stack Web Developer with hands-on experience in MERN Stack development. Currently working at Aalan Tech Software, contributing to real-time ERP and product-based applications.
          </motion.p>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-4 mb-10"
          >
            <a href="#projects" className="btn-primary" data-cursor="hover">
              <Briefcase className="w-4 h-4" /> View My Work
            </a>
            {/* <a
              href="/Kalai_Yarasan_Resume.pdf"
              download
              className="btn-outline"
              data-cursor="hover"
            >
              <Download className="w-4 h-4" /> Download CV
            </a> */}
          </motion.div>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
          >
            <p className="text-xs font-semibold tracking-widest text-muted-foreground mb-3">
              CONNECT WITH ME
            </p>
            <div className="flex gap-3">
              <a
                href="https://github.com/Kalaiyarasan63"
                target="_blank"
                rel="noreferrer"
                className="icon-chip"
                data-cursor="hover"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/kalaiyarasan"
                target="_blank"
                rel="noreferrer"
                className="icon-chip"
                data-cursor="hover"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:kalaiyarasanks248@gmail.com"
                className="icon-chip"
                data-cursor="hover"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="icon-chip"
                data-cursor="hover"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute w-[460px] h-[460px] rounded-full border border-primary/20 animate-spin-slow" />
          <div className="absolute w-[360px] h-[360px] rounded-full border border-accent/30" />
          <div className="absolute w-[460px] h-[460px] rounded-full bg-gradient-primary opacity-20 blur-3xl animate-pulse-glow" />
          <div className="absolute top-10 right-0 w-3 h-3 rounded-full bg-primary shadow-[0_0_20px_hsl(var(--primary))]" />
          <div className="absolute bottom-20 left-4 w-2 h-2 rounded-full bg-accent shadow-[0_0_15px_hsl(var(--accent))]" />

          <motion.img
            src={devImg}
            alt="Kalai Yarasan"
            className="relative z-10 w-[280px] md:w-[360px] drop-shadow-[0_30px_40px_rgba(91,95,251,0.3)]"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-12 -right-2 md:right-0 glass-card rounded-2xl px-4 py-3 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-extrabold leading-none">6+</div>
              <div className="text-[11px] text-muted-foreground">
                Projects Completed
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-8 -right-2 md:right-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-xs font-bold text-primary border border-primary/20"
          >
            1
          </motion.div>
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {STATS.map((s) => (
            <div key={s.label} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-extrabold">
                  {s.value}
                </div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};