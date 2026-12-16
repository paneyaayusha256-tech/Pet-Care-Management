import { useState } from 'react';
import Layout from '../components/layout/Layout.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';
import Input from '../components/ui/Input.jsx';

const GUIDES = [
  {
    id: 1,
    category: 'Nutrition',
    title: 'Understanding Dog Food Labels',
    summary:
      'Learn how to read ingredient lists, protein percentages, and avoid misleading fillers in pet food.',
    readTime: '5 min read',
  },
  {
    id: 2,
    category: 'Grooming',
    title: 'Basic Dog Grooming at Home',
    summary:
      'Simple grooming practices for maintaining coat cleanliness, ear hygiene, and safe nail trimming.',
    readTime: '4 min read',
  },
  {
    id: 3,
    category: 'Vaccination',
    title: 'Core Vaccines Explained',
    summary:
      'Why core vaccinations are essential, immunization timelines for puppies, and booster standards.',
    readTime: '6 min read',
  },
  {
    id: 4,
    category: 'General Care',
    title: 'Toxic Foods Checklist',
    summary:
      'A practical household list of foods to strictly keep away from dogs and cats, including grapes and xylitol.',
    readTime: '3 min read',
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
      <Container className="py-10 sm:py-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0e5a49]">
            Clinical Knowledge Base
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Pet Care Guides
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Practical, evidence-based care advice, grooming techniques, and nutrition guides.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#0e5a49] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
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

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {filtered.map((guide) => (
            <Card key={guide.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#e6f3ef] px-2.5 py-0.5 text-xs font-semibold text-[#0e5a49]">
                    {guide.category}
                  </span>
                  <span className="text-xs text-slate-400">{guide.readTime}</span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-slate-900">
                  {guide.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {guide.summary}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Layout>
  );
}
