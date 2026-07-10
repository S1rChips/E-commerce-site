import { useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { LangContext } from '../context/LangContext';
import GlassCard from '../components/Layout/GlassCard';
import api from '../hooks/useApi';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);
  const { t } = useContext(LangContext);
  const [activeTab, setActiveTab] = useState('info');
  const [orders, setOrders] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', email: user.email || '', phone: user.phone || '' });
    }
  }, [user]);

  useEffect(() => {
    if (activeTab === 'orders') {
      api.get('/orders/my').then(res => setOrders(res.data));
    }
    if (activeTab === 'tickets') {
      api.get('/tickets/my').then(res => setTickets(res.data));
    }
  }, [activeTab]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(form);
      setEditing(false);
      setMessage('✅ اطلاعات با موفقیت بروز شد');
      setTimeout(() => setMessage(''), 3000);
    } catch {
      setMessage('❌ خطا در بروزرسانی');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'info', label: '👤 اطلاعات شخصی', icon: '👤' },
    { id: 'orders', label: '📦 سفارشات', icon: '📦' },
    { id: 'tickets', label: '🎫 تیکت‌ها', icon: '🎫' },
  ];

  const statusColors = {
    pending: { bg: 'rgba(253,203,110,0.15)', color: '#fdcb6e', text: 'در انتظار پرداخت' },
    paid: { bg: 'rgba(0,206,201,0.15)', color: '#00cec9', text: 'پرداخت شده' },
    failed: { bg: 'rgba(231,76,60,0.15)', color: '#e74c3c', text: 'ناموفق' },
    refunded: { bg: 'rgba(149,165,166,0.15)', color: '#95a5a6', text: 'مرجوع شده' },
  };

  if (!user) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{ maxWidth: 900, margin: '0 auto', padding: '1rem' }}
    >
      {/* Profile Header */}
      <GlassCard style={{ padding: '1.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>
        <motion.div
          style={{
            width: 80,
            height: 80,
            borderRadius: '20px',
            background: 'var(--gradient-1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem',
            fontSize: '2rem',
            fontWeight: 900,
            boxShadow: '0 10px 30px rgba(108,92,231,0.3)',
          }}
          whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
        >
          {user.name?.charAt(0)?.toUpperCase() || '👤'}
        </motion.div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{user.name}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{user.email}</p>
        <span style={{
          padding: '0.2rem 0.8rem',
          borderRadius: '20px',
          fontSize: '0.7rem',
          background: user.role === 'admin' ? 'rgba(0,206,201,0.15)' : 'rgba(108,92,231,0.15)',
          color: user.role === 'admin' ? '#00cec9' : '#6c5ce7',
          marginTop: '0.5rem',
          display: 'inline-block',
        }}>
          {user.role === 'admin' ? '👨‍💼 ادمین' : '👤 کاربر'}
        </span>
      </GlassCard>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {tabs.map(tab => (
          <motion.button
            key={tab.id}
            className={activeTab === tab.id ? 'btn' : 'btn btn-secondary'}
            style={{ padding: '0.5rem 1.2rem', fontSize: '0.82rem' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </motion.button>
        ))}
      </div>

      {/* Message */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              padding: '0.6rem 1rem',
              borderRadius: '10px',
              marginBottom: '1rem',
              fontSize: '0.8rem',
              background: message.includes('✅') ? 'rgba(0,206,201,0.1)' : 'rgba(231,76,60,0.1)',
              color: message.includes('✅') ? '#00cec9' : '#e74c3c',
              textAlign: 'center',
            }}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {/* Info Tab */}
        {activeTab === 'info' && (
          <motion.div key="info" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
            <GlassCard style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>اطلاعات شخصی</h3>
                <motion.button
                  className="btn btn-secondary"
                  style={{ padding: '0.4rem 1rem', fontSize: '0.78rem' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setEditing(!editing)}
                >
                  {editing ? '✕ لغو' : '✏️ ویرایش'}
                </motion.button>
              </div>

              {editing ? (
                <form onSubmit={handleUpdate}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>نام</label>
                      <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required style={{ fontSize: '0.82rem' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ایمیل</label>
                      <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required style={{ fontSize: '0.82rem' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>شماره تماس</label>
                      <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} style={{ fontSize: '0.82rem' }} />
                    </div>
                    <motion.button type="submit" className="btn" disabled={loading}
                      style={{ padding: '0.6rem', fontSize: '0.85rem' }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {loading ? '⏳ در حال ذخیره...' : '💾 ذخیره تغییرات'}
                    </motion.button>
                  </div>
                </form>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--glass-border)' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>نام</span>
                    <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{user.name}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--glass-border)' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>ایمیل</span>
                    <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{user.email}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px solid var(--glass-border)' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>شماره تماس</span>
                    <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{user.phone || '---'}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>تاریخ عضویت</span>
                    <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString('fa-IR') : '---'}
                    </span>
                  </div>
                </div>
              )}
            </GlassCard>
          </motion.div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <motion.div key="orders" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {orders.length === 0 ? (
                <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    📭 هنوز سفارشی ثبت نکرده‌اید
                  </p>
                  <Link to="/shop">
                    <motion.button className="btn" style={{ marginTop: '1rem', fontSize: '0.8rem' }} whileHover={{ scale: 1.05 }}>
                      🛍️ مشاهده فروشگاه
                    </motion.button>
                  </Link>
                </GlassCard>
              ) : (
                orders.map((order, i) => {
                  const s = statusColors[order.status] || statusColors.pending;
                  return (
                    <motion.div
                      key={order._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <GlassCard style={{ padding: '1rem', fontSize: '0.82rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                          <span style={{ fontWeight: 600 }}>سفارش #{order._id.slice(-6)}</span>
                          <span style={{
                            padding: '0.2rem 0.7rem',
                            borderRadius: '20px',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            background: s.bg,
                            color: s.color,
                          }}>
                            {s.text}
                          </span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                          <span>📅 {new Date(order.createdAt).toLocaleDateString('fa-IR')}</span>
                          <span>💰 {order.totalAmount?.toLocaleString()} تومان</span>
                        </div>
                        {order.refId && (
                          <div style={{ marginTop: '0.5rem', fontSize: '0.7rem', color: 'var(--primary-light)' }}>
                            کد پیگیری: {order.refId}
                          </div>
                        )}
                      </GlassCard>
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}

        {/* Tickets Tab */}
        {activeTab === 'tickets' && (
          <motion.div key="tickets" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {tickets.length === 0 ? (
                <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    🎫 تیکتی ثبت نکرده‌اید
                  </p>
                  <Link to="/tickets">
                    <motion.button className="btn" style={{ marginTop: '1rem', fontSize: '0.8rem' }} whileHover={{ scale: 1.05 }}>
                      + ایجاد تیکت جدید
                    </motion.button>
                  </Link>
                </GlassCard>
              ) : (
                tickets.map((ticket, i) => (
                  <motion.div
                    key={ticket._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <GlassCard style={{ padding: '0.8rem', fontSize: '0.8rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <span style={{ fontWeight: 600 }}>{ticket.subject}</span>
                          <span style={{
                            marginRight: '0.5rem',
                            padding: '0.1rem 0.5rem',
                            borderRadius: '10px',
                            fontSize: '0.65rem',
                            background: ticket.status === 'open' ? 'rgba(0,206,201,0.15)' : 'rgba(149,165,166,0.15)',
                            color: ticket.status === 'open' ? '#00cec9' : '#95a5a6',
                          }}>
                            {ticket.status === 'open' ? 'باز' : 'بسته'}
                          </span>
                        </div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                          {new Date(ticket.createdAt).toLocaleDateString('fa-IR')}
                        </span>
                      </div>
                      <div style={{ marginTop: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.72rem' }}>
                        {ticket.messages?.length} پیام
                      </div>
                    </GlassCard>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Profile;