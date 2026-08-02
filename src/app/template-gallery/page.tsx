import React from 'react';
import TemplateGalleryClient from './components/TemplateGalleryClient';
import LandingNav from '../components/LandingNav';
import LandingFooter from '../components/LandingFooter';

export default function TemplateGalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />
      <div className="pt-16">
        <TemplateGalleryClient />
      </div>
      <LandingFooter />
    </div>
  );
}