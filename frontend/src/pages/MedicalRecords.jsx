import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Modal from '../components/ui/Modal.jsx';
import Alert from '../components/ui/Alert.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { getPets } from '../api/pets.js';
import {
  createMedicalRecord,
  deleteMedicalRecord,
  getMedicalRecords,
  updateMedicalRecord,
} from '../api/medical.js';
import { resolveAssetUrl } from '../api/client.js';

const RECORD_TYPES = ['All', 'Vaccination', 'Deworming', 'Checkup', 'Lab Report'];

const EMPTY_FORM = {
  pet_id: '',
  record_type: 'Vaccination',
  title: '',
  date_given: '',
  next_due_date: '',
  status: 'Up to Date',
  notes: '',
};

export default function MedicalRecords() {
  const [records, setRecords] = useState([]);
  const [pets, setPets] = useState([]);
  const [typeFilter, setTypeFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [docFile, setDocFile] = useState(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [recRes, petRes] = await Promise.all([
          getMedicalRecords(),
          getPets(),
        ]);
        setRecords(recRes.data?.records || []);
        setPets(petRes.data?.pets || []);
      } catch (err) {
        setNotice({
          type: 'error',
          text: err.message || 'Failed to load medical records.',
        });
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setFormData({
      ...EMPTY_FORM,
      pet_id: pets[0]?.id ? String(pets[0].id) : '',
    });
    setDocFile(null);
    setFormError('');
    setFormOpen(true);
  };

  const openEditModal = (rec) => {
    setEditingId(rec.id);
    setFormData({
      pet_id: String(rec.pet_id),
      record_type: rec.record_type || 'Vaccination',
      title: rec.title || '',
      date_given: rec.date_given || '',
      next_due_date: rec.next_due_date || '',
      status: rec.status || 'Up to Date',
      notes: rec.notes || '',
    });
    setDocFile(null);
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
    if (!formData.pet_id) {
      setFormError('Please select a pet.');
      return;
    }
    if (!formData.title.trim()) {
      setFormError('Record title is required.');
      return;
    }

    setSaving(true);
    setFormError('');
    try {
      const payload = new FormData();
      payload.append('pet_id', formData.pet_id);
      payload.append('record_type', formData.record_type);
      payload.append('title', formData.title.trim());
      payload.append('date_given', formData.date_given);
      payload.append('next_due_date', formData.next_due_date);
      payload.append('status', formData.status);
      payload.append('notes', formData.notes);
      if (docFile) {
        payload.append('document', docFile);
      }

      if (editingId) {
        const res = await updateMedicalRecord(editingId, payload);
        const updated = res.data.record;
        setRecords((prev) =>
          prev.map((r) => (r.id === editingId ? updated : r))
        );
        setNotice({ type: 'success', text: 'Medical record updated.' });
      } else {
        const res = await createMedicalRecord(payload);
        setRecords((prev) => [res.data.record, ...prev]);
        setNotice({ type: 'success', text: 'Medical record added.' });
      }

      setFormOpen(false);
      setEditingId(null);
    } catch (err) {
      setFormError(err.message || 'Failed to save medical record.');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteMedicalRecord(deleteTarget.id);
      setRecords((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      setNotice({ type: 'success', text: 'Medical record deleted.' });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({
        type: 'error',
        text: err.message || 'Failed to delete record.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const filtered = records.filter((rec) => {
    const matchesType =
      typeFilter === 'All' || rec.record_type === typeFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      rec.title?.toLowerCase().includes(q) ||
      rec.pet_name?.toLowerCase().includes(q) ||
      rec.notes?.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  return (
    <Layout>
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4DC] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
              Clinical Records
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
              Vaccination &amp; Medical Records
            </h1>
            <p className="mt-1 text-xs text-[#777F79]">
              Track immunizations, deworming treatments, and upload veterinary PDF or image reports.
            </p>
          </div>
          <Button onClick={openCreateModal} disabled={pets.length === 0}>
            + Add Medical Record
          </Button>
        </div>

        {pets.length === 0 && !loading && (
          <Alert variant="warning">
            You need at least one pet profile before adding medical records.{' '}
            <Link to="/pets" className="font-semibold underline">
              Register a pet first
            </Link>
            .
          </Alert>
        )}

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
            {RECORD_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTypeFilter(type)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  typeFilter === type
                    ? 'bg-[#244D3C] text-white'
                    : 'border border-[#E4E4DC] bg-white text-[#777F79] hover:text-[#252C29]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-72">
            <Input
              id="medical-search"
              placeholder="Search title, pet, or notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="rounded-xl border border-[#E4E4DC] bg-white p-8 text-sm text-[#777F79]">
            Loading medical records...
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No medical records found"
            description="Add vaccination, deworming, or veterinary checkup records with optional PDF/image reports."
            action={
              pets.length > 0 && (
                <Button size="sm" onClick={openCreateModal}>
                  + Add Medical Record
                </Button>
              )
            }
          />
        ) : (
          <div className="overflow-hidden rounded-xl border border-[#E4E4DC] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E4E4DC] bg-[#F8F8F4] text-xs font-medium text-[#777F79]">
                  <tr>
                    <th className="px-5 py-3">Pet &amp; Type</th>
                    <th className="px-5 py-3">Title &amp; Notes</th>
                    <th className="px-5 py-3">Dates</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Report</th>
                    <th className="px-5 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4DC]">
                  {filtered.map((rec) => (
                    <tr key={rec.id} className="hover:bg-[#F8F8F4]/70">
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-[#252C29]">
                          {rec.pet_name}
                        </p>
                        <p className="text-xs text-[#777F79]">
                          {rec.record_type}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-[#252C29]">
                          {rec.title}
                        </p>
                        {rec.notes && (
                          <p className="mt-0.5 text-xs text-[#777F79]">
                            {rec.notes}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#777F79]">
                        <p>Given: {rec.date_given || '—'}</p>
                        <p>Due: {rec.next_due_date || '—'}</p>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-medium ${
                            rec.status === 'Due Soon'
                              ? 'bg-[#FFFBEB] text-[#92400E]'
                              : 'bg-[#EDE6D9] text-[#244D3C]'
                          }`}
                        >
                          {rec.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs">
                        {rec.document_url ? (
                          <a
                            href={resolveAssetUrl(rec.document_url)}
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-[#244D3C] hover:underline"
                          >
                            View File
                          </a>
                        ) : (
                          <span className="text-[#777F79]">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditModal(rec)}
                          className="mr-3 text-xs font-medium text-[#244D3C] hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(rec)}
                          className="text-xs font-medium text-[#B42318] hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? 'Edit Medical Record' : 'Add Medical Record'}
        subtitle="Attach vaccination dates or veterinary PDF/image reports."
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="med-pet"
              className="block text-xs font-medium text-[#252C29]"
            >
              Pet *
            </label>
            <select
              id="med-pet"
              name="pet_id"
              value={formData.pet_id}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-2 text-sm text-[#252C29] focus:border-[#244D3C] focus:outline-none"
            >
              {pets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.species})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="med-type"
              className="block text-xs font-medium text-[#252C29]"
            >
              Record Type
            </label>
            <select
              id="med-type"
              name="record_type"
              value={formData.record_type}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-2 text-sm text-[#252C29] focus:border-[#244D3C] focus:outline-none"
            >
              <option value="Vaccination">Vaccination</option>
              <option value="Deworming">Deworming</option>
              <option value="Checkup">Checkup</option>
              <option value="Lab Report">Lab Report</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <Input
              id="med-title"
              name="title"
              label="Treatment / Vaccine Title *"
              placeholder="e.g., Rabies 3-Year Booster"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <Input
            id="med-given"
            name="date_given"
            type="date"
            label="Date Given"
            value={formData.date_given}
            onChange={handleChange}
          />
          <Input
            id="med-due"
            name="next_due_date"
            type="date"
            label="Next Due Date"
            value={formData.next_due_date}
            onChange={handleChange}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="med-status"
              className="block text-xs font-medium text-[#252C29]"
            >
              Status
            </label>
            <select
              id="med-status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-2 text-sm text-[#252C29] focus:border-[#244D3C] focus:outline-none"
            >
              <option value="Up to Date">Up to Date</option>
              <option value="Due Soon">Due Soon</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="med-doc"
              className="block text-xs font-medium text-[#252C29]"
            >
              Medical Report (PDF / Image)
            </label>
            <input
              id="med-doc"
              type="file"
              accept=".pdf,image/png,image/jpeg,image/webp"
              onChange={(e) => setDocFile(e.target.files?.[0] || null)}
              className="block w-full text-xs text-[#777F79] file:mr-3 file:rounded-md file:border file:border-[#E4E4DC] file:bg-[#F8F8F4] file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[#252C29] cursor-pointer"
            />
          </div>

          <div className="sm:col-span-2">
            <Input
              id="med-notes"
              name="notes"
              label="Clinical Notes"
              placeholder="Veterinary clinic, dosage, or observations"
              value={formData.notes}
              onChange={handleChange}
            />
          </div>

          {formError && (
            <div className="sm:col-span-2">
              <Alert variant="error">{formError}</Alert>
            </div>
          )}

          <div className="sm:col-span-2 flex justify-end gap-2.5 border-t border-[#E4E4DC] pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setFormOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Record'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Medical Record"
        maxWidth="max-w-md"
      >
        <p className="text-sm text-[#252C29]">
          Are you sure you want to delete{' '}
          <span className="font-semibold">{deleteTarget?.title}</span>?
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
            {deleting ? 'Deleting...' : 'Delete Record'}
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
