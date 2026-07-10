import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LangContext } from '../../context/LangContext';
import api from '../../hooks/useApi';

const Footer = () => {
  const { t } = useContext(LangContext);
  const [footerData, setFooterData] = useState({
    footerText: '',
    footerLinks: [],
    siteName: '',
    contactInfo: {},
  });

  useEffect(() => {
    api.get('/settings').then(res => setFooterData(res.data));
  }, []);

  const socialLinks = [
    { icon: '📱', name: 'Telegram', url: '#' },
    { icon: '📷', name: 'Instagram', url: '#' },
    { icon: '🐦', name: 'Twitter', url: '#' },
    { icon: '💬', name: 'WhatsApp', url: '#' },
  ];

  const quickLinks = [
    { title: t('home'), url: '/' },
    { title: t('shop'), url: '/shop' },
    { title: t('about'), url: '/about' },
    { title: t('contact'), url: '/contact' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80 } },
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{
        marginTop: '6rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top Gradient Line */}
      <div style={{
        height: 2,
        background: 'var(--gradient-1)',
        opacity: 0.5,
      }} />

      {/* Glow Effect */}
      <div style={{
        position: 'absolute',
        top: -100,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '80%',
        height: 200,
        background: 'radial-gradient(ellipse, rgba(108,92,231,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        background: 'rgba(10,10,26,0.8)',
        backdropFilter: 'blur(30px)',
        borderTop: '1px solid var(--glass-border)',
        padding: '4rem 0 2rem',
      }}>
        <div className="container" style={{ maxWidth: 1300, margin: '0 auto', padding: '0 2rem' }}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '3rem',
              marginBottom: '3rem',
            }}
          >
            {/* About Section */}
            <motion.div variants={itemVariants}>
              <motion.div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  marginBottom: '1.5rem',
                }}
              >
                <motion.div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: '14px',
                    background: 'var(--gradient-1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    boxShadow: '0 8px 25px rgba(108,92,231,0.4)',
                  }}
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                >
                  <span style={{ color: 'white', fontWeight: 900 }}>G</span>
                </motion.div>
                <h3 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 900 }}>
                  {footerData.siteName || 'Glass Store'}
                </h3>
              </motion.div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 2, fontSize: '0.95rem' }}>
                {footerData.footerText || 'فروشگاه مدرن با طراحی شیشه‌ای و تجربه کاربری بی‌نظیر. بهترین محصولات با بهترین کیفیت.'}
              </p>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 style={{ marginBottom: '1.5rem', fontWeight: 700, fontSize: '1.1rem' }}>
                دسترسی سریع
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {quickLinks.map((link, i) => (
                  <motion.div key={i} whileHover={{ x: 5 }}>
                    <Link to={link.url} style={{ textDecoration: 'none' }}>
                      <motion.span
                        style={{
                          color: 'var(--text-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          transition: 'color 0.3s',
                        }}
                        whileHover={{ color: 'var(--primary-light)' }}
                      >
                        <span style={{ color: 'var(--primary-light)' }}>→</span>
                        {link.title}
                      </motion.span>
                    </Link>
                  </motion.div>
                ))}
                {footerData.footerLinks?.map((link, i) => (
                  <motion.div key={`custom-${i}`} whileHover={{ x: 5 }}>
                    <Link to={link.url} style={{ textDecoration: 'none' }}>
                      <motion.span
                        style={{
                          color: 'var(--text-secondary)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                        }}
                        whileHover={{ color: 'var(--primary-light)' }}
                      >
                        <span style={{ color: 'var(--primary-light)' }}>→</span>
                        {link.title}
                      </motion.span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <h4 style={{ marginBottom: '1.5rem', fontWeight: 700, fontSize: '1.1rem' }}>
                ارتباط با ما
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {footerData.contactInfo?.address && (
                  <motion.div
                    style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-secondary)' }}
                    whileHover={{ x: 5 }}
                  >
                    <span>📍</span>
                    <span>{footerData.contactInfo.address}</span>
                  </motion.div>
                )}
                {footerData.contactInfo?.phone && (
                  <motion.div
                    style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-secondary)' }}
                    whileHover={{ x: 5 }}
                  >
                    <span>📞</span>
                    <span>{footerData.contactInfo.phone}</span>
                  </motion.div>
                )}
                {footerData.contactInfo?.email && (
                  <motion.div
                    style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-secondary)' }}
                    whileHover={{ x: 5 }}
                  >
                    <span>✉️</span>
                    <span>{footerData.contactInfo.email}</span>
                  </motion.div>
                )}
              </div>

              {/* Social Links */}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: 45,
                      height: 45,
                      borderRadius: '12px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid var(--glass-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                      textDecoration: 'none',
                      backdropFilter: 'blur(10px)',
                    }}
                    whileHover={{
                      scale: 1.15,
                      background: 'rgba(108,92,231,0.2)',
                      border: '1px solid rgba(108,92,231,0.4)',
                      rotate: [0, -5, 5, 0],
                    }}
                    whileTap={{ scale: 0.9 }}
                    title={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Divider */}
          <div style={{
            height: 1,
            background: 'linear-gradient(90deg, transparent, var(--glass-border), transparent)',
            margin: '2rem 0',
          }} />

          {/* Bottom Bar */}
          <motion.div
            variants={itemVariants}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              color: 'var(--text-secondary)',
              fontSize: '0.9rem',
            }}
          >
            <motion.p whileHover={{ color: 'var(--primary-light)' }}>
              © {new Date().getFullYear()} {footerData.siteName || 'Glass Store'}. تمامی حقوق محفوظ است.
            </motion.p>
            <motion.div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <motion.span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  padding: '0.4rem 1rem',
                  borderRadius: '50px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--glass-border)',
                }}
                whileHover={{ background: 'rgba(108,92,231,0.15)', border: '1px solid rgba(108,92,231,0.3)' }}
              >
                ساخته شده با ❤️
              </motion.span>
              <motion.span
                className="gradient-text"
                style={{ fontWeight: 700 }}
                animate={{ opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                React + Node.js
              </motion.span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;