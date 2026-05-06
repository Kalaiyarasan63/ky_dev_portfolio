//About
import { motion } from "framer-motion";
import {
  CheckCircle2,
  User,
  MapPin,
  Mail,
  Phone,
  Download,
  ArrowUpRight,
} from "lucide-react";
import workspace from "@/assets/workspace.jpg";

const points = [
  "Specialized in MERN Stack Development",
  "Backend API Development & Integration",
  "Real-time ERP & Product Development",
  "Clean Code & Best Practices",
];

export const About = () => (
  <section id="about" className="section-pad relative">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-3 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-primary text-xs font-bold tracking-widest mb-3">
            • ABOUT ME
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5">
            Building <span className="gradient-text">solutions</span> & <br />{" "}
            solving problems.
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            I'm a passionate Full Stack Developer with hands-on experience in
            building scalable web applications using the MERN stack. I love
            turning ideas into real-world products that solve business problems.
          </p>
          <ul className="space-y-3 mb-8">
            {points.map((p) => (
              <li
                key={p}
                className="flex items-center gap-3 text-sm font-medium"
              >
                <CheckCircle2 className="w-5 h-5 text-primary" /> {p}
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-primary" data-cursor="hover">
            Know More About Me <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="glass-card rounded-3xl p-6"
        >
          <Row
            icon={<User className="w-4 h-4" />}
            label="Name"
            value="Kalai Yarasan . S"
          />
          <Row
            icon={<MapPin className="w-4 h-4" />}
            label="Location"
            value="Mallur, Salem, Tamil Nadu"
          />
          <Row
            icon={<Mail className="w-4 h-4" />}
            label="Email"
            value="kalaiyarasanks248@gmail.com"
          />
          <Row
            icon={<Phone className="w-4 h-4" />}
            label="Phone"
            value="9944363016"
          />
          {/* <a
            href="/Kalai_Yarasan_Resume.pdf"
            download
            className="btn-outline w-full mt-4"
            data-cursor="hover"
          >
            <Download className="w-4 h-4" /> Download CV
          </a> */}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div
            className="glow-orb w-72 h-72 -top-10 -right-10"
            style={{ background: "hsl(258 91% 67% / 0.3)" }}
          />
          <img
            src={workspace}
            alt="Workspace"
            loading="lazy"
            className="relative rounded-3xl shadow-[var(--shadow-card)]"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

const Row = ({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) => (
  <div className="flex items-start gap-3 py-3 border-b border-border/50 last:border-none">
    <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-primary mt-0.5">
      {icon}
    </div>
    <div>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-sm font-semibold break-all">{value}</div>
    </div>
  </div>
);