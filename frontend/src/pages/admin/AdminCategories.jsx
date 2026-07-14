import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../api/categories.api';
import Spinner from '../../components/ui/Spinner';

const emptyForm = { name: '', description: '' };

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchCategories = () => {
    setLoading(true);
    getCategories().then((res) => setCategories(res.data.data)).finally(() => setLoading(false));
  };

  useEffect(fetchCategories, []);

  const openCreate = () => { setForm(emptyForm); setEditingId(null); setShowForm(true); };
  const openEdit = (cat) => { setForm({ name: cat.name, description: cat.description || '' }); setEditingId(cat.id); setShowForm(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateCategory(editingId, form);
        toast.success('Category updated');
      } else {
        await createCategory(form);
        toast.success('Category created');
      }
      setShowForm(false);
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save category');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    try {
      await deleteCategory(id);
      toast.success('Category deleted');
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete category');
    }
  };

  return (
    <div className="p-8 max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="eyebrow mb-2">Catalog</p>
          <h1 className="font-display text-4xl">Categories</h1>
        </div>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> Add Category</button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="border border-hairline p-6 mb-8 space-y-4 relative">
          <button type="button" onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-stone">
            <X size={16} />
          </button>
          <input required placeholder="Category name" className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <textarea placeholder="Description (optional)" rows={2} className="input-field resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <button className="btn-primary">{editingId ? 'Update' : 'Create'}</button>
        </form>
      )}

      {loading ? <Spinner /> : (
        <div className="border border-hairline divide-y divide-hairline">
          {categories.map((cat) => (
            <div key={cat.id} className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium">{cat.name} <span className="text-stone text-xs font-mono">({cat.bookCount || 0} books)</span></p>
                {cat.description && <p className="text-sm text-stone">{cat.description}</p>}
              </div>
              <div className="flex gap-3">
                <button onClick={() => openEdit(cat)} className="text-stone hover:text-ink"><Pencil size={16} /></button>
                <button onClick={() => handleDelete(cat.id, cat.name)} className="text-stone hover:text-red-700"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
