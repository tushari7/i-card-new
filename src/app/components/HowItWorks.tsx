'use client';
import React from 'react';
import Link from 'next/link';
import { LayoutTemplate, UserCheck, Download, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: LayoutTemplate,
    title: 'Choose a Template',
    description: 'Browse 50+ professionally designed templates. Filter by category — Corporate, School, Hospital, Event, and more.',
    color: 'text-violet-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
  {
    step: '02',
    icon: UserCheck,
    title: 'Fill in Your Details',
    description: 'Enter employee or student information, upload a photo and logo. Add multiple users for batch generation.',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    step: '03',
    icon: Download,
    title: 'Export & Print',
    description: 'Preview both sides of your card, then download as high-resolution PNG or PDF. Print-ready in seconds.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            Simple 3-step process
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            From blank to
            <span className="text-gradient"> printed</span>
            <br />
            in under 3 minutes
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-violet-500/20 via-blue-500/20 to-emerald-500/20" />

          {steps?.map((step, i) => (
            <div key={`step-${step?.step}`} className="relative">
              <div className={`card-base p-8 border-2 ${step?.border} hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300`}>
                {/* Step number */}
                <div className="text-6xl font-black text-primary/10 absolute top-4 right-4 leading-none">
                  {step?.step}
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${step?.bg} flex items-center justify-center mb-6`}>
                  <step.icon size={26} className={step?.color} />
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">{step?.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{step?.description}</p>

                {i < steps?.length - 1 && (
                  <div className="md:hidden flex justify-center mt-6">
                    <ArrowRight size={20} className="text-muted-foreground rotate-90" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/id-card-creator" className="btn-primary text-base px-8 py-4">
            <ArrowRight size={18} />
            Start Creating Now — It&apos;s Free
          </Link>
        </div>
      </div>
    </section>
  );
}