/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BotanicalDivider } from './components/BotanicalDivider';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar, type SectionId } from './components/Navbar';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const sectionIds: SectionId[] = ['home', 'about', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          setActiveSection(id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (section: SectionId) => {
    setActiveSection(section);
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJoinClick = () => {
    scrollToSection('contact');
    window.setTimeout(() => {
      emailInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen flex flex-col bg-mocha-cream text-warm-grey">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection onJoinClick={handleJoinClick} />
        <BotanicalDivider />
        <AboutSection />
        <ContactSection inputRef={emailInputRef} />
      </main>

      <Footer />
    </div>
  );
}
