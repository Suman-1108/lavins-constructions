import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { PromiseMetricsSection } from '@/components/PromiseMetricsSection';
import { DragBuildSection } from '@/components/DragBuildSection';
import { ServicesAccordionSection } from '@/components/ServicesAccordionSection';
import { PortfolioShowcaseSection } from '@/components/PortfolioShowcaseSection';
import { FounderPromiseQuoteSection } from '@/components/FounderPromiseQuoteSection';
import { ExploreSolutionsSection } from '@/components/ExploreSolutionsSection';
import { LandWalkSection } from '@/components/LandWalkSection';
import { ServiceLocationsSection } from '@/components/ServiceLocationsSection';
import { getProjectsSafe, getServicesSafe, getSettingsSafe } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [settings, services, projects] = await Promise.all([
    getSettingsSafe(),
    getServicesSafe(),
    getProjectsSafe(),
  ]);

  return (
    <>
      {/* 1. Rounded Architectural Hero Card + Floating Bottom Service Pill + Scrubbed lanvins-frames */}
      <HeroSection />

      {/* 2. About Us + 4 Metrics (11+, 102, 10, 07) + 4-Card Rounded Architectural Gallery Strip */}
      <PromiseMetricsSection stats={settings.stats} />

      {/* 3. Interactive "Drag Through Your Build." Timeline */}
      <DragBuildSection />

      {/* 4. Services Accordion ("Eight Disciplines. One Roof.") */}
      <ServicesAccordionSection services={services} />

      {/* 5. Asymmetric Editorial Portfolio Showcase */}
      <PortfolioShowcaseSection projects={projects} />

      {/* 6. Regional Coverage Map (Tirunelveli, Thoothukudi, Nagercoil) */}
      <ServiceLocationsSection projects={projects} services={services} />

      {/* 7. Oversized Editorial Engineering Statement */}
      <FounderPromiseQuoteSection />

      {/* 8. Explore Regions & Custom Build Solutions */}
      <ExploreSolutionsSection />

      {/* 9. "Let's Walk Your Land." Consultation Form */}
      <LandWalkSection />
    </>
  );
}
