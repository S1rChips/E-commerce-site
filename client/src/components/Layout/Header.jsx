import { useContext, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LangContext } from '../../context/LangContext';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import api from '../../hooks/useApi';

const Header = () => {
  const { t, lang, changeLang } = useContext(LangContext);
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);
  const location = useLocation();
  const [headerData, setHeaderData] = useState({ logo: '', headerLinks: [] });
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    api.get('/settings').then(res => setHeaderData(res.data));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // بستن منوها با تغییر مسیر
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
    setIsCartOpen(false);
  }, [location]);

  const navLinks = [
    ...(headerData.headerLinks || []).map(link => ({ title: link.title, url: link.url })),
    { title: t('shop'), url: '/shop' },
    { title: t('about'), url: '/about' },
    { title: t('contact'), url: '/contact' },
  ];

  // Animation variants
  const headerVariants = {
    top: {
      background: 'rgba(10, 10, 26, 0.3)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 0 0 rgba(0,0,0,0)',
      padding: '1rem 0',
    },
    scrolled: {
      background: 'rgba(10, 10, 26, 0.8)',
      backdropFilter: 'blur(30px)',
      boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
      padding: '0.6rem 0',
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, type: 'spring', stiffness: 100 },
    }),
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, height: 0, transition: { duration: 0.3 } },
    open: { opacity: 1, height: 'auto', transition: { duration: 0.3 } },
  };

  return (
    <>
      <motion.header
        variants={headerVariants}
        animate={isScrolled ? 'scrolled' : 'top'}
        transition={{ duration: 0.4 }}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          borderBottom: isScrolled ? '1px solid rgba(108,92,231,0.2)' : '1px solid transparent',
        }}
      >
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: 1300,
          margin: '0 auto',
          padding: '0 2rem',
        }}>
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
              <motion.div
                style={{
                  width: 45,
                  height: 45,
                  borderRadius: '14px',
                  background: 'var(--gradient-1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  boxShadow: '0 8px 25px rgba(108,92,231,0.4)',
                }}
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
              >
                <span style={{ color: 'white', fontWeight: 900 }}>G</span>
              </motion.div>
              {headerData.logo ? (
                <motion.img
                  src={headerData.logo}
                  alt="logo"
                  style={{ height: 40 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              ) : (
                <motion.span
                  className="gradient-text"
                  style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.5px' }}
                >
                  {headerData.siteName || 'Glass Store'}
                </motion.span>
              )}
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '0.3rem' }} className="desktop-nav">
              {navLinks.map((link, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={linkVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <Link
                    to={link.url}
                    style={{ textDecoration: 'none' }}
                  >
                    <motion.div
                      style={{
                        padding: '0.6rem 1.2rem',
                        borderRadius: '12px',
                        color: location.pathname === link.url ? 'white' : 'var(--text-secondary)',
                        background: location.pathname === link.url ? 'rgba(108,92,231,0.2)' : 'transparent',
                        fontWeight: 500,
                        fontSize: '0.95rem',
                        position: 'relative',
                        overflow: 'hidden',
                        border: location.pathname === link.url ? '1px solid rgba(108,92,231,0.3)' : '1px solid transparent',
                      }}
                      whileHover={{
                        background: 'rgba(108,92,231,0.15)',
                        color: 'white',
                        scale: 1.05,
                        border: '1px solid rgba(108,92,231,0.3)',
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {link.title}
                      {location.pathname === link.url && (
                        <motion.div
                          layoutId="activeTab"
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: 30,
                            height: 3,
                            borderRadius: '0 0 3px 3px',
                            background: 'var(--gradient-1)',
                          }}
                        />
                      )}
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </nav>

          {/* Right Actions */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {/* Language Switcher */}
            <motion.button
              onClick={() => changeLang(lang === 'fa' ? 'en' : 'fa')}
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '0.5rem 0.8rem',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.85rem',
                backdropFilter: 'blur(10px)',
              }}
              whileHover={{ scale: 1.1, background: 'rgba(108,92,231,0.2)' }}
              whileTap={{ scale: 0.9 }}
            >
              {lang === 'fa' ? '🇬🇧 EN' : '🇮🇷 FA'}
            </motion.button>

            {/* Cart Icon */}
            <motion.div style={{ position: 'relative' }}>
              <Link to="/cart">
                <motion.button
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '12px',
                    padding: '0.5rem 0.8rem',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    backdropFilter: 'blur(10px)',
                    position: 'relative',
                  }}
                  whileHover={{ scale: 1.1, background: 'rgba(108,92,231,0.2)' }}
                  whileTap={{ scale: 0.9 }}
                >
                  🛒
                  {cartItems.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      style={{
                        position: 'absolute',
                        top: -8,
                        right: -8,
                        background: 'var(--accent)',
                        borderRadius: '50%',
                        width: 20,
                        height: 20,
                        fontSize: '0.7rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                      }}
                    >
                      {cartItems.length}
                    </motion.span>
                  )}
                </motion.button>
              </Link>
            </motion.div>

            {/* User Menu */}
            {user ? (
              <motion.div style={{ position: 'relative' }}>
                <motion.button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  style={{
                    background: 'rgba(108,92,231,0.2)',
                    border: '1px solid rgba(108,92,231,0.3)',
                    borderRadius: '12px',
                    padding: '0.5rem 1rem',
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    backdropFilter: 'blur(10px)',
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{user.name}</span>
                  <motion.span
                    animate={{ rotate: isProfileOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    ▼
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        position: 'absolute',
                        top: '120%',
                        right: 0,
                        minWidth: 200,
                        background: 'rgba(20,20,40,0.95)',
                        backdropFilter: 'blur(30px)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '16px',
                        padding: '0.5rem',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                      }}
                    >
                      <Link to="/profile" style={{ textDecoration: 'none' }}>
                        <motion.div
                          style={{
                            padding: '0.7rem 1rem',
                            borderRadius: '10px',
                            color: 'var(--text-secondary)',
                            cursor: 'pointer',
                          }}
                          whileHover={{ background: 'rgba(108,92,231,0.15)', color: 'white' }}
                        >
                          👤 {t('profile')}
                        </motion.div>
                      </Link>
                      <Link to="/tickets" style={{ textDecoration: 'none' }}>
                        <motion.div
                          style={{
                            padding: '0.7rem 1rem',
                            borderRadius: '10px',
                            color: 'var(--text-secondary)',
                            cursor: 'pointer',
                          }}
                          whileHover={{ background: 'rgba(108,92,231,0.15)', color: 'white' }}
                        >
                          🎫 {t('tickets')}
                        </motion.div>
                      </Link>
                      {user.role === 'admin' && (
                        <Link to="/admin" style={{ textDecoration: 'none' }}>
                          <motion.div
                            style={{
                              padding: '0.7rem 1rem',
                              borderRadius: '10px',
                              color: 'var(--text-secondary)',
                              cursor: 'pointer',
                            }}
                            whileHover={{ background: 'rgba(108,92,231,0.15)', color: 'white' }}
                          >
                            ⚙️ {t('admin')}
                          </motion.div>
                        </Link>
                      )}
                      <motion.div
                        onClick={() => { logout(); setIsProfileOpen(false); }}
                        style={{
                          padding: '0.7rem 1rem',
                          borderRadius: '10px',
                          color: '#e74c3c',
                          cursor: 'pointer',
                          marginTop: '0.3rem',
                          borderTop: '1px solid var(--glass-border)',
                        }}
                        whileHover={{ background: 'rgba(231,76,60,0.15)' }}
                      >
                        🚪 {t('logout')}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <Link to="/login">
                <motion.button
                  className="btn"
                  style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t('login')}
                </motion.button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="mobile-menu-btn"
              style={{
                display: 'none',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '0.5rem',
                color: 'white',
                cursor: 'pointer',
                fontSize: '1.5rem',
              }}
              whileTap={{ scale: 0.9 }}
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              style={{
                overflow: 'hidden',
                background: 'rgba(10,10,26,0.95)',
                backdropFilter: 'blur(30px)',
                borderTop: '1px solid var(--glass-border)',
              }}
            >
              <div className="container" style={{ padding: '1rem 2rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                {navLinks.map((link, i) => (
                  <Link key={i} to={link.url} style={{ textDecoration: 'none' }}>
                    <motion.div
                      style={{
                        padding: '1rem',
                        borderRadius: '12px',
                        color: location.pathname === link.url ? 'white' : 'var(--text-secondary)',
                        background: location.pathname === link.url ? 'rgba(108,92,231,0.2)' : 'transparent',
                        fontWeight: 500,
                      }}
                      whileHover={{ background: 'rgba(108,92,231,0.15)', color: 'white' }}
                    >
                      {link.title}
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Menu Styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default Header;