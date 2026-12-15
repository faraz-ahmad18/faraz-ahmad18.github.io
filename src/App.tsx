import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/sections/hero";
import { About } from "@/sections/about";
import { Experience } from "@/sections/experience";
import { Skills } from "@/sections/skills";
import { Projects } from "@/sections/projects";
import { Achievements } from "@/sections/achievements";
import { Education } from "@/sections/education";
import { Contact } from "@/sections/contact";
import { MotionConfig } from "motion/react";

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <TooltipProvider delayDuration={150}>
          <a
            href="#about"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-md focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
          >
            Skip to content
          </a>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Achievements />
            <Education />
          </main>
          <Contact />
        </TooltipProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
