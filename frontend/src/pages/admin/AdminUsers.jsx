import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { getAllUsers, toggleUserActive } from '../../api/users.api';
import { formatDate } from '../../utils/formatCurrency';
import Spinner from '../../components/ui/Spinner';
import Pagination from '../../components/ui/Pagination';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getAllUsers({ search, page, limit: 15 });
      setUsers(res.data.data);
      setMeta(res.data.meta);
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleToggle = async (id) => {
    try {
      await toggleUserActive(id);
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update user');
    }
  };

  return (
    <div className="p-8">
      <p className="eyebrow mb-2">People</p>
      <h1 className="font-display text-4xl mb-8">Customers</h1>

      <input
        placeholder="Search by name or email…"
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        className="input-field max-w-sm mb-6"
      />

      {loading ? <Spinner /> : (
        <div className="border border-hairline">
          <table className="w-full text-sm">
            <thead className="bg-hairline/30 text-left">
              <tr>
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Joined</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="p-4">{u.firstName} {u.lastName}</td>
                  <td className="p-4">{u.email}</td>
                  <td className="p-4 text-stone">{formatDate(u.createdAt)}</td>
                  <td className="p-4">
                    <span className={u.isActive ? 'text-green-700' : 'text-red-700'}>
                      {u.isActive ? 'Active' : 'Deactivated'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleToggle(u.id)} className="text-xs underline hover:text-brass">
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={meta.page} totalPages={meta.totalPages} onChange={setPage} />
    </div>
  );
};

export default AdminUsers;
