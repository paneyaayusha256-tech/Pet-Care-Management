import { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import { createPet, deletePet, getPets, updatePet } from '../api/pets.js';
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

export default function Pets() {
  const { user } = useAuth();
  const [pets, setPets] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadPets = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await getPets();
      setPets(res.data?.pets || []);
    } catch (err) {
      setError(err.message || 'Failed to load pets.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPets();
  }, []);

  const openCreateForm = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError('');
    setShowForm(true);
  };

  const openEditForm = (pet) => {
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
    setFormError('');
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormError('');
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
      const payload = {
        ...formData,
        name: formData.name.trim(),
        weight: formData.weight === '' ? null : Number(formData.weight),
      };

      if (editingId) {
        const res = await updatePet(editingId, payload);
        setPets((prev) =>
          prev.map((p) => (p.id === editingId ? { ...p, ...res.data.pet } : p))
        );
      } else {
        const res = await createPet(payload);
        setPets((prev) => [res.data.pet, ...prev]);
      }

      setShowForm(false);
      setEditingId(null);
      setFormData(EMPTY_FORM);
    } catch (err) {
      setFormError(err.message || 'Failed to save pet profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (pet) => {
    if (!window.confirm(`Delete ${pet.name}'s profile?`)) return;
    try {
      await deletePet(pet.id);
      setPets((prev) => prev.filter((p) => p.id !== pet.id));
    } catch (err) {
      setError(err.message || 'Failed to delete pet.');
    }
  };

  const filteredPets = pets.filter((pet) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      pet.name?.toLowerCase().includes(q) ||
      pet.species?.toLowerCase().includes(q) ||
      pet.breed?.toLowerCase().includes(q) ||
      pet.status?.toLowerCase().includes(q)
    );
  });

  return (
    <Layout>
      <Container className="py-10 sm:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0e5a49]">
              Pet Management
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              My Pets
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {user?.role === 'admin'
                ? 'Viewing all registered pets across PawTrack.'
                : 'Create, update, and manage your companion profiles.'}
            </p>
          </div>
          <Button onClick={openCreateForm}>+ Add New Pet</Button>
        </div>

        {/* Search */}
        <div className="mt-6 max-w-md">
          <Input
            id="pet-search"
            placeholder="Search by name, species, breed, or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Create / Edit Form */}
        {showForm && (
          <Card className="mt-6 border-[#0e5a49]/30">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? 'Edit Pet Profile' : 'Add New Pet'}
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-sm font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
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
                  className="block text-xs font-semibold text-slate-700"
                >
                  Gender
                </label>
                <select
                  id="pet-gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0e5a49] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0e5a49]/20"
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
                  className="block text-xs font-semibold text-slate-700"
                >
                  Health Status
                </label>
                <select
                  id="pet-status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0e5a49] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0e5a49]/20"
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
                placeholder="Allergies, diet preferences, or remarks"
                value={formData.notes}
                onChange={handleChange}
              />

              {formError && (
                <p className="sm:col-span-2 text-xs font-medium text-red-600">
                  {formError}
                </p>
              )}

              <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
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
          </Card>
        )}

        {/* Pet List */}
        {loading ? (
          <p className="mt-10 text-sm text-slate-500">Loading pets...</p>
        ) : filteredPets.length === 0 ? (
          <Card className="mt-8 text-center py-12">
            <p className="text-base font-semibold text-slate-800">
              No pet profiles found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {pets.length === 0
                ? 'Click "+ Add New Pet" to create your first companion profile.'
                : 'Try adjusting your search filter.'}
            </p>
          </Card>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPets.map((pet) => (
              <Card key={pet.id} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {pet.name}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {pet.species}
                        {pet.breed ? ` • ${pet.breed}` : ''}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#e6f3ef] px-2.5 py-1 text-xs font-semibold text-[#0e5a49]">
                      {pet.status}
                    </span>
                  </div>

                  <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                    <div>
                      <dt className="text-slate-400">Age</dt>
                      <dd className="font-semibold text-slate-800">
                        {pet.age || '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Gender</dt>
                      <dd className="font-semibold text-slate-800">
                        {pet.gender || '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Weight</dt>
                      <dd className="font-semibold text-slate-800">
                        {pet.weight !== null && pet.weight !== undefined
                          ? `${pet.weight} kg`
                          : '—'}
                      </dd>
                    </div>
                  </dl>

                  {pet.notes && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      {pet.notes}
                    </p>
                  )}

                  {user?.role === 'admin' && pet.owner_name && (
                    <p className="mt-3 text-[11px] font-medium text-slate-400">
                      Owner: {pet.owner_name} ({pet.owner_email})
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => openEditForm(pet)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:bg-red-50"
                    onClick={() => handleDelete(pet)}
                  >
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </Layout>
  );
}
