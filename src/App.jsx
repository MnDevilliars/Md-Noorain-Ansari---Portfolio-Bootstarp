import { MotionConfig } from 'framer-motion';
import ThreeBackground from './components/ThreeBackground';
import BootSequence from './components/BootSequence';
import ScrollProgressHUD from './components/ScrollProgressHUD';
import GuideCharacter from './components/GuideCharacter';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import GanitKakshaShowcase from './components/GanitKakshaShowcase';
import Experience from './components/Experience';
import GitHubProjects from './components/GitHubProjects';
import Skills from './components/Skills';
import EducationAndAchievements from './components/EducationAndAchievements';
import Contact from './components/Contact';
import { PROFILE } from './data/portfolioData';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-transparent text-[#E9EDF0]">
        <BootSequence />
        <ThreeBackground />
        <ScrollProgressHUD />
        <GuideCharacter />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <TechMarquee />
          <GanitKakshaShowcase />
          <Experience />
          <GitHubProjects />
          <Skills />
          <EducationAndAchievements />
          <Contact />
        </main>
        <footer className="relative z-10 border-t border-white/[0.08] bg-[#090B0D]/80 py-8 px-4 text-center text-xs font-mono text-[#77828C]">
          <p className="text-sm text-white/40">
            <span className="text-[#C6FF5E]">©</span> {new Date().getFullYear()} <span className="text-[#C6FF5E]">{PROFILE.name}. </span>
            Crafted with curiosity & code.
          </p>
        </footer>
      </div>
    </MotionConfig>
  );
}
