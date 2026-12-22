import { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Modal from '../components/ui/Modal.jsx';
import Alert from '../components/ui/Alert.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import {
  deleteAdminUser,
  getAllUsers,
  updateAdminUser,
} from '../api/admin.js';
import { resolveAssetUrl } from '../api/client.js';
import { useAuth } from '../hooks/useAuth.js';

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const [editTarget, setEditTarget] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', role: 'pet_owner' });
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const res = await getAllUsers();
        setUsers(res.data?.users || []);
      } catch (err) {
        setNotice({
          type: 'error',
          text: err.message || 'Failed to load users.',
        });
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  const openEditModal = (u) => {
    setEditTarget(u);
    setEditForm({ name: u.name || '', role: u.role || 'pet_owner' });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editTarget) return;
    setSaving(true);
    try {
      const res = await updateAdminUser(editTarget.id, editForm);
      const updated = res.data.user;
      setUsers((prev) =>
        prev.map((u) => (u.id === editTarget.id ? updated : u))
      );
      setNotice({ type: 'success', text: `Updated ${updated.name}.` });
      setEditTarget(null);
    } catch (err) {
      setNotice({
        type: 'error',
        text: err.message || 'Failed to update user.',
      });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteAdminUser(deleteTarget.id);
      setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
      setNotice({ type: 'success', text: `Deleted ${deleteTarget.name}.` });
      setDeleteTarget(null);
    } catch (err) {
      setNotice({
        type: 'error',
        text: err.message || 'Failed to delete user.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const filteredUsers = users.filter((u) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.role?.toLowerCase().includes(q)
    );
  });

  const adminCount = users.filter((u) => u.role === 'admin').length;
  const ownerCount = users.filter((u) => u.role === 'pet_owner').length;

  return (
    <Layout>
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10 space-y-6">
        <div className="border-b border-[#E4E4DC] pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
            Administration
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
            User Directory
          </h1>
          <p className="mt-1 text-xs text-[#777F79]">
            Manage registered Pet Owner and Administrator accounts across PawTrack.
          </p>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[#E4E4DC] overflow-hidden rounded-xl border border-[#E4E4DC] bg-white">
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Total Accounts</p>
            <p className="mt-1.5 text-2xl font-semibold text-[#252C29]">
              {loading ? '—' : users.length}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Pet Owners</p>
            <p className="mt-1.5 text-2xl font-semibold text-[#244D3C]">
              {loading ? '—' : ownerCount}
            </p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-[#777F79]">Administrators</p>
            <p className="mt-1.5 text-2xl font-semibold text-[#252C29]">
              {loading ? '—' : adminCount}
            </p>
          </div>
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

        <div className="max-w-sm">
          <Input
            id="user-search"
            placeholder="Search by name, email, or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="rounded-xl border border-[#E4E4DC] bg-white p-8 text-sm text-[#777F79]">
            Loading user directory...
          </div>
        ) : filteredUsers.length === 0 ? (
          <EmptyState
            title="No users match your search"
            description="Try clearing the search query to see all registered accounts."
          />
        ) : (
          <div className="overflow-hidden rounded-xl border border-[#E4E4DC] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E4E4DC] bg-[#F8F8F4] text-xs font-medium text-[#777F79]">
                  <tr>
                    <th className="px-6 py-3">User</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Role</th>
                    <th className="px-6 py-3">Joined</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4DC]">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-[#F8F8F4]/70">
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          {u.profile_picture ? (
                            <img
                              src={resolveAssetUrl(u.profile_picture)}
                              alt={u.name}
                              className="h-8 w-8 rounded-full object-cover border border-[#E4E4DC]"
                            />
                          ) : (
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDE6D9] text-xs font-semibold text-[#244D3C]">
                              {u.name?.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                          <span className="font-semibold text-[#252C29]">
                            {u.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[#777F79]">
                        {u.email}
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-medium ${
                            u.role === 'admin'
                              ? 'bg-[#244D3C] text-white'
                              : 'bg-[#EDE6D9] text-[#244D3C]'
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[#777F79]">
                        {new Date(u.created_at).toLocaleString()}
                      </td>
                      <td className="px-6 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditModal(u)}
                          className="mr-3 text-xs font-medium text-[#244D3C] hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        {u.id !== currentUser?.id && (
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(u)}
                            className="text-xs font-medium text-[#B42318] hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Edit User Modal */}
      <Modal
        open={Boolean(editTarget)}
        onClose={() => setEditTarget(null)}
        title="Edit User Account"
        subtitle={editTarget?.email}
        maxWidth="max-w-md"
      >
        <form onSubmit={handleEditSubmit} className="space-y-4">
          <Input
            id="edit-user-name"
            label="Full Name"
            value={editForm.name}
            onChange={(e) =>
              setEditForm((prev) => ({ ...prev, name: e.target.value }))
            }
          />
          <div className="space-y-1.5">
            <label
              htmlFor="edit-user-role"
              className="block text-xs font-medium text-[#252C29]"
            >
              Role
            </label>
            <select
              id="edit-user-role"
              value={editForm.role}
              onChange={(e) =>
                setEditForm((prev) => ({ ...prev, role: e.target.value }))
              }
              className="w-full rounded-lg border border-[#E4E4DC] bg-white px-3 py-2 text-sm text-[#252C29] focus:border-[#244D3C] focus:outline-none"
            >
              <option value="pet_owner">pet_owner</option>
              <option value="admin">admin</option>
            </select>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[#E4E4DC] pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditTarget(null)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete User Modal */}
      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Delete User Account"
        maxWidth="max-w-md"
      >
        <p className="text-sm text-[#252C29]">
          Are you sure you want to delete{' '}
          <span className="font-semibold">{deleteTarget?.name}</span> (
          {deleteTarget?.email})?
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
            {deleting ? 'Deleting...' : 'Delete User'}
          </Button>
        </div>
      </Modal>
    </Layout>
  );
}
