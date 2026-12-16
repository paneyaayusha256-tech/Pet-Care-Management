import { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout.jsx';
import Input from '../components/ui/Input.jsx';
import Alert from '../components/ui/Alert.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { getAllUsers } from '../api/admin.js';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const res = await getAllUsers();
        setUsers(res.data?.users || []);
      } catch (err) {
        setError(err.message || 'Failed to load users.');
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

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
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <div className="border-b border-[#E4E4DC] pb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#244D3C]">
            Administration
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#252C29] sm:text-3xl">
            User Directory
          </h1>
          <p className="mt-1 text-xs text-[#777F79]">
            Monitor registered Pet Owner and Administrator accounts across PawTrack.
          </p>
        </div>

        {/* Summary Strip */}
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

        <div className="max-w-sm">
          <Input
            id="user-search"
            placeholder="Search by name, email, or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {error && <Alert variant="error">{error}</Alert>}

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
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Role</th>
                    <th className="px-6 py-3">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4DC]">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-[#F8F8F4]/70">
                      <td className="px-6 py-3.5 font-semibold text-[#252C29]">
                        {u.name}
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
