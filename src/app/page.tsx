"use client";

import { useLocale } from "@/components/LocaleProvider";
import { AboutAndSkills } from "@/components/sections/AboutAndSkills";
import {
  ContactSection,
  SiteFooter,
} from "@/components/sections/ContactAndFooter";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { StatsBar } from "@/components/sections/StatsBar";

export default function HomePage() {
  const { content, locale, toggleLocale } = useLocale();

  return (
    <div className="min-h-dvh overflow-x-clip bg-canvas text-text-primary">
      <Navbar
        locale={locale}
        nav={content.nav}
        onToggleLocale={toggleLocale}
      />

      <main id="main-content">
        <Hero
          locale={locale}
          hero={content.hero}
          stats={content.stats}
          socials={content.contact.socials}
        />

        <StatsBar locale={locale} stats={content.stats} />

        <AboutAndSkills
          locale={locale}
          about={content.about}
          skills={content.skills}
        />

        <FeaturedProjects locale={locale} projects={content.projects} />

        <ResearchSection
          locale={locale}
          research={content.research}
          contactEmail={content.contact.email}
        />

        <ContactSection
          locale={locale}
          contact={content.contact}
          primaryCtaLabel={content.hero.primaryCta.label}
        />
      </main>

      <SiteFooter
        locale={locale}
        footer={content.footer}
        navItems={content.nav.items}
      />
    </div>
  );
}
