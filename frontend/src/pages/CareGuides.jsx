import { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Modal from '../components/ui/Modal.jsx';
import Alert from '../components/ui/Alert.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { resolveAssetUrl } from '../api/client.js';
import {
  createCareGuide,
  deleteCareGuide,
  getCareGuides,
  updateCareGuide,
} from '../api/guides.js';

const CATEGORIES = ['All', 'Nutrition', 'Grooming', 'Vaccination', 'General Care'];

const EMPTY_FORM = {
  title: '',
  category: 'Nutrition',
  read_time: '4 min read',
  summary: '',
  content: '',
};

export default function CareGuides() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [guides, setGuides] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [readingGuide, setReadingGuide] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadGuides = async () => {
      try {
        setLoading(true);
        const res = await getCareGuides();
        setGuides(res.data?.guides || []);
      } catch (err) {
        setNotice({
          type: 'error',
          text: err.message || 'Failed to load care guides.',
        });
      } finally {
        setLoading(false);
      }
    };
    loadGuides();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setImageFile(null);
    setFormError('');
    setFormOpen(true);
  };

  const openEditModal = (guide) => {
    setEditingId(guide.id);
    setFormData({
      title: guide.title || '',
      category: guide.category || 'Nutrition',
      read_time: guide.read_time || '4 min read',
      summary: guide.summary || '',
      content: guide.content || '',
    });
    setImageFile(null);
    setFormError('');
    setFormOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.summary.trim()) {
      setFormError('Title and summary are required.');
      return;
    }

    setSaving(true);
    setFormError('');
    try {
      const payload = new FormData();
      payload.append('title', formData.title.trim());
      payload.append('category', formData.category);
      payload.append('read_time', formData.read_time);
      payload.append('summary', formData.summary.trim());
      payload.append('content', formData.content.trim());
      if (imageFile) {
        payload.append('image', imageFile);
      }

      if (editingId) {
        const res = await updateCareGuide(editingId, payload);
        setGuides((prev) =>
          prev.map((g) => (g.id === editingId ? res.data.guide : g))
        );
        setNotice({ type: 'success', text: 'Care guide updated.' });
      } else {
        const res = await createCareGuide(payload);
        setGuides((prev) => [res.data.guide, ...prev]);
        setNotice({ type: 'success', text: 'Care guide published.' });
      }

      setFormOpen(false);
      setEditingId(null);
    } catch (err) {
      setFormError(err.message || 'Failed to save care guide.');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteCareGuide(deleteTarget.id);
      setGuides((prev) => prev.filter((g) => g.id !== deleteTarget.id));
      setNotice({ type: 'success', text: 'Care guide deleted.' });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({
        type: 'error',
        text: err.message || 'Failed to delete guide.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const filtered = guides.filter((g) => {
    const matchesCat = category === 'All' || g.category === category;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      g.title?.toLowerCase().includes(q) ||
      g.summary?.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <Layout>
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4DC] pb-6 sm:flex-row sm:items-end">
          <div>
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
          {isAdmin && (
            <Button onClick={openCreateModal}>+ Publish Guide</Button>
          )}
        </div>

        {notice && (
          <Alert variant={notice.type}>
            <div className="flex items-center justify-between gap-4">
              <span>{notice.text}</span>
              <button
                type="button"
                onClick={() => setNotice(null)}
                className="underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </Alert>
        )}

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

          <div className="w-full sm:w-72">
            <Input
              id="guide-search"
              placeholder="Search guides..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="rounded-xl border border-[#E4E4DC] bg-white p-8 text-sm text-[#777F79]">
            Loading care guides...
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No care guides match your search"
            description="Try selecting a different category or clearing your search term."
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((guide) => (
              <article
                key={guide.id}
                className="overflow-hidden rounded-xl border border-[#E4E4DC] bg-white flex flex-col"
              >
                <div className="aspect-[16/9] w-full bg-[#EDE6D9]">
                  {guide.image_url ? (
                    <img
                      src={resolveAssetUrl(guide.image_url)}
                      alt={guide.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs font-medium text-[#244D3C]">
                      PawTrack Guide
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="rounded-md bg-[#EDE6D9] px-2.5 py-0.5 font-medium text-[#244D3C]">
                        {guide.category}
                      </span>
                      <span className="text-[#777F79]">{guide.read_time}</span>
                    </div>
                    <h2 className="mt-3 text-base font-semibold text-[#252C29]">
                      {guide.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#777F79]">
                      {guide.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E4E4DC] pt-4">
                    <button
                      type="button"
                      onClick={() => setReadingGuide(guide)}
                      className="text-xs font-semibold text-[#244D3C] hover:underline cursor-pointer"
                    >
                      Read Article &rarr;
                    </button>

                    {isAdmin && (
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => openEditModal(guide)}
                          className="text-xs font-medium text-[#244D3C] hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(guide)}
                          className="text-xs font-medium text-[#B42318] hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Read Article Modal */}
      <Modal
        open={Boolean(readingGuide)}
        onClose={() => setReadingGuide(null)}
        title={readingGuide?.title || ''}
        subtitle={`${readingGuide?.category || ''} • ${readingGuide?.read_time || ''}`}
        maxWidth="max-w-2xl"
      >
        {readingGuide?.image_url && (
          <img
            src={resolveAssetUrl(readingGuide.image_url)}
            alt={readingGuide.title}
            className="mb-5 aspect-[16/9] w-full rounded-lg object-cover border border-[#E4E4DC]"
          />
        )}
        <p className="text-sm font-medium text-[#252C29]">
          {readingGuide?.summary}
        </p>
        {readingGuide?.content && (
          <p className="mt-4 text-sm leading-relaxed text-[#777F79] whitespace-pre-line">
            {readingGuide.content}
          </p>
        )}
      </Modal>

      {/* Admin Create / Edit Guide Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? 'Edit Care Guide' : 'Publish Care Guide'}
        subtitle="Upload an optional cover image and article details."
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="guide-title"
            name="title"
            label="Guide Title *"
            placeholder="e.g., Seasonal Flea & Tick Prevention"
            value={formData.title}
            onChange={handleChange}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="guide-cat"
                className="block text-xs font-medium text-[#252C29]"
              >
                Category
              </label>
              <select
                id="guide-cat"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-2 text-sm text-[#252C29] focus:border-[#244D3C] focus:outline-none"
              >
                <option value="Nutrition">Nutrition</option>
                <option value="Grooming">Grooming</option>
                <option value="Vaccination">Vaccination</option>
                <option value="General Care">General Care</option>
              </select>
            </div>

            <Input
              id="guide-time"
              name="read_time"
              label="Read Time"
              placeholder="e.g., 4 min read"
              value={formData.read_time}
              onChange={handleChange}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="guide-image"
              className="block text-xs font-medium text-[#252C29]"
            >
              Cover Image (Optional)
            </label>
            <input
              id="guide-image"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-[#777F79] file:mr-3 file:rounded-md file:border file:border-[#E4E4DC] file:bg-[#F8F8F4] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[#252C29] cursor-pointer"
            />
          </div>

          <Input
            id="guide-summary"
            name="summary"
            label="Summary *"
            placeholder="Brief 1-2 sentence overview"
            value={formData.summary}
            onChange={handleChange}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="guide-content"
              className="block text-xs font-medium text-[#252C29]"
            >
              Full Article Content
            </label>
            <textarea
              id="guide-content"
              name="content"
              rows={4}
              value={formData.content}
              onChange={handleChange}
              placeholder="Detailed care guidance for pet owners..."
              className="w-full rounded-lg border border-[#E4E4DC] bg-white p-3 text-sm text-[#252C29] focus:border-[#244D3C] focus:outline-none focus:ring-2 focus:ring-[#244D3C]/15"
            />
          </div>

          {formError && <Alert variant="error">{formError}</Alert>}

          <div className="flex justify-end gap-2.5 border-t border-[#E4E4DC] pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : editingId ? 'Save Guide' : 'Publish'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Guide Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Care Guide"
        maxWidth="max-w-md"
      >
        <p className="text-sm text-[#252C29]">
          Delete <span className="font-semibold">{deleteTarget?.title}</span>?
        </p>
        <div className="mt-6 flex justify-end gap-2.5">
          <Button
            variant="outline"
            onClick={() => setDeleteTarget(null)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
