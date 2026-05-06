import {
  Github,
  Linkedin,
  Mail,
  Instagram,
  ArrowUpRight,
  Heart,
} from "lucide-react";

export const Footer = () => (
  <footer className="bg-[#0b0d1f] text-white pt-16 pb-6 mt-10">
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-5 gap-10">
      <div className="lg:col-span-2">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center font-extrabold">
            K
          </div>
          <span className="font-extrabold tracking-wider">
            KALAI YARASAN . S
          </span>
        </div>
        <p className="text-sm text-white/60 mb-5 max-w-sm">
          Full Stack Developer specializing in MERN stack and building
          exceptional web applications.
        </p>
        <div className="flex gap-3">
          <a
            href="https://github.com/Kalaiyarasan63"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            data-cursor="hover"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/kalaiyarasan"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            data-cursor="hover"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:kalaiyarasanks248@gmail.com"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            data-cursor="hover"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com/lovelan_boy_kalai?igsh=NXdlMXVmdWc3Y2xi"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition"
            data-cursor="hover"
          >
            <Instagram className="w-4 h-4" />
          </a>
        </div>
      </div>

      <Col
        title="Quick Links"
        items={["Home", "About", "Experience", "Projects", "Skills", "Contact"]}
      />
      <Col
        title="Services"
        items={[
          "Web Development",
          "ERP Development",
          "API Development",
          "Frontend Development",
          "Backend Development",
        ]}
      />
      <Col
        title="Technologies"
        items={["MERN Stack", "React.js", "Node.js", "Express.js", "MongoDB"]}
      />
    </div>

    <div className="max-w-7xl mx-auto px-4 mt-10">
      <div className="glass-card rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 bg-white/5 border-white/10">
        <div>
          <div className="text-sm font-bold">Let's Connect</div>
          <div className="text-xs text-white/60">
            Have a project in mind? Let's turn your ideas into reality.
          </div>
        </div>
        <a href="#contact" className="btn-primary" data-cursor="hover">
          Let's Connect <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/50">
      <div>© 2026 Kalai Yarasan . S. All rights reserved.</div>
      <div className="flex items-center gap-1">
        Made with <Heart className="w-3 h-3 text-primary fill-primary" /> and
        lots of ☕
      </div>
    </div>
  </footer>
);

const Col = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <div className="font-bold mb-4">{title}</div>
    <ul className="space-y-2 text-sm text-white/60">
      {items.map((i) => (
        <li key={i}>
          <a href="#" className="hover:text-white transition">
            {i}
          </a>
        </li>
      ))}
    </ul>
  </div>
);