/**
 * Home page — portfolio sections are added here one by one.
 *
 * Import and render each remaining section component as it's built:
 *
 * import { ExperienceSection }   from '@/components/experience';
 */

import { Navbar } from '@/components/layout';
import { HeroSection } from '@/components/hero';
import { AboutSection } from '@/components/about';
import { ProjectsSection } from '@/components/projects';
import { SkillsSection } from '@/components/skills';
import { CertificationsSection } from '@/components/certificates';
import { EngineeringSection } from '@/components/engineering';
import { ClosingCTA, ContactSection } from '@/components/contact';
import { Footer } from '@/components/footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative min-h-screen bg-background">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificationsSection />
        <EngineeringSection />
        {/* Remaining sections are rendered here */}
        <ClosingCTA />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
