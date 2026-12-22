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
  createSchedule,
  deleteSchedule,
  getSchedules,
  updateSchedule,
} from '../api/schedules.js';

const EMPTY_FORM = {
  pet_id: '',
  category: 'Feeding',
  title: '',
  dosage_or_portion: '',
  schedule_time: '',
  frequency: 'Daily',
  notes: '',
};

export default function CareSchedules() {
  const [schedules, setSchedules] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [schRes, petRes] = await Promise.all([getSchedules(), getPets()]);
        setSchedules(schRes.data?.schedules || []);
        setPets(petRes.data?.pets || []);
      } catch (err) {
        setNotice({
          type: 'error',
          text: err.message || 'Failed to load care schedules.',
        });
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const openCreateModal = (defaultCategory = 'Feeding') => {
    setEditingId(null);
    setFormData({
      ...EMPTY_FORM,
      category: defaultCategory,
      pet_id: pets[0]?.id ? String(pets[0].id) : '',
    });
    setFormError('');
    setFormOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setFormData({
      pet_id: String(item.pet_id),
      category: item.category || 'Feeding',
      title: item.title || '',
      dosage_or_portion: item.dosage_or_portion || '',
      schedule_time: item.schedule_time || '',
      frequency: item.frequency || 'Daily',
      notes: item.notes || '',
    });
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
      setFormError('Schedule title is required.');
      return;
    }

    setSaving(true);
    setFormError('');
    try {
      const payload = {
        ...formData,
        pet_id: Number(formData.pet_id),
        title: formData.title.trim(),
      };

      if (editingId) {
        const res = await updateSchedule(editingId, payload);
        setSchedules((prev) =>
          prev.map((s) => (s.id === editingId ? res.data.schedule : s))
        );
        setNotice({ type: 'success', text: 'Care schedule updated.' });
      } else {
        const res = await createSchedule(payload);
        setSchedules((prev) => [res.data.schedule, ...prev]);
        setNotice({ type: 'success', text: 'Care schedule added.' });
      }

      setFormOpen(false);
      setEditingId(null);
    } catch (err) {
      setFormError(err.message || 'Failed to save schedule.');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteSchedule(deleteTarget.id);
      setSchedules((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      setNotice({ type: 'success', text: 'Care schedule removed.' });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({
        type: 'error',
        text: err.message || 'Failed to delete schedule.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const medications = schedules.filter((s) => s.category === 'Medication');
  const feedings = schedules.filter((s) => s.category === 'Feeding');

  const renderSection = (title, items, category) => (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-[#252C29]">{title}</h2>
        {pets.length > 0 && (
          <button
            type="button"
            onClick={() => openCreateModal(category)}
            className="text-xs font-semibold text-[#244D3C] hover:underline cursor-pointer"
          >
            + Add {category}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          title={`No ${category.toLowerCase()} routines yet`}
          description={`Add a ${category.toLowerCase()} schedule to keep daily care consistent.`}
        />
      ) : (
        <div className="divide-y divide-[#E4E4DC] rounded-xl border border-[#E4E4DC] bg-white">
          {items.map((item) => (
            <div key={item.id} className="p-5 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#252C29]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#777F79]">
                    {item.pet_name} &bull; {item.frequency}
                    {item.schedule_time ? ` at ${item.schedule_time}` : ''}
                  </p>
                </div>
                {item.dosage_or_portion && (
                  <span className="shrink-0 rounded-md bg-[#EDE6D9] px-2.5 py-0.5 text-[11px] font-medium text-[#244D3C]">
                    {item.dosage_or_portion}
                  </span>
                )}
              </div>
              {item.notes && (
                <p className="text-xs text-[#777F79]">{item.notes}</p>
              )}
              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openEditModal(item)}
                  className="text-xs font-medium text-[#244D3C] hover:underline cursor-pointer"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="text-xs font-medium text-[#B42318] hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );

  return (
    <Layout>
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4DC] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
              Daily Care Protocol
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
              Medication &amp; Feeding Schedules
            </h1>
            <p className="mt-1 text-xs text-[#777F79]">
              Organize daily meal portions, recurring prescriptions, and caregiver notes.
            </p>
          </div>
          <Button
            onClick={() => openCreateModal('Feeding')}
            disabled={pets.length === 0}
          >
            + Add Schedule
          </Button>
        </div>

        {pets.length === 0 && !loading && (
          <Alert variant="warning">
            You need at least one pet profile before adding care schedules.{' '}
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

        {loading ? (
          <div className="rounded-xl border border-[#E4E4DC] bg-white p-8 text-sm text-[#777F79]">
            Loading care schedules...
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-2">
            {renderSection('Medication & Supplements', medications, 'Medication')}
            {renderSection('Daily Feeding Protocol', feedings, 'Feeding')}
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? 'Edit Care Schedule' : 'Add Care Schedule'}
        subtitle="Set recurring feeding portions or medication reminders."
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="sch-pet"
              className="block text-xs font-medium text-[#252C29]"
            >
              Pet *
            </label>
            <select
              id="sch-pet"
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
              htmlFor="sch-cat"
              className="block text-xs font-medium text-[#252C29]"
            >
              Category
            </label>
            <select
              id="sch-cat"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-2 text-sm text-[#252C29] focus:border-[#244D3C] focus:outline-none"
            >
              <option value="Feeding">Feeding</option>
              <option value="Medication">Medication</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <Input
              id="sch-title"
              name="title"
              label="Routine / Medication Name *"
              placeholder="e.g., Morning Meal or Omega-3 Supplement"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <Input
            id="sch-dosage"
            name="dosage_or_portion"
            label="Dosage / Portion"
            placeholder="e.g., 1.5 cups or 1 tablet"
            value={formData.dosage_or_portion}
            onChange={handleChange}
          />
          <Input
            id="sch-time"
            name="schedule_time"
            label="Time"
            placeholder="e.g., 08:00 AM"
            value={formData.schedule_time}
            onChange={handleChange}
          />
          <Input
            id="sch-freq"
            name="frequency"
            label="Frequency"
            placeholder="e.g., Daily, Weekly"
            value={formData.frequency}
            onChange={handleChange}
          />
          <Input
            id="sch-notes"
            name="notes"
            label="Notes"
            placeholder="Give with food, etc."
            value={formData.notes}
            onChange={handleChange}
          />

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
              {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Schedule'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Care Schedule"
        maxWidth="max-w-md"
      >
        <p className="text-sm text-[#252C29]">
          Remove <span className="font-semibold">{deleteTarget?.title}</span>{' '}
          from your schedules?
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
