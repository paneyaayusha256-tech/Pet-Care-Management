import { useState } from 'react';
import Layout from '../components/layout/Layout.jsx';
import Input from '../components/ui/Input.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

const GUIDES = [
  {
    id: 1,
    category: 'Nutrition',
    title: 'Understanding Dog Food Labels',
    summary:
      'Learn how to read ingredient lists, crude protein percentages, and avoid misleading fillers in commercial pet kibble.',
    readTime: '5 min read',
    image:
      'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 2,
    category: 'Grooming',
    title: 'Basic Dog Grooming at Home',
    summary:
      'Simple grooming practices for maintaining coat cleanliness, ear hygiene, and safe nail trimming between clinic visits.',
    readTime: '4 min read',
    image:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 3,
    category: 'Vaccination',
    title: 'Core Vaccines Explained',
    summary:
      'Why core vaccinations are essential, immunization timelines for puppies and kittens, and annual booster standards.',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 4,
    category: 'General Care',
    title: 'Toxic Foods Checklist',
    summary:
      'A practical household reference of foods to keep away from dogs and cats, including grapes, onions, chocolate, and xylitol.',
    readTime: '3 min read',
    image:
      'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=700&q=80',
  },
];

const CATEGORIES = ['All', 'Nutrition', 'Grooming', 'Vaccination', 'General Care'];

export default function CareGuides() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = GUIDES.filter((g) => {
    const matchesCat = category === 'All' || g.category === category;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <Layout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-[#E4E4DC] pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
            Clinical Knowledge Base
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
            Pet Care Guides
          </h1>
          <p className="mt-1 text-xs text-[#777F79]">
            Evidence-based care articles on nutrition, preventive vaccines, and daily routines.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#244D3C] text-white'
                    : 'border border-[#E4E4DC] bg-white text-[#777F79] hover:text-[#252C29]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-64">
            <Input
              id="guide-search"
              placeholder="Search guides..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No care guides match your search"
            description="Try selecting a different category or clearing your search term."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2">
            {filtered.map((guide) => (
              <article
                key={guide.id}
                className="overflow-hidden rounded-xl border border-[#E4E4DC] bg-white flex flex-col"
              >
                <div className="aspect-[16/9] w-full bg-[#EDE6D9]">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-md bg-[#EDE6D9] px-2.5 py-0.5 font-medium text-[#244D3C]">
                        {guide.category}
                      </span>
                      <span className="text-[#777F79]">{guide.readTime}</span>
                    </div>
                    <h2 className="mt-3 text-base font-semibold text-[#252C29]">
                      {guide.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#777F79]">
                      {guide.summary}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
