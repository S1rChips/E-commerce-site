import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../hooks/useApi';
import { ThemeContext } from '../../context/ThemeContext';
import GlassCard from '../../components/Layout/GlassCard';
import { LangContext } from '../../context/LangContext';

const AdminSettings = () => {
  const [settings, setSettings] = useState({});
  const [activeTab, setActiveTab] = useState('homepage');
  const { setTheme } = useContext(ThemeContext);
  const { t } = useContext(LangContext);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get('/settings').then(res => setSettings(res.data || {}));
  }, []);

  const handleSave = async () => {
    try {
      await api.put('/settings', settings);
      if (settings.theme) setTheme(settings.theme);
      setMessage('✅ تنظیمات با موفقیت ذخیره شد');
      setTimeout(() => setMessage(''), 3000);
    } catch {
      setMessage('❌ خطا در ذخیره تنظیمات');
    }
  };

  const handleHomePageChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleFeatureChange = (index, field, value) => {
    const features = [...(settings.features || [])];
    features[index] = { ...features[index], [field]: value };
    setSettings(prev => ({ ...prev, features }));
  };

  const handleStatChange = (index, field, value) => {
    const stats = [...(settings.stats || [])];
    stats[index] = { ...stats[index], [field]: value };
    setSettings(prev => ({ ...prev, stats }));
  };

  const addFeature = () => {
    setSettings(prev => ({
      ...prev,
      features: [...(prev.features || []), { icon: '⭐', title: '', desc: '' }]
    }));
  };

  const addStat = () => {
    setSettings(prev => ({
      ...prev,
      stats: [...(prev.stats || []), { number: '', label: '' }]
    }));
  };

  const tabs = [
    { id: 'homepage', label: '🏠 صفحه اصلی' },
    { id: 'general', label: '⚙️ عمومی' },
    { id: 'theme', label: '🎨 طراحی و تم' },
    { id: 'payment', label: '💳 درگاه پرداخت' },
    { id: 'headerFooter', label: '📋 هدر و فوتر' },
    { id: 'contact', label: '📞 تماس با ما' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 className="gradient-text">{t('settings')}</h2>
        <motion.button 
          className="btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
        >
          💾 {t('save')}
        </motion.button>
      </div>

      {message && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          style={{ 
            padding: '1rem', 
            marginBottom: '1rem',
            background: message.includes('✅') ? 'rgba(0,206,201,0.2)' : 'rgba(231,76,60,0.2)',
            borderRadius: '12px',
            textAlign: 'center'
          }}
        >
          {message}
        </motion.div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {tabs.map(tab => (
          <motion.button
            key={tab.id}
            className={`btn ${activeTab === tab.id ? '' : 'btn-secondary'}`}
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* صفحه اصلی */}
        {activeTab === 'homepage' && (
        <motion.div key="homepage" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>

            {/* Hero Section */}
            <div style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)', borderRadius: '14px', padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>🎯 بخش Hero</h4>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={settings.heroEnabled !== false} onChange={e => updateNested('heroEnabled', e.target.checked)} style={{ width: 'auto', margin: 0 }} />
                فعال
                </label>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.6rem' }}>
                <div>
                <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>عنوان اصلی</label>
                <input value={settings.heroTitle || ''} onChange={e => updateNested('heroTitle', e.target.value)} style={{ fontSize: '0.78rem', padding: '0.4rem' }} placeholder="عنوان" />
                </div>
                <div>
                <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>زیرعنوان</label>
                <input value={settings.heroSubtitle || ''} onChange={e => updateNested('heroSubtitle', e.target.value)} style={{ fontSize: '0.78rem', padding: '0.4rem' }} placeholder="زیرعنوان" />
                </div>
                <div>
                <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>متن دکمه</label>
                <input value={settings.heroButtonText || ''} onChange={e => updateNested('heroButtonText', e.target.value)} style={{ fontSize: '0.78rem', padding: '0.4rem' }} placeholder="متن دکمه" />
                </div>
            </div>
            </div>

            {/* Features Section */}
            <div style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)', borderRadius: '14px', padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>✨ ویژگی‌ها</h4>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={settings.featuresEnabled !== false} onChange={e => updateNested('featuresEnabled', e.target.checked)} style={{ width: 'auto', margin: 0 }} />
                فعال
                </label>
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
                <label style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>عنوان بخش</label>
                <input value={settings.featuresTitle || ''} onChange={e => updateNested('featuresTitle', e.target.value)} style={{ fontSize: '0.78rem', padding: '0.4rem' }} placeholder="عنوان" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {(settings.features || []).map((f, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                    <input value={f.icon} onChange={e => { const arr = [...(settings.features || [])]; arr[i] = {...arr[i], icon: e.target.value}; updateNested('features', arr); }} style={{ width: 50, fontSize: '0.78rem', padding: '0.4rem', margin: 0 }} placeholder="🎯" />
                    <input value={f.title} onChange={e => { const arr = [...(settings.features || [])]; arr[i] = {...arr[i], title: e.target.value}; updateNested('features', arr); }} style={{ flex: 1, fontSize: '0.78rem', padding: '0.4rem', margin: 0 }} placeholder="عنوان" />
                    <input value={f.desc} onChange={e => { const arr = [...(settings.features || [])]; arr[i] = {...arr[i], desc: e.target.value}; updateNested('features', arr); }} style={{ flex: 2, fontSize: '0.78rem', padding: '0.4rem', margin: 0 }} placeholder="توضیحات" />
                    <motion.button
                    onClick={() => { const arr = [...(settings.features || [])]; arr.splice(i, 1); updateNested('features', arr); }}
                    style={{ padding: '0.3rem 0.5rem', borderRadius: '6px', fontSize: '0.7rem', background: 'rgba(231,76,60,0.15)', border: '1px solid rgba(231,76,60,0.3)', color: '#e74c3c', cursor: 'pointer' }}
                    >✕</motion.button>
                </div>
                ))}
                <motion.button
                onClick={() => { const arr = [...(settings.features || []), { icon: '⭐', title: '', desc: '' }]; updateNested('features', arr); }}
                className="btn btn-secondary"
                style={{ padding: '0.3rem 0.8rem', fontSize: '0.7rem', alignSelf: 'flex-start' }}
                >+ افزودن</motion.button>
            </div>
            </div>

            {/* Products Section */}
            <div style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)', borderRadius: '14px', padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>🛍️ محصولات ویژه</h4>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={settings.productsEnabled !== false} onChange={e => updateNested('productsEnabled', e.target.checked)} style={{ width: 'auto', margin: 0 }} />
                فعال
                </label>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.6rem' }}>
                <div>
                <label style={{ fontSize: '0.7rem' }}>عنوان</label>
                <input value={settings.productsTitle || ''} onChange={e => updateNested('productsTitle', e.target.value)} style={{ fontSize: '0.78rem', padding: '0.4rem' }} />
                </div>
                <div>
                <label style={{ fontSize: '0.7rem' }}>تعداد نمایش</label>
                <input type="number" value={settings.productCount || 6} onChange={e => updateNested('productCount', Number(e.target.value))} style={{ fontSize: '0.78rem', padding: '0.4rem' }} />
                </div>
                <div>
                <label style={{ fontSize: '0.7rem' }}>متن دکمه</label>
                <input value={settings.viewAllText || ''} onChange={e => updateNested('viewAllText', e.target.value)} style={{ fontSize: '0.78rem', padding: '0.4rem' }} />
                </div>
            </div>
            </div>

            {/* Stats Section */}
            <div style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)', borderRadius: '14px', padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>📊 آمار</h4>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={settings.statsEnabled !== false} onChange={e => updateNested('statsEnabled', e.target.checked)} style={{ width: 'auto', margin: 0 }} />
                فعال
                </label>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {(settings.stats || []).map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                    <input value={s.number} onChange={e => { const arr = [...(settings.stats || [])]; arr[i] = {...arr[i], number: e.target.value}; updateNested('stats', arr); }} style={{ flex: 1, fontSize: '0.78rem', padding: '0.4rem', margin: 0 }} placeholder="عدد" />
                    <input value={s.label} onChange={e => { const arr = [...(settings.stats || [])]; arr[i] = {...arr[i], label: e.target.value}; updateNested('stats', arr); }} style={{ flex: 2, fontSize: '0.78rem', padding: '0.4rem', margin: 0 }} placeholder="برچسب" />
                    <motion.button
                    onClick={() => { const arr = [...(settings.stats || [])]; arr.splice(i, 1); updateNested('stats', arr); }}
                    style={{ padding: '0.3rem 0.5rem', borderRadius: '6px', fontSize: '0.7rem', background: 'rgba(231,76,60,0.15)', border: '1px solid rgba(231,76,60,0.3)', color: '#e74c3c', cursor: 'pointer' }}
                    >✕</motion.button>
                </div>
                ))}
                <motion.button
                onClick={() => { const arr = [...(settings.stats || []), { number: '', label: '' }]; updateNested('stats', arr); }}
                className="btn btn-secondary"
                style={{ padding: '0.3rem 0.8rem', fontSize: '0.7rem', alignSelf: 'flex-start' }}
                >+ افزودن</motion.button>
            </div>
            </div>
        </motion.div>
        )}

        {/* تنظیمات عمومی */}
        {activeTab === 'general' && (
          <motion.div key="general" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <GlassCard>
              <h3>⚙️ تنظیمات عمومی</h3>
              <label>نام سایت</label>
              <input 
                value={settings.siteName || ''} 
                onChange={e => setSettings(prev => ({ ...prev, siteName: e.target.value }))}
              />
              <label>توضیحات سایت</label>
              <textarea 
                value={settings.siteDescription || ''} 
                onChange={e => setSettings(prev => ({ ...prev, siteDescription: e.target.value }))}
                rows={3}
              />
              <label>درباره ما</label>
              <textarea 
                value={settings.aboutUs || ''} 
                onChange={e => setSettings(prev => ({ ...prev, aboutUs: e.target.value }))}
                rows={6}
                placeholder="متن درباره ما را وارد کنید..."
              />
            </GlassCard>
          </motion.div>
        )}

        {/* تنظیمات تم */}
        {activeTab === 'theme' && (
          <motion.div key="theme" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <GlassCard>
              <h3>🎨 طراحی و تم</h3>
              <label>رنگ اصلی</label>
              <input 
                type="color" 
                value={settings.theme?.primaryColor || '#6c5ce7'} 
                onChange={e => setSettings(prev => ({ ...prev, theme: { ...prev.theme, primaryColor: e.target.value } }))}
              />
              <label>رنگ ثانویه</label>
              <input 
                type="color" 
                value={settings.theme?.secondaryColor || '#00cec9'} 
                onChange={e => setSettings(prev => ({ ...prev, theme: { ...prev.theme, secondaryColor: e.target.value } }))}
              />
              <label>شفافیت (blur)</label>
              <input 
                type="range" min="0" max="30" 
                value={settings.theme?.blur || 20} 
                onChange={e => setSettings(prev => ({ ...prev, theme: { ...prev.theme, blur: Number(e.target.value) } }))}
              />
              <span>{settings.theme?.blur || 20}px</span>
              <label>گردی گوشه‌ها</label>
              <input 
                type="range" min="0" max="50" 
                value={settings.theme?.borderRadius || 24} 
                onChange={e => setSettings(prev => ({ ...prev, theme: { ...prev.theme, borderRadius: Number(e.target.value) } }))}
              />
              <span>{settings.theme?.borderRadius || 24}px</span>
              <label>رنگ پس‌زمینه</label>
              <input 
                type="color" 
                value={settings.theme?.bgColor || '#0a0a1a'} 
                onChange={e => setSettings(prev => ({ ...prev, theme: { ...prev.theme, bgColor: e.target.value } }))}
              />
              <label>
                <input 
                  type="checkbox" 
                  checked={settings.theme?.darkMode || false} 
                  onChange={e => setSettings(prev => ({ ...prev, theme: { ...prev.theme, darkMode: e.target.checked } }))}
                />
                حالت تاریک
              </label>
            </GlassCard>
          </motion.div>
        )}

        {/* تنظیمات پرداخت */}
        {activeTab === 'payment' && (
          <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <GlassCard>
              <h3>💳 زرین‌پال</h3>
              <label>
                <input 
                  type="checkbox" 
                  checked={settings.paymentGateways?.zarinpal?.enabled || false}
                  onChange={e => setSettings(prev => ({
                    ...prev,
                    paymentGateways: {
                      ...prev.paymentGateways,
                      zarinpal: { ...prev.paymentGateways?.zarinpal, enabled: e.target.checked }
                    }
                  }))}
                />
                فعال
              </label>
              <label>مرچنت آیدی</label>
              <input 
                value={settings.paymentGateways?.zarinpal?.merchantId || ''}
                onChange={e => setSettings(prev => ({
                  ...prev,
                  paymentGateways: {
                    ...prev.paymentGateways,
                    zarinpal: { ...prev.paymentGateways?.zarinpal, merchantId: e.target.value }
                  }
                }))}
                placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
              />
              <label>
                <input 
                  type="checkbox"
                  checked={settings.paymentGateways?.zarinpal?.sandbox || false}
                  onChange={e => setSettings(prev => ({
                    ...prev,
                    paymentGateways: {
                      ...prev.paymentGateways,
                      zarinpal: { ...prev.paymentGateways?.zarinpal, sandbox: e.target.checked }
                    }
                  }))}
                />
                Sandbox
              </label>

              <hr style={{ margin: '2rem 0', borderColor: 'var(--glass-border)' }} />

              <h3>🅿️ پی‌پال</h3>
              <label>
                <input 
                  type="checkbox"
                  checked={settings.paymentGateways?.paypal?.enabled || false}
                  onChange={e => setSettings(prev => ({
                    ...prev,
                    paymentGateways: {
                      ...prev.paymentGateways,
                      paypal: { ...prev.paymentGateways?.paypal, enabled: e.target.checked }
                    }
                  }))}
                />
                فعال
              </label>
              <label>Client ID</label>
              <input 
                value={settings.paymentGateways?.paypal?.clientId || ''}
                onChange={e => setSettings(prev => ({
                  ...prev,
                  paymentGateways: {
                    ...prev.paymentGateways,
                    paypal: { ...prev.paymentGateways?.paypal, clientId: e.target.value }
                  }
                }))}
              />
              <label>Client Secret</label>
              <input 
                type="password"
                value={settings.paymentGateways?.paypal?.clientSecret || ''}
                onChange={e => setSettings(prev => ({
                  ...prev,
                  paymentGateways: {
                    ...prev.paymentGateways,
                    paypal: { ...prev.paymentGateways?.paypal, clientSecret: e.target.value }
                  }
                }))}
              />
            </GlassCard>
          </motion.div>
        )}

        {/* هدر و فوتر */}
        {activeTab === 'headerFooter' && (
          <motion.div key="headerFooter" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <GlassCard>
              <h3>📋 هدر</h3>
              {(settings.headerLinks || []).map((link, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1rem', margin: '0.5rem 0' }}>
                  <input 
                    value={link.title} 
                    onChange={e => {
                      const links = [...settings.headerLinks];
                      links[idx].title = e.target.value;
                      setSettings(prev => ({ ...prev, headerLinks: links }));
                    }}
                    placeholder="عنوان لینک"
                  />
                  <input 
                    value={link.url} 
                    onChange={e => {
                      const links = [...settings.headerLinks];
                      links[idx].url = e.target.value;
                      setSettings(prev => ({ ...prev, headerLinks: links }));
                    }}
                    placeholder="آدرس"
                  />
                </div>
              ))}
              <button className="btn btn-secondary" onClick={() => setSettings(prev => ({
                ...prev,
                headerLinks: [...(prev.headerLinks || []), { title: '', url: '' }]
              }))}>+ افزودن لینک</button>
            </GlassCard>

            <GlassCard style={{ marginTop: '1.5rem' }}>
              <h3>📋 فوتر</h3>
              <label>متن فوتر</label>
              <textarea 
                value={settings.footerText || ''} 
                onChange={e => setSettings(prev => ({ ...prev, footerText: e.target.value }))}
                rows={3}
              />
              {(settings.footerLinks || []).map((link, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1rem', margin: '0.5rem 0' }}>
                  <input 
                    value={link.title} 
                    onChange={e => {
                      const links = [...settings.footerLinks];
                      links[idx].title = e.target.value;
                      setSettings(prev => ({ ...prev, footerLinks: links }));
                    }}
                  />
                  <input 
                    value={link.url} 
                    onChange={e => {
                      const links = [...settings.footerLinks];
                      links[idx].url = e.target.value;
                      setSettings(prev => ({ ...prev, footerLinks: links }));
                    }}
                  />
                </div>
              ))}
              <button className="btn btn-secondary" onClick={() => setSettings(prev => ({
                ...prev,
                footerLinks: [...(prev.footerLinks || []), { title: '', url: '' }]
              }))}>+ افزودن لینک فوتر</button>
            </GlassCard>
          </motion.div>
        )}

        {/* تماس با ما */}
        {activeTab === 'contact' && (
          <motion.div key="contact" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <GlassCard>
              <h3>📞 اطلاعات تماس</h3>
              <label>آدرس</label>
              <input 
                value={settings.contactInfo?.address || ''} 
                onChange={e => setSettings(prev => ({ ...prev, contactInfo: { ...prev.contactInfo, address: e.target.value } }))}
              />
              <label>تلفن</label>
              <input 
                value={settings.contactInfo?.phone || ''} 
                onChange={e => setSettings(prev => ({ ...prev, contactInfo: { ...prev.contactInfo, phone: e.target.value } }))}
              />
              <label>ایمیل</label>
              <input 
                value={settings.contactInfo?.email || ''} 
                onChange={e => setSettings(prev => ({ ...prev, contactInfo: { ...prev.contactInfo, email: e.target.value } }))}
              />
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default AdminSettings;