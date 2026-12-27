import AboutSection from "@/components/AboutSection";
import AnimatedSection from "@/components/AnimatedSection";
import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import FreelanceSection from "@/components/FreelanceSection";
import GlobalEffects from "@/components/GlobalEffects";
import HeroSection from "@/components/HeroSection";
import InterestsSection from "@/components/InterestsSection";
import Navbar from "@/components/Navbar";
import PublicationsSection from "@/components/PublicationsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ResearchWorkSection from "@/components/ResearchWorkSection";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050816] text-white">
      <GlobalEffects />

      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <AnimatedSection>
            <AboutSection />
          </AnimatedSection>
          <AnimatedSection>
            <InterestsSection />
          </AnimatedSection>
          <AnimatedSection>
            <EducationSection />
          </AnimatedSection>
          <AnimatedSection>
            <ExperienceSection />
          </AnimatedSection>
          <AnimatedSection>
            <SkillsSection />
          </AnimatedSection>
          <AnimatedSection>
            <ProjectsSection />
          </AnimatedSection>
          <AnimatedSection>
            <PublicationsSection />
          </AnimatedSection>
          <AnimatedSection>
            <ResearchWorkSection />
          </AnimatedSection>
          <AnimatedSection>
            <CertificationsSection />
          </AnimatedSection>
          <AnimatedSection>
            <FreelanceSection />
          </AnimatedSection>
          <AnimatedSection>
            <ContactSection />
          </AnimatedSection>
        </main>
      </div>
    </div>
  );
}
