import { useEffect, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import api from '../../hooks/useApi';
import { LangContext } from '../../context/LangContext';

const StatCard = ({ title, value, icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, type: 'spring' }}
    style={{
      background: 'rgba(255,255,255,0.02)',
      backdropFilter: 'blur(20px)',
      border: '1px solid var(--glass-border)',
      borderRadius: '16px',
      padding: '1.2rem',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      cursor: 'default',
    }}
    whileHover={{ scale: 1.02, border: `1px solid ${color}40`, background: `${color}10` }}
  >
    <motion.div
      style={{
        width: 50,
        height: 50,
        borderRadius: '14px',
        background: `${color}20`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
      }}
      whileHover={{ rotate: [0, -5, 5, 0] }}
      transition={{ duration: 0.4 }}
    >
      {icon}
    </motion.div>
    <div>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', fontWeight: 500 }}>
        {title}
      </div>
      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white' }}>
        {value?.toLocaleString?.() || value}
      </div>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({ revenue: 0, ordersCount: 0, usersCount: 0, productsCount: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const { t } = useContext(LangContext);

  useEffect(() => {
    api.get('/admin/stats').then(res => setStats(res.data));
    api.get('/admin/orders').then(res => setRecentOrders(res.data.slice(0, 5)));
  }, []);

  const statsData = [
    { title: '💰 درآمد کل', value: `${stats.revenue?.toLocaleString() || 0} تومان`, icon: '💎', color: '#00cec9', delay: 0 },
    { title: '🛒 سفارشات', value: stats.ordersCount, icon: '📦', color: '#6c5ce7', delay: 0.1 },
    { title: '👥 کاربران', value: stats.usersCount, icon: '👤', color: '#fd79a8', delay: 0.2 },
    { title: '🏷️ محصولات', value: stats.productsCount, icon: '📋', color: '#fdcb6e', delay: 0.3 },
  ];

  const statusColors = {
    pending: { bg: 'rgba(253,203,110,0.15)', color: '#fdcb6e', text: 'در انتظار' },
    paid: { bg: 'rgba(0,206,201,0.15)', color: '#00cec9', text: 'پرداخت شده' },
    failed: { bg: 'rgba(231,76,60,0.15)', color: '#e74c3c', text: 'ناموفق' },
    refunded: { bg: 'rgba(149,165,166,0.15)', color: '#95a5a6', text: 'مرجوع' },
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.h2
        className="gradient-text"
        style={{ fontSize: '1.6rem', marginBottom: '1.5rem', fontWeight: 800 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        📊 {t('dashboard')}
      </motion.h2>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem',
      }}>
        {statsData.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{
          background: 'rgba(255,255,255,0.02)',
          backdropFilter: 'blur(20px)',
          border: '1px solid var(--glass-border)',
          borderRadius: '16px',
          padding: '1.5rem',
        }}
      >
        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 700 }}>
          🕐 سفارشات اخیر
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {recentOrders.map((order, i) => {
            const status = statusColors[order.status] || statusColors.pending;
            return (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.7rem 1rem',
                  background: 'rgba(255,255,255,0.01)',
                  borderRadius: '10px',
                  border: '1px solid transparent',
                  fontSize: '0.82rem',
                }}
                whileHover={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}
              >
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.7rem' }}>
                    {new Date(order.createdAt).toLocaleDateString('fa-IR')}
                  </span>
                  <span style={{ fontWeight: 600 }}>
                    {order.user?.name || 'کاربر'}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: 'var(--primary-light)' }}>
                    {order.totalAmount?.toLocaleString()} تومان
                  </span>
                  <span style={{
                    padding: '0.2rem 0.6rem',
                    borderRadius: '20px',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    background: status.bg,
                    color: status.color,
                  }}>
                    {status.text}
                  </span>
                </div>
              </motion.div>
            );
          })}
          {recentOrders.length === 0 && (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>
              سفارشی ثبت نشده است
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;