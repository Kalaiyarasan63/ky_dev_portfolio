import erp from "@/assets/project-erp.png";
import hospital from "@/assets/project-hospital.png";
import food from "@/assets/project-food.png";
import college from "@/assets/project-college.png";
import skimiter from "@/assets/project-skimiter.png";
import codecampus from "@/assets/project-codecampus.png";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiBootstrap,
  SiGit,
  SiPostman,
  SiMysql,
  SiSpringboot,
  SiPinterest, // ✅ Add Pinterest icon
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { SiVercel } from "react-icons/si"; // v0.dev is built by Vercel

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Who Am I", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
  { label: "About Me", href: "/personal" },

];

export const STATS = [
  { value: "6+", label: "Projects Completed" },
  { value: "1+", label: "Year Experience" },
  { value: "3+", label: "ERP Systems Built" },
  { value: "100%", label: "Dedication" },
];

export const TOOLS = [
  { name: "Claude", color: "#ed8e3a" },
  { name: "ChatGPT", color: "#10A37F" },
  { name: "DeepSeek", color: "#4F46E5" },
  { name: "Grok", color: "#000000" },
  { name: "Lovable", color: "#FF6B6B" },
  { name: "Pinterest", color: "#E60023" }, // ✅ Added Pinterest
  { name: "v0.dev", color: "#000000" }, // ✅ Added v0.dev
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },

];

export const SKILLS = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#3C873A" },
  { name: "Express.js", icon: SiExpress, color: "#000000" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Java", icon: FaJava, color: "#E76F00" },
  { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
];

export const PROJECTS = [
  {
    id: "01",
    tag: "MERN STACK PROJECT",
    title: "Aalan ERP System",
    description:
      "A complete business management solution designed for companies to streamline operations, employee management, role management, and reporting with an intuitive dashboard.",
    features: [
      "Employee Management",
      "Admin Dashboard",
      "Role Based Access Control",
      "Real-time Data Handling",
      "REST API Integration",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    image: erp,
  },
  {
    id: "02",
    tag: "MERN STACK PROJECT",
    title: "Code Campus Website & ERP System",
    description:
      "Built responsive frontend using React.js with backend REST API integration. Developed ERP modules and MongoDB database operations for campus management system.",
    features: [
      "Responsive Frontend",
      "REST API Integration",
      "MongoDB Operations",
      "ERP Modules",
      "Campus Management",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    image: codecampus,
  },
  {
    id: "03",
    tag: "MERN STACK PROJECT",
    title: "We Care Hospital ERP",
    description:
      "Hospital ERP built with MERN stack collaborating with a team. Features API integration, patient management and hospital business logic.",
    features: [
      "Patient Management",
      "Appointment Scheduling",
      "Doctor Module",
      "MongoDB Operations",
      "Team Collaboration",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    image: hospital,
  },
  {
    id: "04",
    tag: "FULL STACK PROJECT",
    title: "Online Food Delivery App",
    description:
      "Full-stack food delivery application built independently using MERN stack. Includes food listing, cart and order management features.",
    features: [
      "Food Listing & Search",
      "Cart Management",
      "Order Tracking",
      "MongoDB Integration",
      "Responsive UI",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    image: food,
  },
  {
    id: "05",
    tag: "REACT PROJECT",
    title: "Edusitry College Website",
    description:
      "College website built independently using React.js with clean UI design, structured key pages, and responsive accessible UI components.",
    features: [
      "Clean UI Design",
      "Multiple Page Layouts",
      "Accessible Components",
      "Responsive Design",
    ],
    stack: ["React", "JavaScript", "CSS"],
    image: college,
  },
  {
    id: "06",
    tag: "REACT PROJECT",
    title: "Skimiter Automation Website",
    description:
      "Responsive Skimiter Automation website built independently with React.js. Mobile-friendly UI with clean layout and cross-device compatibility.",
    features: [
      "Responsive UI",
      "Cross-device Compatible",
      "Clean Layout",
      "Performance Optimized",
    ],
    stack: ["React", "JavaScript", "CSS"],
    image: skimiter,
  },
];
