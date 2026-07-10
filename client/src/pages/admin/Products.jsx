import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../hooks/useApi';
import { LangContext } from '../../context/LangContext';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: '', price: '', description: '', stock: '', category: '' });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const { t } = useContext(LangContext);

  const loadProducts = () => api.get('/products').then(res => setProducts(res.data));
  useEffect(() => { loadProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/products/${editingId}`, form);
    } else {
      await api.post('/products', form);
    }
    setForm({ title: '', price: '', description: '', stock: '', category: '' });
    setEditingId(null);
    setShowForm(false);
    loadProducts();
  };

  const editProduct = (p) => {
    setForm({ title: p.title, price: p.price, description: p.description, stock: p.stock, category: p.category || '' });
    setEditingId(p._id);
    setShowForm(true);
  };

  const deleteProduct = async (id) => {
    if (confirm('آیا مطمئن هستید؟')) {
      await api.delete(`/products/${id}`);
      loadProducts();
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
        <h2 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800 }}>📦 {t('products')}</h2>
        <motion.button
          className="btn"
          style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { setShowForm(!showForm); setEditingId(null); setForm({ title: '', price: '', description: '', stock: '', category: '' }); }}
        >
          {showForm ? '✕ بستن' : '+ محصول جدید'}
        </motion.button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmit}
            style={{
              background: 'rgba(255,255,255,0.02)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--glass-border)',
              borderRadius: '16px',
              padding: '1.2rem',
              marginBottom: '1.2rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '0.8rem',
              overflow: 'hidden',
            }}
          >
            <input placeholder="عنوان *" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required />
            <input placeholder="قیمت (تومان) *" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
            <input placeholder="موجودی" type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} />
            <input placeholder="دسته‌بندی" value={form.category} onChange={e => setForm({...form, category: e.target.value})} />
            <textarea placeholder="توضیحات" value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={1} />
            <motion.button className="btn" type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}>
              {editingId ? '✏️ بروزرسانی' : '✅ ذخیره'}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {products.map((p, i) => (
          <motion.div
            key={p._id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.03 }}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.7rem 1rem',
              background: 'rgba(255,255,255,0.02)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              fontSize: '0.82rem',
            }}
            whileHover={{ border: '1px solid rgba(108,92,231,0.3)', background: 'rgba(108,92,231,0.05)' }}
          >
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: 1 }}>
              <div style={{
                width: 45, height: 45, borderRadius: '10px',
                background: p.images?.[0] ? `url(${p.images[0]}) center/cover` : 'var(--gradient-1)',
                flexShrink: 0,
              }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{p.title}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.7rem' }}>{p.category || 'بدون دسته‌بندی'}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, color: 'var(--primary-light)', fontSize: '0.85rem' }}>
                {p.price?.toLocaleString()} تومان
              </span>
              <span style={{
                padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.7rem',
                background: p.stock > 0 ? 'rgba(0,206,201,0.15)' : 'rgba(231,76,60,0.15)',
                color: p.stock > 0 ? '#00cec9' : '#e74c3c',
              }}>
                {p.stock > 0 ? `+${p.stock}` : 'ناموجود'}
              </span>
              <motion.button onClick={() => editProduct(p)}
                style={{ padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.75rem', background: 'rgba(108,92,231,0.15)', border: '1px solid rgba(108,92,231,0.3)', color: 'var(--primary-light)', cursor: 'pointer' }}
                whileHover={{ scale: 1.05 }}>✏️</motion.button>
              <motion.button onClick={() => deleteProduct(p._id)}
                style={{ padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.75rem', background: 'rgba(231,76,60,0.15)', border: '1px solid rgba(231,76,60,0.3)', color: '#e74c3c', cursor: 'pointer' }}
                whileHover={{ scale: 1.05 }}>🗑️</motion.button>
            </div>
          </motion.div>
        ))}
        {products.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem' }}>محصولی یافت نشد</p>
        )}
      </div>
    </motion.div>
  );
};

export default AdminProducts;