// import { motion } from "framer-motion";
// import {
//   CheckCircle2,
//   Briefcase,
//   Calendar,
//   MapPin,
//   Building2,
//   ArrowUpRight,
// } from "lucide-react";

// const experiences = [
//   {
//     title: "Web Developer",
//     company: "Aalan Tech Software, Salem",
//     period: "JAN 2026 - Present",
//     location: "Salem, Tamil Nadu",
//     description: [
//       "Worked on real-time ERP and product-based web applications using MERN Stack",
//       "Developed frontend modules using React.js and backend APIs using Node.js & Express.js",
//       "Managed MongoDB database operations and REST API integrations",
//       "Improved application performance, user interaction, and data handling",
//       "Collaborated with team members to deliver scalable business solutions",
//     ],
//     achievements: [
//       "Successfully contributed to real-time ERP product development",
//       "Built and integrated REST APIs for multiple web applications",
//     ],
//   },
// ];

// // const projects = [
// //   {
// //     name: "Aalan ERP System",
// //     tech: "MERN Stack",
// //     description:
// //       "Worked on Employee and Admin management modules in both frontend and backend. Improved data handling and enhanced user interaction.",
// //   },
// //   {
// //     name: "Code Campus Website & ERP",
// //     tech: "MERN Stack",
// //     description:
// //       "Built responsive frontend using React.js. Integrated frontend with backend REST APIs. Worked on MongoDB database operations.",
// //   },
// //   {
// //     name: "Skimiter Automation Website",
// //     tech: "React",
// //     description:
// //       "Built responsive website independently. Designed mobile-friendly UI with clean layout. Ensured cross-device compatibility.",
// //   },
// // ];

// const keyAchievements = [
//   "Successfully contributed to real-time ERP product development",
//   "Built and integrated REST APIs for multiple web applications",
//   "Independently developed responsive MERN stack applications",
//   "Worked on both frontend and backend modules in production-level projects",
//   "Improved backend data handling and frontend user experience",
// ];

// export const Experience = () => (
//   <section id="experience" className="section-pad relative">
//     <div className="max-w-7xl mx-auto px-4">
//       {/* Header */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         className="text-center mb-12"
//       >
//         <div className="text-primary text-xs font-bold tracking-widest mb-3">
//           • WORK EXPERIENCE
//         </div>
//         <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
//           My Professional <span className="gradient-text">Journey</span>
//         </h2>
//         <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
//           Hands-on experience in building scalable web applications using MERN
//           stack
//         </p>
//       </motion.div>

//       {/* Experience Timeline */}
//       <div className="grid lg:grid-cols-2 gap-8 mb-16">
//         {experiences.map((exp, idx) => (
//           <motion.div
//             key={exp.title}
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: idx * 0.1 }}
//             className="glass-card rounded-3xl p-6 lg:col-span-2"
//           >
//             <div className="flex flex-wrap justify-between items-start mb-4">
//               <div>
//                 <h3 className="text-2xl font-bold">{exp.title}</h3>
//                 <div className="flex items-center gap-2 mt-1 text-muted-foreground">
//                   <Building2 className="w-4 h-4" />
//                   <span className="text-sm">{exp.company}</span>
//                 </div>
//               </div>
//               <div className="flex gap-3">
//                 <div className="flex items-center gap-1 text-xs text-muted-foreground">
//                   <Calendar className="w-3 h-3" />
//                   <span>{exp.period}</span>
//                 </div>
//                 <div className="flex items-center gap-1 text-xs text-muted-foreground">
//                   <MapPin className="w-3 h-3" />
//                   <span>{exp.location}</span>
//                 </div>
//               </div>
//             </div>

//             <ul className="space-y-2 mb-4">
//               {exp.description.map((item, i) => (
//                 <li key={i} className="flex items-start gap-3 text-sm">
//                   <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
//                   <span className="text-muted-foreground">{item}</span>
//                 </li>
//               ))}
//             </ul>
//           </motion.div>
//         ))}
//       </div>

//       {/* Projects Section */}
//       {/* <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         className="mb-16"
//       >
//         <div className="text-primary text-xs font-bold tracking-widest mb-5 text-center">
//           • Projects I’ve Worked On at Aalan Tech Soft (ATS)
//         </div>
//         <h3 className="text-3xl font-bold text-center mb-8">
//           Featured <span className="gradient-text">Projects</span>
//         </h3>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
//           {projects.map((project, idx) => (
//             <motion.div
//               key={project.name}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: idx * 0.05 }}
//               whileHover={{ y: -6 }}
//               className="glass-card rounded-2xl p-5 cursor-default"
//               data-cursor="hover"
//             >
//               <div className="flex items-start justify-between mb-3">
//                 <h4 className="font-bold text-lg">{project.name}</h4>
//                 <span className="pill-badge text-[10px]">{project.tech}</span>
//               </div>
//               <p className="text-sm text-muted-foreground leading-relaxed">
//                 {project.description}
//               </p>
//             </motion.div>
//           ))}
//         </div>
//       </motion.div> */}

//       {/* Key Achievements */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         className="glass-card rounded-3xl p-6"
//       >
//         <div className="flex items-center gap-2 mb-4">
//           <Briefcase className="w-5 h-5 text-primary" />
//           <h3 className="text-xl font-bold">Key Achievements</h3>
//         </div>
//         <div className="grid sm:grid-cols-2 gap-3">
//           {keyAchievements.map((achievement, idx) => (
//             <div key={idx} className="flex items-start gap-3">
//               <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
//               <span className="text-sm text-muted-foreground">
//                 {achievement}
//               </span>
//             </div>
//           ))}
//         </div>
//       </motion.div>

//       {/* View More Projects Link */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         className="text-center mt-10"
//       >
//         <a href="#projects" className="btn-outline" data-cursor="hover">
//           View All Projects <ArrowUpRight className="w-4 h-4" />
//         </a>
//       </motion.div>
//     </div>
//   </section>
// );

// export default Experience;

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Briefcase,
  Calendar,
  MapPin,
  Building2,
  ArrowUpRight,
  Trophy,
  Star,
  TrendingUp,
  Users,
  Code2,
  Rocket,
} from "lucide-react";

const experiences = [
  {
    title: "Web Developer",
    company: "Aalan Tech Software, Salem",
    period: "JAN 2026 - Present",
    location: "Salem, Tamil Nadu",
    type: "Full-time • On-site",
    description: [
      "Worked on real-time ERP and product-based web applications using MERN Stack",
      "Developed frontend modules using React.js and backend APIs using Node.js & Express.js",
      "Managed MongoDB database operations and REST API integrations",
      "Improved application performance, user interaction, and data handling",
      "Collaborated with team members to deliver scalable business solutions",
    ],
    achievements: [
      "Successfully contributed to real-time ERP product development",
      "Built and integrated REST APIs for multiple web applications",
    ],
  },
];

const keyAchievements = [
  {
    title: "Real-time ERP Development",
    desc: "Successfully contributed to real-time ERP product development",
    icon: Rocket,
    color: "#8B5CF6",
  },
  {
    title: "REST API Integration",
    desc: "Built and integrated REST APIs for multiple web applications",
    icon: Code2,
    color: "#A78BFA",
  },
  {
    title: "Independent Development",
    desc: "Independently developed responsive MERN stack applications",
    icon: TrendingUp,
    color: "#C084FC",
  },
  {
    title: "Full-stack Expertise",
    desc: "Worked on both frontend and backend modules in production-level projects",
    icon: Users,
    color: "#E879F9",
  },
  {
    title: "Performance Optimization",
    desc: "Improved backend data handling and frontend user experience",
    icon: Star,
    color: "#F0ABFC",
  },
];

const stats = [
  { label: "Projects Completed", value: "15+", icon: Code2 },
  { label: "ERP Modules Developed", value: "5+", icon: Users },
  { label: "Tools & Technologies", value: "15+", icon: Trophy },
  { label: "Experience", value: "1 Year", icon: Briefcase },
];

export const Experience = () => (
  <section id="experience" className="section-pad relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-4 relative z-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="text-primary text-xs font-bold tracking-widest mb-3 inline-flex items-center gap-2">
          <Briefcase className="w-3 h-3" /> • WORK EXPERIENCE
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
          My Professional <span className="gradient-text">Journey</span>
        </h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Hands-on experience in building scalable web applications using MERN
          stack
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
      >
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-4 text-center"
            >
              <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold gradient-text">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Experience Timeline with Timeline line */}
      <div className="relative mb-16">
        {/* Timeline line */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden md:block" />

        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.title}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative pl-0 md:pl-16"
          >
            {/* Timeline dot */}
            <div className="absolute left-0 top-6 w-4 h-4 rounded-full bg-primary hidden md:block">
              <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-50" />
            </div>

            <div className="glass-card rounded-3xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-2xl font-bold">{exp.title}</h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-primary/20 text-primary">
                      {exp.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                    <Building2 className="w-4 h-4" />
                    <span className="text-sm font-medium">{exp.company}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 mt-2 md:mt-0">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full">
                    <Calendar className="w-3 h-3" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full">
                    <MapPin className="w-3 h-3" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div>
                  <h4 className="text-sm font-semibold text-primary mb-3">
                    Key Responsibilities
                  </h4>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-2 text-sm"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-primary mb-3">
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 + 0.2 }}
                        className="flex items-start gap-2 text-sm"
                      >
                        <Trophy className="w-3.5 h-3.5 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Key Achievements with Icons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold">
            Key <span className="gradient-text">Achievements</span>
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Milestones I'm proud of during my journey
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {keyAchievements.map((achievement, idx) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card rounded-2xl p-4 group cursor-default"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                    style={{ background: `${achievement.color}20` }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: achievement.color }}
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">
                      {achievement.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {achievement.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-10"
      >
        <div className="inline-flex flex-col sm:flex-row gap-4">
          <a href="#projects" className="btn-primary" data-cursor="hover">
            View All Projects <ArrowUpRight className="w-4 h-4" />
          </a>
          {/* <a
            href="/Kalai_Yarasan_Resume.pdf"
            download
            className="btn-outline"
            data-cursor="hover"
          >
            Download Resume <Briefcase className="w-4 h-4" />
          </a> */}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Experience;
