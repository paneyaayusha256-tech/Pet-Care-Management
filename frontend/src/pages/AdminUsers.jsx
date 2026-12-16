import { useEffect, useState } from 'react';
import Layout from '../components/layout/Layout.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';
import Input from '../components/ui/Input.jsx';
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
      <Container className="py-10 sm:py-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0e5a49]">
            System Overview &bull; Admin Console
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            User Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and monitor registered Pet Owner and Administrator accounts.
          </p>
        </div>

        {/* Summary Counts */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Users
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {users.length}
            </p>
          </Card>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Pet Owners
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {ownerCount}
            </p>
          </Card>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Administrators
            </p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {adminCount}
            </p>
          </Card>
        </div>

        <div className="mt-6 max-w-md">
          <Input
            id="user-search"
            placeholder="Search by name, email, or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <Card className="mt-6 overflow-hidden p-0">
          {loading ? (
            <p className="p-6 text-sm text-slate-500">Loading users...</p>
          ) : filteredUsers.length === 0 ? (
            <p className="p-6 text-sm text-slate-500">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-3.5">Name</th>
                    <th className="px-6 py-3.5">Email</th>
                    <th className="px-6 py-3.5">Role</th>
                    <th className="px-6 py-3.5">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-4 font-semibold text-slate-900">
                        {u.name}
                      </td>
                      <td className="px-6 py-4 text-slate-600">{u.email}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            u.role === 'admin'
                              ? 'bg-[#0e5a49] text-white'
                              : 'bg-[#e6f3ef] text-[#0e5a49]'
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-500">
                        {new Date(u.created_at).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </Container>
    </Layout>
  );
}
