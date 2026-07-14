import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getBook, createBook, updateBook } from '../../api/books.api';
import { getCategories } from '../../api/categories.api';
import Spinner from '../../components/ui/Spinner';

const emptyForm = {
  title: '', author: '', description: '', price: '', discountPrice: '', categoryId: '',
  stockQuantity: '', isbn: '', language: 'English', pages: '', publishedYear: '',
};

const AdminBookForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getCategories().then((res) => setCategories(res.data.data));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    getBook(id).then((res) => {
      const b = res.data.data;
      setForm({
        title: b.title, author: b.author, description: b.description || '',
        price: b.price, discountPrice: b.discountPrice || '', categoryId: b.categoryId,
        stockQuantity: b.stockQuantity, isbn: b.isbn || '', language: b.language || 'English',
        pages: b.pages || '', publishedYear: b.publishedYear || '',
      });
      setImagePreview(b.image);
      setLoading(false);
    });
  }, [id, isEdit]);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value !== '' && value !== null) fd.append(key, value);
      });
      if (imageFile) fd.append('image', imageFile);

      if (isEdit) {
        await updateBook(id, fd);
        toast.success('Book updated');
      } else {
        await createBook(fd);
        toast.success('Book created');
      }
      navigate('/admin/books');
    } catch (err) {
      const details = err.response?.data?.details;
      toast.error(details?.[0]?.message || err.response?.data?.message || 'Could not save book');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner full />;

  return (
    <div className="p-8 max-w-2xl">
      <p className="eyebrow mb-2">Catalog</p>
      <h1 className="font-display text-4xl mb-8">{isEdit ? 'Edit Book' : 'Add Book'}</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-xs text-stone block mb-2">Cover Image</label>
          {imagePreview && <img src={imagePreview} alt="Preview" className="w-24 aspect-[2/3] object-cover mb-3" />}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} className="text-sm" />
        </div>

        <input required name="title" placeholder="Title" className="input-field" value={form.title} onChange={handleChange} />
        <input required name="author" placeholder="Author" className="input-field" value={form.author} onChange={handleChange} />
        <textarea name="description" rows={4} placeholder="Description" className="input-field resize-none" value={form.description} onChange={handleChange} />

        <div className="grid grid-cols-2 gap-4">
          <input required type="number" step="0.01" name="price" placeholder="Price" className="input-field" value={form.price} onChange={handleChange} />
          <input type="number" step="0.01" name="discountPrice" placeholder="Discount price (optional)" className="input-field" value={form.discountPrice} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <select required name="categoryId" className="input-field" value={form.categoryId} onChange={handleChange}>
            <option value="">Select category</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input required type="number" name="stockQuantity" placeholder="Stock quantity" className="input-field" value={form.stockQuantity} onChange={handleChange} />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <input name="isbn" placeholder="ISBN" className="input-field" value={form.isbn} onChange={handleChange} />
          <input name="pages" type="number" placeholder="Pages" className="input-field" value={form.pages} onChange={handleChange} />
          <input name="publishedYear" type="number" placeholder="Year" className="input-field" value={form.publishedYear} onChange={handleChange} />
        </div>

        <button disabled={saving} className="btn-primary disabled:opacity-50">
          {saving ? 'Saving…' : isEdit ? 'Update Book' : 'Create Book'}
        </button>
      </form>
    </div>
  );
};

export default AdminBookForm;
