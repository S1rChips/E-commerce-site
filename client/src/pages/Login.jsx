import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LangContext } from '../context/LangContext';
import GlassCard from '../components/Layout/GlassCard';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const { t } = useContext(LangContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('ایمیل و رمز عبور الزامی است');
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ورود');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}
    >
      <GlassCard style={{ width: '100%', maxWidth: 420, padding: '2rem' }}>
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <motion.div
            style={{ width: 60, height: 60, borderRadius: '16px', background: 'var(--gradient-1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem', fontSize: '1.5rem', boxShadow: '0 10px 30px rgba(108,92,231,0.3)' }}
            whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
          >🔑</motion.div>
          <h2 className="gradient-text" style={{ fontSize: '1.6rem', fontWeight: 900 }}>{t('login')}</h2>
        </motion.div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ padding: '0.7rem', borderRadius: '10px', background: 'rgba(231,76,60,0.1)', border: '1px solid rgba(231,76,60,0.3)', color: '#e74c3c', fontSize: '0.8rem', marginBottom: '1rem', textAlign: 'center' }}>
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>ایمیل</label>
              <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', overflow: 'hidden' }}>
                <span style={{ padding: '0 0.8rem', fontSize: '1.1rem', opacity: 0.6 }}>📧</span>
                <input type="email" placeholder="example@email.com" value={email} onChange={e => { setEmail(e.target.value); setError(''); }}
                  style={{ flex: 1, border: 'none', background: 'transparent', padding: '0.7rem 0', fontSize: '0.85rem', color: 'white', outline: 'none', margin: 0 }} />
              </div>
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>رمز عبور</label>
              <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', overflow: 'hidden' }}>
                <span style={{ padding: '0 0.8rem', fontSize: '1.1rem', opacity: 0.6 }}>🔒</span>
                <input type="password" placeholder="رمز عبور" value={password} onChange={e => { setPassword(e.target.value); setError(''); }}
                  style={{ flex: 1, border: 'none', background: 'transparent', padding: '0.7rem 0', fontSize: '0.85rem', color: 'white', outline: 'none', margin: 0 }} />
              </div>
            </div>
            <motion.button type="submit" className="btn" disabled={loading}
              style={{ width: '100%', padding: '0.8rem', fontSize: '0.95rem', fontWeight: 700, opacity: loading ? 0.7 : 1 }}
              whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: loading ? 1 : 0.98 }}>
              {loading ? '⏳ در حال ورود...' : '🚀 ورود'}
            </motion.button>
          </div>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0', opacity: 0.5 }}>
          <div style={{ flex: 1, height: 1, background: 'var(--glass-border)' }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>یا</span>
          <div style={{ flex: 1, height: 1, background: 'var(--glass-border)' }} />
        </div>

        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            حساب کاربری ندارید؟{' '}
            <Link to="/register" style={{ color: 'var(--primary-light)', textDecoration: 'none', fontWeight: 600 }}>
              ثبت‌نام کنید
            </Link>
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default Login;