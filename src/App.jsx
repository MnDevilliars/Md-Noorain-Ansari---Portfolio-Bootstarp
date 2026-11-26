import { MotionConfig } from 'framer-motion';
import ThreeBackground from './components/ThreeBackground';
import BootSequence from './components/BootSequence';
import ScrollProgressHUD from './components/ScrollProgressHUD';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import GanitKakshaShowcase from './components/GanitKakshaShowcase';
import Experience from './components/Experience';
import GitHubProjects from './components/GitHubProjects';
import Projects from './components/Projects';
import Skills from './components/Skills';
import EducationAndAchievements from './components/EducationAndAchievements';
import Contact from './components/Contact';
import { PROFILE } from './data/portfolioData';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-transparent text-[#E9EDF0]">
        <BootSequence />
        <ThreeBackground />
        <ScrollProgressHUD />
        <Navbar />
        <main>
          <Hero />
          <TechMarquee />
          <GanitKakshaShowcase />
          <Experience />
          <GitHubProjects />
          <Projects />
          <Skills />
          <EducationAndAchievements />
          <Contact />
        </main>
        <footer className="border-t border-white/[0.08] bg-[#090B0D]/80 py-8 px-4 text-center text-xs font-mono text-[#77828C]">
          <p>
            <span className="text-[#C6FF5E]">&lt;/&gt;</span> &copy; {new Date().getFullYear()} {PROFILE.name} — React 18 • Three.js • Framer Motion
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
