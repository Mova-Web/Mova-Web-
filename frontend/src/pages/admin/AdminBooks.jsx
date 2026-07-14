import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { getBooks, deleteBook } from '../../api/books.api';
import { formatCurrency } from '../../utils/formatCurrency';
import Spinner from '../../components/ui/Spinner';
import Pagination from '../../components/ui/Pagination';

const AdminBooks = () => {
  const [books, setBooks] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getBooks({ search, page, limit: 15, sort: 'newest' });
      setBooks(res.data.data);
      setMeta(res.data.meta);
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await deleteBook(id);
      toast.success('Book deleted');
      fetchBooks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete book');
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="eyebrow mb-2">Catalog</p>
          <h1 className="font-display text-4xl">Books</h1>
        </div>
        <Link to="/admin/books/new" className="btn-primary">
          <Plus size={16} /> Add Book
        </Link>
      </div>

      <input
        placeholder="Search by title or author…"
        value={search}
        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        className="input-field max-w-sm mb-6"
      />

      {loading ? (
        <Spinner />
      ) : (
        <div className="border border-hairline">
          <table className="w-full text-sm">
            <thead className="bg-hairline/30 text-left">
              <tr>
                <th className="p-4 font-medium">Title</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Price</th>
                <th className="p-4 font-medium">Stock</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {books.map((book) => (
                <tr key={book.id}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={book.image} alt={book.title} className="w-8 h-11 object-cover" />
                      <div>
                        <p className="font-medium">{book.title}</p>
                        <p className="text-stone text-xs">{book.author}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">{book.category?.name}</td>
                  <td className="p-4 font-mono">{formatCurrency(book.discountPrice || book.price)}</td>
                  <td className="p-4">
                    <span className={book.stockQuantity <= 5 ? 'text-red-700 font-medium' : ''}>
                      {book.stockQuantity}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-3">
                      <Link to={`/admin/books/${book.id}/edit`} className="text-stone hover:text-ink">
                        <Pencil size={16} />
                      </Link>
                      <button onClick={() => handleDelete(book.id, book.title)} className="text-stone hover:text-red-700">
                        <Trash2 size={16} />
                      </button>
                    </div>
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

export default AdminBooks;
