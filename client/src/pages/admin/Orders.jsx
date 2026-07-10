import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../hooks/useApi';
import { LangContext } from '../../context/LangContext';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [newOrder, setNewOrder] = useState({ user: '', items: [{ product: '', quantity: 1 }], status: 'pending' });
  const { t } = useContext(LangContext);

  const loadOrders = () => api.get('/admin/orders').then(res => setOrders(res.data));
  useEffect(() => {
    loadOrders();
    api.get('/admin/users').then(res => setUsers(res.data));
    api.get('/products').then(res => setProducts(res.data));
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/admin/orders/${id}`, { status });
    loadOrders();
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    let total = 0;
    newOrder.items.forEach(item => {
      const p = products.find(pr => pr._id === item.product);
      if (p) total += p.price * item.quantity;
    });
    await api.post('/admin/orders', { ...newOrder, totalAmount: total });
    setShowCreate(false);
    setNewOrder({ user: '', items: [{ product: '', quantity: 1 }], status: 'pending' });
    loadOrders();
  };

  const statusColors = {
    pending: { bg: 'rgba(253,203,110,0.15)', color: '#fdcb6e', text: 'در انتظار' },
    paid: { bg: 'rgba(0,206,201,0.15)', color: '#00cec9', text: 'پرداخت شده' },
    failed: { bg: 'rgba(231,76,60,0.15)', color: '#e74c3c', text: 'ناموفق' },
    refunded: { bg: 'rgba(149,165,166,0.15)', color: '#95a5a6', text: 'مرجوع' },
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
        <h2 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800 }}>🛒 {t('orders')}</h2>
        <motion.button className="btn" style={{ padding: '0.5rem 1.2rem', fontSize: '0.85rem' }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => setShowCreate(!showCreate)}>
          {showCreate ? '✕ بستن' : '+ سفارش جدید'}
        </motion.button>
      </div>

      <AnimatePresence>
        {showCreate && (
          <motion.form initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            onSubmit={handleCreate}
            style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)', borderRadius: '16px', padding: '1rem', marginBottom: '1rem', overflow: 'hidden' }}>
            <select value={newOrder.user} onChange={e => setNewOrder({...newOrder, user: e.target.value})} required>
              <option value="">انتخاب کاربر</option>
              {users.map(u => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}
            </select>
            {newOrder.items.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <select value={item.product} onChange={e => {
                  const items = [...newOrder.items]; items[i].product = e.target.value; setNewOrder({...newOrder, items});
                }} required style={{ flex: 1 }}>
                  <option value="">محصول</option>
                  {products.map(p => <option key={p._id} value={p._id}>{p.title} - {p.price}ت</option>)}
                </select>
                <input type="number" min="1" value={item.quantity} onChange={e => {
                  const items = [...newOrder.items]; items[i].quantity = Number(e.target.value); setNewOrder({...newOrder, items});
                }} style={{ width: 80 }} />
              </div>
            ))}
            <button type="button" className="btn btn-secondary" style={{ padding: '0.3rem 0.8rem', fontSize: '0.75rem' }}
              onClick={() => setNewOrder({...newOrder, items: [...newOrder.items, { product: '', quantity: 1 }]})}>+ افزودن</button>
            <select value={newOrder.status} onChange={e => setNewOrder({...newOrder, status: e.target.value})} style={{ marginTop: '0.5rem' }}>
              <option value="pending">در انتظار</option><option value="paid">پرداخت شده</option><option value="failed">ناموفق</option>
            </select>
            <motion.button className="btn" type="submit" style={{ marginTop: '0.5rem', width: '100%' }}>ثبت</motion.button>
          </motion.form>
        )}
      </AnimatePresence>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {orders.map((order, i) => {
          const s = statusColors[order.status] || statusColors.pending;
          return (
            <motion.div key={order._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.02 }}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)', borderRadius: '12px', fontSize: '0.8rem' }}
              whileHover={{ border: '1px solid rgba(108,92,231,0.3)' }}>
              <div style={{ flex: 1 }}>
                <span style={{ fontWeight: 600 }}>{order.user?.name || 'کاربر'}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', marginRight: '0.5rem' }}>{new Date(order.createdAt).toLocaleDateString('fa-IR')}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: 'var(--primary-light)' }}>{order.totalAmount?.toLocaleString()}ت</span>
                <select value={order.status} onChange={e => updateStatus(order._id, e.target.value)}
                  style={{ padding: '0.3rem 0.5rem', borderRadius: '8px', fontSize: '0.7rem', width: 'auto', margin: 0, background: s.bg, color: s.color, border: `1px solid ${s.color}30`, fontWeight: 600 }}>
                  <option value="pending">در انتظار</option><option value="paid">پرداخت شده</option><option value="failed">ناموفق</option><option value="refunded">مرجوع</option>
                </select>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AdminOrders;