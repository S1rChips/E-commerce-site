import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LangContext } from '../context/LangContext';
import GlassCard from '../components/Layout/GlassCard';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const { t, lang } = useContext(LangContext);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const validate = () => {
    if (!form.name.trim()) return 'نام الزامی است';
    if (!form.email.trim()) return 'ایمیل الزامی است';
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'ایمیل نامعتبر است';
    if (form.password.length < 6) return 'رمز عبور حداقل ۶ کاراکتر باشد';
    if (form.password !== form.confirmPassword) return 'رمز عبور مطابقت ندارد';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password, form.phone);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ثبت‌نام');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{ 
        minHeight: '80vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '2rem 1rem'
      }}
    >
      <GlassCard style={{ 
        width: '100%', 
        maxWidth: 480,
        padding: '2rem',
      }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ textAlign: 'center', marginBottom: '2rem' }}
        >
          <motion.div
            style={{
              width: 60,
              height: 60,
              borderRadius: '16px',
              background: 'var(--gradient-1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              fontSize: '1.5rem',
              boxShadow: '0 10px 30px rgba(108,92,231,0.3)',
            }}
            whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            ✨
          </motion.div>
          <h2 className="gradient-text" style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: '0.3rem' }}>
            {t('register')}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            ایجاد حساب کاربری جدید
          </p>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            style={{
              padding: '0.7rem 1rem',
              borderRadius: '10px',
              background: 'rgba(231,76,60,0.1)',
              border: '1px solid rgba(231,76,60,0.3)',
              color: '#e74c3c',
              fontSize: '0.8rem',
              marginBottom: '1rem',
              textAlign: 'center',
            }}
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Name */}
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>
                نام و نام خانوادگی *
              </label>
              <motion.div
                whileFocus={{ scale: 1.01 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  transition: 'border 0.3s',
                }}
              >
                <span style={{ padding: '0 0.8rem', fontSize: '1.1rem', opacity: 0.6 }}>👤</span>
                <input
                  type="text"
                  placeholder="نام خود را وارد کنید"
                  value={form.name}
                  onChange={e => handleChange('name', e.target.value)}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    padding: '0.7rem 0',
                    fontSize: '0.85rem',
                    color: 'white',
                    outline: 'none',
                    margin: 0,
                  }}
                />
              </motion.div>
            </div>

            {/* Email */}
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>
                ایمیل *
              </label>
              <motion.div
                whileFocus={{ scale: 1.01 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                <span style={{ padding: '0 0.8rem', fontSize: '1.1rem', opacity: 0.6 }}>📧</span>
                <input
                  type="email"
                  placeholder="example@email.com"
                  value={form.email}
                  onChange={e => handleChange('email', e.target.value)}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    padding: '0.7rem 0',
                    fontSize: '0.85rem',
                    color: 'white',
                    outline: 'none',
                    margin: 0,
                  }}
                />
              </motion.div>
            </div>

            {/* Phone */}
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>
                شماره تماس (اختیاری)
              </label>
              <motion.div
                whileFocus={{ scale: 1.01 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                <span style={{ padding: '0 0.8rem', fontSize: '1.1rem', opacity: 0.6 }}>📱</span>
                <input
                  type="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  value={form.phone}
                  onChange={e => handleChange('phone', e.target.value)}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    padding: '0.7rem 0',
                    fontSize: '0.85rem',
                    color: 'white',
                    outline: 'none',
                    margin: 0,
                  }}
                />
              </motion.div>
            </div>

            {/* Password */}
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>
                رمز عبور *
              </label>
              <motion.div
                whileFocus={{ scale: 1.01 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                <span style={{ padding: '0 0.8rem', fontSize: '1.1rem', opacity: 0.6 }}>🔒</span>
                <input
                  type="password"
                  placeholder="حداقل ۶ کاراکتر"
                  value={form.password}
                  onChange={e => handleChange('password', e.target.value)}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    padding: '0.7rem 0',
                    fontSize: '0.85rem',
                    color: 'white',
                    outline: 'none',
                    margin: 0,
                  }}
                />
              </motion.div>
            </div>

            {/* Confirm Password */}
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.3rem', display: 'block' }}>
                تکرار رمز عبور *
              </label>
              <motion.div
                whileFocus={{ scale: 1.01 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  overflow: 'hidden',
                }}
              >
                <span style={{ padding: '0 0.8rem', fontSize: '1.1rem', opacity: 0.6 }}>🔒</span>
                <input
                  type="password"
                  placeholder="رمز عبور را تکرار کنید"
                  value={form.confirmPassword}
                  onChange={e => handleChange('confirmPassword', e.target.value)}
                  style={{
                    flex: 1,
                    border: 'none',
                    background: 'transparent',
                    padding: '0.7rem 0',
                    fontSize: '0.85rem',
                    color: 'white',
                    outline: 'none',
                    margin: 0,
                  }}
                />
              </motion.div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              className="btn"
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.8rem',
                fontSize: '0.95rem',
                fontWeight: 700,
                marginTop: '0.5rem',
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer',
              }}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              {loading ? (
                <motion.span
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ⏳ در حال ثبت‌نام...
                </motion.span>
              ) : (
                '🚀 ثبت‌نام'
              )}
            </motion.button>
          </div>
        </motion.form>

        {/* Divider */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          margin: '1.5rem 0',
          opacity: 0.5,
        }}>
          <div style={{ flex: 1, height: 1, background: 'var(--glass-border)' }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>یا</span>
          <div style={{ flex: 1, height: 1, background: 'var(--glass-border)' }} />
        </div>

        {/* Login Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ textAlign: 'center' }}
        >
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            قبلاً ثبت‌نام کرده‌اید؟{' '}
            <Link to="/login" style={{ color: 'var(--primary-light)', textDecoration: 'none', fontWeight: 600 }}>
              وارد شوید
            </Link>
          </p>
        </motion.div>

        {/* Terms */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{
            textAlign: 'center',
            fontSize: '0.7rem',
            color: 'var(--text-secondary)',
            marginTop: '1rem',
            opacity: 0.6,
          }}
        >
          با ثبت‌نام، با قوانین و شرایط استفاده از سایت موافقت می‌کنید.
        </motion.p>
      </GlassCard>
    </motion.div>
  );
};

export default Register;