'use client';
import React from 'react';
import { CreditCard, Building2, Download, Clock } from 'lucide-react';

const stats = [
  { icon: CreditCard, value: '2.4M+', label: 'ID Cards Created', color: 'text-primary' },
  { icon: Building2, value: '12,000+', label: 'Organizations', color: 'text-blue-500' },
  { icon: Download, value: '50+', label: 'Premium Templates', color: 'text-emerald-500' },
  { icon: Clock, value: '< 3 min', label: 'Avg. Creation Time', color: 'text-accent' },
];

export default function StatsBar() {
  return (
    <section className="py-12 bg-background">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        <div className="card-base p-2 rounded-2xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
            {stats?.map((stat, i) => (
              <div
                key={`stat-${stat?.label}`}
                className={`flex flex-col sm:flex-row items-center gap-4 px-8 py-6 ${
                  i === 0 ? '' : ''
                }`}
              >
                <div className={`w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0`}>
                  <stat.icon size={22} className={stat?.color} />
                </div>
                <div className="text-center sm:text-left">
                  <div className={`text-2xl font-extrabold font-tabular ${stat?.color}`}>{stat?.value}</div>
                  <div className="text-sm text-muted-foreground font-medium">{stat?.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}