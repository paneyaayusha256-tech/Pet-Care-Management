import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Modal from '../components/ui/Modal.jsx';
import Alert from '../components/ui/Alert.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { createPet, deletePet, getPets, updatePet } from '../api/pets.js';
import { resolveAssetUrl } from '../api/client.js';
import { useAuth } from '../hooks/useAuth.js';

const EMPTY_FORM = {
  name: '',
  species: 'Dog',
  breed: '',
  age: '',
  gender: 'Male',
  weight: '',
  status: 'Healthy',
  notes: '',
};

const SPECIES_FILTERS = ['All', 'Dog', 'Cat', 'Other'];

export default function Pets() {
  const { user } = useAuth();
  const [pets, setPets] = useState([]);
  const [search, setSearch] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [selectedPet, setSelectedPet] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadPets = async () => {
    try {
      setLoading(true);
      const res = await getPets();
      const loaded = res.data?.pets || [];
      setPets(loaded);
      if (loaded.length > 0) {
        setSelectedPet((prev) =>
          prev ? loaded.find((p) => p.id === prev.id) || loaded[0] : loaded[0]
        );
      } else {
        setSelectedPet(null);
      }
    } catch (err) {
      setNotice({ type: 'error', text: err.message || 'Failed to load pets.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPets();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setPhotoFile(null);
    setPhotoPreview('');
    setFormError('');
    setFormOpen(true);
  };

  const openEditModal = (pet) => {
    setEditingId(pet.id);
    setFormData({
      name: pet.name || '',
      species: pet.species || 'Dog',
      breed: pet.breed || '',
      age: pet.age || '',
      gender: pet.gender || 'Unknown',
      weight: pet.weight ?? '',
      status: pet.status || 'Healthy',
      notes: pet.notes || '',
    });
    setPhotoFile(null);
    setPhotoPreview(pet.photo_url ? resolveAssetUrl(pet.photo_url) : '');
    setFormError('');
    setFormOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormError('');
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setFormError('Pet name is required.');
      return;
    }

    setSaving(true);
    setFormError('');
    try {
      const payload = new FormData();
      payload.append('name', formData.name.trim());
      payload.append('species', formData.species);
      payload.append('breed', formData.breed);
      payload.append('age', formData.age);
      payload.append('gender', formData.gender);
      payload.append('weight', formData.weight === '' ? '' : String(formData.weight));
      payload.append('status', formData.status);
      payload.append('notes', formData.notes);
      if (photoFile) {
        payload.append('photo', photoFile);
      }

      if (editingId) {
        const res = await updatePet(editingId, payload);
        const updated = res.data.pet;
        setPets((prev) =>
          prev.map((p) => (p.id === editingId ? { ...p, ...updated } : p))
        );
        setSelectedPet((prev) =>
          prev?.id === editingId ? { ...prev, ...updated } : prev
        );
        setNotice({
          type: 'success',
          text: `${updated.name}'s health profile was updated.`,
        });
      } else {
        const res = await createPet(payload);
        const created = res.data.pet;
        setPets((prev) => [created, ...prev]);
        setSelectedPet(created);
        setNotice({
          type: 'success',
          text: `${created.name} was added to your pet profiles.`,
        });
      }

      setFormOpen(false);
      setEditingId(null);
      setFormData(EMPTY_FORM);
      setPhotoFile(null);
      setPhotoPreview('');
    } catch (err) {
      setFormError(err.message || 'Failed to save pet profile.');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deletePet(deleteTarget.id);
      const remaining = pets.filter((p) => p.id !== deleteTarget.id);
      setPets(remaining);
      if (selectedPet?.id === deleteTarget.id) {
        setSelectedPet(remaining[0] || null);
      }
      setNotice({
        type: 'success',
        text: `${deleteTarget.name}'s profile was removed.`,
      });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({
        type: 'error',
        text: err.message || 'Failed to delete pet.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const filteredPets = pets.filter((pet) => {
    const sp = (pet.species || '').toLowerCase();
    const matchesSpecies =
      speciesFilter === 'All' ||
      (speciesFilter === 'Other'
        ? sp !== 'dog' && sp !== 'cat'
        : sp === speciesFilter.toLowerCase());

    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      pet.name?.toLowerCase().includes(q) ||
      pet.species?.toLowerCase().includes(q) ||
      pet.breed?.toLowerCase().includes(q) ||
      pet.status?.toLowerCase().includes(q);

    return matchesSpecies && matchesSearch;
  });

  return (
    <Layout>
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4DC] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
              Digital Health Records
            </p>
            <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
              Pet Profiles
            </h1>
            <p className="mt-1 text-xs text-[#777F79]">
              {user?.role === 'admin'
                ? 'Viewing all registered pet profiles across PawTrack.'
                : 'Manage companion profiles, photos, weight baselines, and health status.'}
            </p>
          </div>
          <Button onClick={openCreateModal}>+ Add Pet Profile</Button>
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

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {SPECIES_FILTERS.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpeciesFilter(sp)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  speciesFilter === sp
                    ? 'bg-[#244D3C] text-white'
                    : 'border border-[#E4E4DC] bg-white text-[#777F79] hover:text-[#252C29]'
                }`}
              >
                {sp}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-72">
            <Input
              id="pet-search"
              placeholder="Search name, breed, or status..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="rounded-xl border border-[#E4E4DC] bg-white p-8 text-sm text-[#777F79]">
            Loading pet profiles...
          </div>
        ) : filteredPets.length === 0 ? (
          <EmptyState
            title="No matching pet profiles"
            description={
              pets.length === 0
                ? 'Add your first pet to start maintaining digital health records.'
                : 'Try clearing your search or species filter.'
            }
            action={
              pets.length === 0 && (
                <Button size="sm" onClick={openCreateModal}>
                  + Add Pet Profile
                </Button>
              )
            }
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Pets Table */}
            <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#E4E4DC] bg-white self-start">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E4E4DC] bg-[#F8F8F4] text-xs font-medium text-[#777F79]">
                    <tr>
                      <th className="px-4 py-3">Pet</th>
                      <th className="px-4 py-3">Vitals</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4E4DC]">
                    {filteredPets.map((pet) => {
                      const isSelected = selectedPet?.id === pet.id;
                      return (
                        <tr
                          key={pet.id}
                          onClick={() => setSelectedPet(pet)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-[#EDE6D9]/45' : 'hover:bg-[#F8F8F4]/80'
                          }`}
                        >
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-3">
                              {pet.photo_url ? (
                                <img
                                  src={resolveAssetUrl(pet.photo_url)}
                                  alt={pet.name}
                                  className="h-9 w-9 shrink-0 rounded-lg object-cover border border-[#E4E4DC]"
                                />
                              ) : (
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDE6D9] text-xs font-semibold text-[#244D3C]">
                                  {pet.name?.slice(0, 2).toUpperCase()}
                                </div>
                              )}
                              <div>
                                <p className="font-semibold text-[#252C29]">
                                  {pet.name}
                                </p>
                                <p className="text-xs text-[#777F79]">
                                  {pet.species}
                                  {pet.breed ? ` • ${pet.breed}` : ''}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-[#777F79]">
                            {pet.age || '—'}
                            {pet.weight !== null && pet.weight !== undefined
                              ? ` • ${pet.weight} kg`
                              : ''}
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="inline-flex rounded-md bg-[#EDE6D9] px-2 py-0.5 text-[11px] font-medium text-[#244D3C]">
                              {pet.status}
                            </span>
                          </td>
                          <td
                            className="px-4 py-3.5 text-right whitespace-nowrap"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => openEditModal(pet)}
                              className="mr-3 text-xs font-medium text-[#244D3C] hover:underline cursor-pointer"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(pet)}
                              className="text-xs font-medium text-[#B42318] hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Selected Pet Digital Health Record */}
            <div className="lg:col-span-5">
              {selectedPet && (
                <div className="rounded-xl border border-[#E4E4DC] bg-white p-6 space-y-5">
                  <div className="flex items-start justify-between gap-3 border-b border-[#E4E4DC] pb-4">
                    <div className="flex items-center gap-3.5">
                      {selectedPet.photo_url ? (
                        <img
                          src={resolveAssetUrl(selectedPet.photo_url)}
                          alt={selectedPet.name}
                          className="h-14 w-14 shrink-0 rounded-xl object-cover border border-[#E4E4DC]"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#244D3C] text-base font-semibold text-white">
                          {selectedPet.name?.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h2 className="text-lg font-semibold text-[#252C29]">
                          {selectedPet.name}
                        </h2>
                        <p className="text-xs text-[#777F79]">
                          {selectedPet.species}
                          {selectedPet.breed ? ` • ${selectedPet.breed}` : ''}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-md bg-[#EDE6D9] px-2.5 py-1 text-xs font-medium text-[#244D3C]">
                      {selectedPet.status}
                    </span>
                  </div>

                  <dl className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <dt className="text-[#777F79]">Age</dt>
                      <dd className="mt-0.5 font-semibold text-[#252C29]">
                        {selectedPet.age || 'Not recorded'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#777F79]">Gender</dt>
                      <dd className="mt-0.5 font-semibold text-[#252C29]">
                        {selectedPet.gender || 'Unknown'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#777F79]">Current Weight</dt>
                      <dd className="mt-0.5 font-semibold text-[#252C29]">
                        {selectedPet.weight !== null &&
                        selectedPet.weight !== undefined
                          ? `${selectedPet.weight} kg`
                          : 'Not recorded'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#777F79]">Record Created</dt>
                      <dd className="mt-0.5 font-semibold text-[#252C29]">
                        {selectedPet.created_at
                          ? new Date(selectedPet.created_at).toLocaleDateString()
                          : '—'}
                      </dd>
                    </div>
                  </dl>

                  <div className="border-t border-[#E4E4DC] pt-4">
                    <p className="text-xs font-medium text-[#777F79]">
                      Clinical &amp; Care Notes
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#252C29]">
                      {selectedPet.notes || 'No care notes recorded yet.'}
                    </p>
                  </div>

                  {user?.role === 'admin' && selectedPet.owner_name && (
                    <div className="border-t border-[#E4E4DC] pt-4 text-xs text-[#777F79]">
                      Owner:{' '}
                      <span className="font-medium text-[#252C29]">
                        {selectedPet.owner_name}
                      </span>{' '}
                      ({selectedPet.owner_email})
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E4DC] pt-4">
                    <div className="flex gap-3 text-xs font-semibold text-[#244D3C]">
                      <Link to="/medical-records" className="hover:underline">
                        Vaccines &amp; Medical
                      </Link>
                      <Link to="/care-schedules" className="hover:underline">
                        Feeding &amp; Meds
                      </Link>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEditModal(selectedPet)}
                    >
                      Edit Profile
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      <Modal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        title={editingId ? 'Edit Pet Profile' : 'Add Pet Profile'}
        subtitle="Maintain accurate health, photo, and identification details."
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2 flex items-center gap-4 rounded-lg border border-[#E4E4DC] bg-[#F8F8F4]/60 p-3">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Pet preview"
                className="h-12 w-12 shrink-0 rounded-lg object-cover border border-[#E4E4DC]"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#EDE6D9] text-xs font-semibold text-[#244D3C]">
                Photo
              </div>
            )}
            <div className="min-w-0 flex-1">
              <label
                htmlFor="pet-photo"
                className="block text-xs font-medium text-[#252C29]"
              >
                Pet Photo (Optional)
              </label>
              <input
                id="pet-photo"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handlePhotoChange}
                className="mt-1 block w-full text-xs text-[#777F79] file:mr-3 file:rounded-md file:border file:border-[#E4E4DC] file:bg-white file:px-3 file:py-1 file:text-xs file:font-medium file:text-[#252C29] cursor-pointer"
              />
            </div>
          </div>

          <Input
            id="pet-name"
            name="name"
            label="Pet Name *"
            placeholder="e.g., Max"
            value={formData.name}
            onChange={handleChange}
          />
          <Input
            id="pet-species"
            name="species"
            label="Species"
            placeholder="e.g., Dog, Cat"
            value={formData.species}
            onChange={handleChange}
          />
          <Input
            id="pet-breed"
            name="breed"
            label="Breed"
            placeholder="e.g., Golden Retriever"
            value={formData.breed}
            onChange={handleChange}
          />
          <Input
            id="pet-age"
            name="age"
            label="Age"
            placeholder="e.g., 3 years"
            value={formData.age}
            onChange={handleChange}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="pet-gender"
              className="block text-xs font-medium text-[#252C29]"
            >
              Gender
            </label>
            <select
              id="pet-gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-2 text-sm text-[#252C29] focus:border-[#244D3C] focus:outline-none focus:ring-2 focus:ring-[#244D3C]/15"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Unknown">Unknown</option>
            </select>
          </div>

          <Input
            id="pet-weight"
            name="weight"
            type="number"
            step="0.1"
            label="Weight (kg)"
            placeholder="e.g., 31.5"
            value={formData.weight}
            onChange={handleChange}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="pet-status"
              className="block text-xs font-medium text-[#252C29]"
            >
              Health Status
            </label>
            <select
              id="pet-status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-2 text-sm text-[#252C29] focus:border-[#244D3C] focus:outline-none focus:ring-2 focus:ring-[#244D3C]/15"
            >
              <option value="Healthy">Healthy</option>
              <option value="Up to date">Up to date</option>
              <option value="Needs Checkup">Needs Checkup</option>
            </select>
          </div>

          <Input
            id="pet-notes"
            name="notes"
            label="Care Notes"
            placeholder="Allergies, dietary notes, or remarks"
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
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Save Changes'
                  : 'Create Pet'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete Pet Profile"
        subtitle="This action permanently removes the pet profile."
        maxWidth="max-w-md"
      >
        <p className="text-sm text-[#252C29]">
          Are you sure you want to remove{' '}
          <span className="font-semibold">{deleteTarget?.name}</span> from your
          PawTrack records?
        </p>
        <div className="mt-6 flex justify-end gap-2.5">
          <Button
            variant="outline"
            onClick={() => setDeleteTarget(null)}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={confirmDelete}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Pet'}
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
