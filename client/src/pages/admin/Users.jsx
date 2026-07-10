import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import api from '../../hooks/useApi';
import { LangContext } from '../../context/LangContext';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const { t } = useContext(LangContext);

  useEffect(() => { api.get('/admin/users').then(res => setUsers(res.data)); }, []);

  const toggleRole = async (id, currentRole) => {
    await api.put(`/admin/users/${id}`, { role: currentRole === 'admin' ? 'customer' : 'admin' });
    api.get('/admin/users').then(res => setUsers(res.data));
  };

  const deleteUser = async (id) => {
    if (confirm('حذف کاربر؟')) {
      await api.delete(`/admin/users/${id}`);
      api.get('/admin/users').then(res => setUsers(res.data));
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.2rem' }}>👥 {t('users')}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {users.map((user, i) => (
          <motion.div key={user._id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)', borderRadius: '12px', fontSize: '0.82rem' }}
            whileHover={{ border: '1px solid rgba(108,92,231,0.3)' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'var(--gradient-1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.9rem' }}>
                {user.name?.charAt(0)}
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>{user.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{user.email}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.7rem', background: user.role === 'admin' ? 'rgba(0,206,201,0.15)' : 'rgba(108,92,231,0.15)', color: user.role === 'admin' ? '#00cec9' : '#6c5ce7' }}>
                {user.role === 'admin' ? 'ادمین' : 'کاربر'}
              </span>
              <motion.button onClick={() => toggleRole(user._id, user.role)}
                style={{ padding: '0.3rem 0.6rem', borderRadius: '8px', fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'var(--text-secondary)', cursor: 'pointer' }}
                whileHover={{ scale: 1.05, color: 'white' }}>🔄</motion.button>
              <motion.button onClick={() => deleteUser(user._id)}
                style={{ padding: '0.3rem 0.6rem', borderRadius: '8px', fontSize: '0.7rem', background: 'rgba(231,76,60,0.1)', border: '1px solid rgba(231,76,60,0.2)', color: '#e74c3c', cursor: 'pointer' }}
                whileHover={{ scale: 1.05 }}>🗑️</motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AdminUsers;