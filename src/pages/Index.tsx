// import { Navbar } from "@/components/portfolio/Navbar";
// import { Hero } from "@/components/portfolio/Hero";
// import { About } from "@/components/portfolio/About";
// import { Projects } from "@/components/portfolio/Projects";
// import { Contact } from "@/components/portfolio/Contact";
// import { Footer } from "@/components/portfolio/Footer";
// import { Cursor } from "@/components/portfolio/Cursor";
// import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
// import Experience from "@/components/portfolio/Experience";

// const Index = () => {
//   return (
//     <div className="relative min-h-screen">
//       <SmoothScroll />
//       <Cursor />
//       <Navbar />
//       <main>
//         <Hero />
//         <section id="experience" />
//         <section id="skills" />
//         <About />
//         <Experience />
//         <Projects />
//         <Contact />
//       </main>
//       <Footer />
//     </div>
//   );
// };

// export default Index;

import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience"; // 👈 Add this
import { Projects } from "@/components/portfolio/Projects";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Cursor } from "@/components/portfolio/Cursor";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import Skills from "@/components/portfolio/Skills";
import Personal from "@/components/portfolio/Personal";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <SmoothScroll />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        {/* <Personal /> */}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
