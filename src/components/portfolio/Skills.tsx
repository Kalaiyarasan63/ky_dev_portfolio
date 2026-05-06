import { motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
  Sparkles,
} from "lucide-react";

// ✅ Import only existing icons (already in your project)
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiPostman,
  SiMysql,
  SiSpringboot,
  SiRedux,
  SiNextdotjs,
  SiFirebase,
  SiGraphql,
  SiJest,
  SiWebpack,
  SiFigma,
  SiVite,
  SiClaude,
  SiOpenai,
  SiX,
  SiVercel,
  SiGithubactions, // ✅ This exists
} from "react-icons/si";
import { FaJava, FaRobot, FaPython } from "react-icons/fa";
import { DiCss3 } from "react-icons/di";
import { SiCplusplus } from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { GrDocker } from "react-icons/gr";

const getIcon = (name: string) => {
  const iconMap: Record<string, any> = {
    // Frontend
    "React.js": SiReact,
    "React Native": TbBrandReactNative,
    "Next.js": SiNextdotjs,
    JavaScript: SiJavascript,
    TypeScript: SiTypescript,
    HTML5: SiHtml5,
    CSS3: DiCss3,
    "Tailwind CSS": SiTailwindcss,
    Bootstrap: SiBootstrap,
    Redux: SiRedux,
    // Backend
    "Node.js": SiNodedotjs,
    "Express.js": SiExpress,
    "Spring Boot": SiSpringboot,
    Python: FaPython,
    "C++": SiCplusplus,
    Java: FaJava,
    // Database
    MongoDB: SiMongodb,
    MySQL: SiMysql,
    Firebase: SiFirebase,
    PostgreSQL: SiMysql,
    // DevOps & Tools
    Git: SiGit,
    GitHub: SiGit,
    "GitHub Actions": SiGithubactions,
    Docker: GrDocker, // ✅ Using SiAmazon
    Postman: SiPostman,
    Vite: SiVite,
    Webpack: SiWebpack,
    Jest: SiJest,
    GraphQL: SiGraphql,
    // Design
    Figma: SiFigma,
    // AI Tools
    Claude: SiClaude,
    ChatGPT: SiOpenai,
    DeepSeek: FaRobot,
    Grok: SiX,
    "v0.dev": SiVercel,
  };
  return iconMap[name] || Code2;
};

// Rest of your code remains the same...
// (skillCategories, aiTools, SkillLevel, Skills component)

// Detailed skills data
const skillCategories = [
  {
    name: "Frontend Development",
    icon: Layout,
    color: "hsl(239 95% 67%)",
    skills: [
      { name: "React.js", level: 90, years: "1 year", projects: 15 },
      // { name: "Next.js", level: 75, years: "1 year", projects: 3 },
      { name: "JavaScript", level: 65, years: "1 year", projects: 15 },
      // { name: "TypeScript", level: 70, years: "1 year", projects: 4 },
      { name: "HTML5/CSS3", level: 90, years: "1 year", projects: 20 },
      // { name: "Tailwind CSS", level: 85, years: "1 year", projects: 10 },
      { name: "Bootstrap", level: 88, years: "1 year", projects: 12 },
      { name: "Redux", level: 75, years: "1 year", projects: 5 },
    ],
  },
  {
    name: "Backend Development",
    icon: Server,
    color: "hsl(258 91% 67%)",
    skills: [
      { name: "Node.js", level: 85, years: "1 year", projects: 10 },
      { name: "Express.js", level: 85, years: "1 year", projects: 10 },
      { name: "Spring Boot", level: 70, years: "1 year", projects: 3 },
      // { name: "Python", level: 65, years: "1 year", projects: 2 },
      { name: "Java", level: 75, years: "1 year", projects: 5 },
      { name: "REST APIs", level: 88, years: "1 year", projects: 12 },
      // { name: "GraphQL", level: 60, years: "6 months", projects: 1 },
      { name: "JWT Auth", level: 85, years: "1 year", projects: 8 },
    ],
  },
  {
    name: "Database",
    icon: Database,
    color: "hsl(240 95% 67%)",
    skills: [
      { name: "MongoDB", level: 85, years: "1 year", projects: 15 },
      { name: "MySQL", level: 50, years: "2 months", projects: 1 },
      // { name: "Firebase", level: 70, years: "1 year", projects: 4 },
      // { name: "PostgreSQL", level: 65, years: "6 months", projects: 2 },
    ],
  },
  {
    name: "DevOps & Tools",
    icon: Wrench,
    color: "hsl(265 91% 67%)",
    skills: [
      { name: "Git", level: 85, years: "1 year", projects: "All" },
      { name: "GitHub", level: 85, years: "1 year", projects: "All" },
      { name: "GitHub Actions", level: 65, years: "6 months", projects: 2 },
      { name: "Postman", level: 90, years: "1 year", projects: 15 },
      { name: "Docker", level: 55, years: "3 months", projects: 1 },
      { name: "AWS", level: 50, years: "3 months", projects: 1 },
      { name: "Vite", level: 80, years: "1 year", projects: 5 },
      // { name: "Webpack", level: 70, years: "1 year", projects: 3 },
      // { name: "Jest", level: 60, years: "6 months", projects: 2 },
    ],
  },
];

const aiTools = [
  {
    name: "Claude",
    icon: SiClaude,
    color: "#ed8e3a",
    use: "Code generation & debugging",
  },
  {
    name: "ChatGPT",
    icon: SiOpenai,
    color: "hsl(180 100% 40%)",
    use: "Problem solving & learning",
  },
  {
    name: "DeepSeek",
    icon: FaRobot,
    color: "hsl(210 100% 50%)",
    use: "Code optimization & analysis",
  },
  { name: "Grok", icon: SiX, color: "hsl(0 0% 0%)", use: "Technical research" },
  {
    name: "v0.dev",
    icon: SiVercel,
    color: "hsl(0 0% 0%)",
    use: "UI component generation",
  },
];

const SkillLevel = ({ level }: { level: number }) => (
  <div className="w-full bg-secondary rounded-full h-1.5 mt-2 overflow-hidden">
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: `${level}%` }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="h-full rounded-full"
      style={{ background: "var(--gradient-primary)" }}
    />
  </div>
);

export const Skills = () => (
  <section id="skills" className="section-pad relative">
    <div className="max-w-7xl mx-auto px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="text-primary text-xs font-bold tracking-widest mb-3">
          • MY SKILLS
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Technical <span className="gradient-text">Expertise</span>
        </h2>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
          Here's what I bring to the table - technologies I work with and tools
          I use daily
        </p>
      </motion.div>

      {/* Skills Categories */}
      <div className="space-y-12">
        {skillCategories.map((category, catIdx) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIdx * 0.1 }}
            className="glass-card rounded-3xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: category.color }}
              >
                <category.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-bold">{category.name}</h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {category.skills.map((skill, idx) => {
                const IconComponent = getIcon(skill.name);
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.03 }}
                    whileHover={{ y: -3 }}
                    className="p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-all duration-300"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                        {IconComponent ? (
                          <IconComponent className="w-4 h-4 text-primary" />
                        ) : (
                          <Code2 className="w-4 h-4 text-primary" />
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{skill.name}</h4>
                        <div className="flex gap-2 text-xs text-muted-foreground">
                          <span>{skill.years}</span>
                          <span>•</span>
                          <span>{skill.projects} projects</span>
                        </div>
                      </div>
                    </div>
                    <SkillLevel level={skill.level} />
                    <div className="flex justify-between mt-1">
                      <span className="text-[10px] text-muted-foreground">
                        Proficiency
                      </span>
                      <span className="text-[10px] font-semibold text-primary">
                        {skill.level}%
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Tools Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-12 glass-card rounded-3xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-2xl font-bold">AI Tools I Leverage</h3>
        </div>
        <p className="text-muted-foreground mb-6">
          I use AI tools to accelerate development, debug faster, and stay
          productive
        </p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {aiTools.map((tool, idx) => {
            const IconComponent = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -5 }}
                className="text-center p-4 rounded-xl bg-secondary/30"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"
                  style={{ background: tool.color }}
                >
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-sm">{tool.name}</h4>
                <p className="text-[10px] text-muted-foreground mt-1">
                  {tool.use}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: "Years of Coding", value: "1+", icon: Code2 },
          { label: "Projects Completed", value: "15+", icon: CheckCircle2 },
          { label: "Technologies", value: "25+", icon: Server },
          { label: "ERP Modules Built", value: "5+", icon: Layout },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card rounded-2xl p-4 text-center"
          >
            <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold gradient-text">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;
