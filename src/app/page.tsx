import React from 'react';
import LandingNav from './components/LandingNav';
import HeroSection from './components/HeroSection';
import StatsBar from './components/StatsBar';
import FeaturesGrid from './components/FeaturesGrid';
import TemplateShowcase from './components/TemplateShowcase';
import HowItWorks from './components/HowItWorks';
import CtaBanner from './components/CtaBanner';
import LandingFooter from './components/LandingFooter';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <LandingNav />
      <HeroSection />
      <StatsBar />
      <FeaturesGrid />
      <TemplateShowcase />
      <HowItWorks />
      <CtaBanner />
      <LandingFooter />
    </main>
  );
}