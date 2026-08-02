'use client';
import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Star, X, ChevronLeft, ChevronRight } from 'lucide-react';

import { TEMPLATES, TemplateCategory, CATEGORIES } from '@/data/templates';
import TemplatePreviewModal from './TemplatePreviewModal';
import TemplateCard from './TemplateCard';
import type { Template } from '@/data/templates';

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest First' },
  { value: 'name', label: 'Name A–Z' },
];

export default function TemplateGalleryClient() {
  const [activeCategory, setActiveCategory] = useState<TemplateCategory | 'All'>('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('popular');
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 12;

  const filtered = useMemo(() => {
    let list = [...TEMPLATES];
    if (activeCategory !== 'All') {
      list = list.filter((t) => t.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((t) => t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    if (sort === 'popular') list.sort((a, b) => b.uses - a.uses);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sort === 'newest') list.sort((a, b) => b.id.localeCompare(a.id));
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCategory, search, sort]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleCategoryChange = (cat: TemplateCategory | 'All') => {
    setActiveCategory(cat);
    setPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-secondary/50 to-background py-16 border-b border-border">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            <Star size={14} className="fill-primary" />
            {TEMPLATES.length}+ Premium Templates
          </div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
            Choose Your
            <span className="text-gradient"> Perfect Template</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professionally designed ID card templates for every industry. 
            Fully customizable — change colors, fonts, and layout to match your brand.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 lg:px-8 py-10">
        {/* Filters Row */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search templates..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="input-field pl-10 pr-10"
            />
            {search && (
              <button
                onClick={() => handleSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin pb-1 flex-1">
            {(['All', ...CATEGORIES] as (TemplateCategory | 'All')[]).map((cat) => (
              <button
                key={`cat-tab-${cat}`}
                onClick={() => handleCategoryChange(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <SlidersHorizontal size={16} className="text-muted-foreground" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="input-field w-auto pr-8 cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={`sort-${opt.value}`} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> templates
            {activeCategory !== 'All' && (
              <span> in <span className="font-semibold text-primary">{activeCategory}</span></span>
            )}
            {search && (
              <span> for <span className="font-semibold text-primary">&quot;{search}&quot;</span></span>
            )}
          </p>
          {(activeCategory !== 'All' || search) && (
            <button
              onClick={() => { handleCategoryChange('All'); handleSearchChange(''); }}
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              <X size={12} /> Clear filters
            </button>
          )}
        </div>

        {/* Template Grid */}
        {paginated.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">No templates found</h3>
            <p className="text-muted-foreground mb-6">
              No templates match your search. Try a different keyword or category.
            </p>
            <button
              onClick={() => { handleCategoryChange('All'); handleSearchChange(''); }}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {paginated.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onPreview={() => setPreviewTemplate(template)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={`page-${i + 1}`}
                onClick={() => setPage(i + 1)}
                className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all ${
                  page === i + 1
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border text-muted-foreground hover:text-foreground hover:border-primary'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewTemplate && (
        <TemplatePreviewModal
          template={previewTemplate}
          onClose={() => setPreviewTemplate(null)}
        />
      )}
    </div>
  );
}