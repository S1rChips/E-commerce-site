import { Outlet, Link, useLocation } from 'react-router-dom';
import { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LangContext } from '../../context/LangContext';
import { AuthContext } from '../../context/AuthContext';

const AdminLayout = () => {
  const { t } = useContext(LangContext);
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { icon: '📊', label: t('dashboard'), path: '/admin' },
    { icon: '📦', label: t('products'), path: '/admin/products' },
    { icon: '🛒', label: t('orders'), path: '/admin/orders' },
    { icon: '🎫', label: t('tickets'), path: '/admin/tickets' },
    { icon: '👥', label: t('users'), path: '/admin/users' },
    { icon: '⚙️', label: t('settings'), path: '/admin/settings' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)', marginTop: '1rem' }}>
      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 260 : 70 }}
        transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
        style={{
          background: 'rgba(15,15,35,0.6)',
          backdropFilter: 'blur(30px)',
          border: '1px solid var(--glass-border)',
          borderRadius: '20px',
          padding: '1.5rem 0.8rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.3rem',
          position: 'sticky',
          top: 100,
          height: 'fit-content',
          marginLeft: '1rem',
          overflow: 'hidden',
        }}
      >
        {/* Toggle Button */}
        <motion.button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--glass-border)',
            borderRadius: '12px',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '0.5rem',
            marginBottom: '1rem',
            fontSize: '1.2rem',
            alignSelf: 'flex-end',
          }}
          whileHover={{ background: 'rgba(108,92,231,0.2)', color: 'white' }}
          whileTap={{ scale: 0.9 }}
        >
          {sidebarOpen ? '◀' : '▶'}
        </motion.button>

        {/* Admin Info */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                padding: '1rem',
                background: 'rgba(108,92,231,0.1)',
                borderRadius: '14px',
                border: '1px solid rgba(108,92,231,0.2)',
                marginBottom: '1rem',
                textAlign: 'center',
              }}
            >
              <div style={{
                width: 45,
                height: 45,
                borderRadius: '12px',
                background: 'var(--gradient-1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.5rem',
                fontSize: '1.2rem',
                fontWeight: 900,
              }}>
                {user?.name?.charAt(0) || 'A'}
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'white' }}>{user?.name}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>مدیر سیستم</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Menu Items */}
        {menuItems.map((item, i) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={i} to={item.path} style={{ textDecoration: 'none' }}>
              <motion.div
                style={{
                  padding: sidebarOpen ? '0.7rem 1rem' : '0.7rem',
                  borderRadius: '12px',
                  background: isActive ? 'rgba(108,92,231,0.2)' : 'transparent',
                  border: isActive ? '1px solid rgba(108,92,231,0.3)' : '1px solid transparent',
                  color: isActive ? 'white' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: sidebarOpen ? '0.8rem' : '0',
                  justifyContent: sidebarOpen ? 'flex-start' : 'center',
                  fontSize: '0.85rem',
                  fontWeight: isActive ? 600 : 400,
                  transition: 'all 0.3s',
                }}
                whileHover={{
                  background: 'rgba(108,92,231,0.15)',
                  color: 'white',
                  border: '1px solid rgba(108,92,231,0.2)',
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {isActive && sidebarOpen && (
                  <motion.div
                    layoutId="activeAdminTab"
                    style={{
                      width: 4,
                      height: 20,
                      borderRadius: '2px',
                      background: 'var(--gradient-1)',
                      marginRight: 'auto',
                    }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}

        {/* Back to Site */}
        <Link to="/" style={{ textDecoration: 'none', marginTop: 'auto' }}>
          <motion.div
            style={{
              padding: sidebarOpen ? '0.7rem 1rem' : '0.7rem',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: sidebarOpen ? '0.8rem' : '0',
              justifyContent: sidebarOpen ? 'flex-start' : 'center',
              fontSize: '0.85rem',
            }}
            whileHover={{ background: 'rgba(0,206,201,0.15)', color: 'white' }}
          >
            <span>🏠</span>
            {sidebarOpen && <span>بازگشت به سایت</span>}
          </motion.div>
        </Link>
      </motion.aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '0 1.5rem 2rem 1.5rem', overflow: 'auto' }}>
        <Outlet />
      </main>

      {/* Mobile Responsive */}
      <style>{`
        @media (max-width: 768px) {
          aside {
            position: fixed !important;
            left: 0;
            top: 0;
            z-index: 999;
            height: 100vh !important;
            margin-left: 0 !important;
            border-radius: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;