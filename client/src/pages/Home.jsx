import { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import api from '../hooks/useApi';
import GlassCard from '../components/Layout/GlassCard';
import ProductCard from '../components/ProductCard';
import { LangContext } from '../context/LangContext';

const HeroSection = ({ data }) => {
  if (!data?.heroEnabled) return null;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{ marginBottom: '1.5rem' }}
    >
      <GlassCard style={{
        padding: '2rem 1.5rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(108,92,231,0.08), rgba(0,206,201,0.08))',
        border: '1px solid rgba(108,92,231,0.15)',
      }}>
        <motion.h1 
          className="gradient-text"
          style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '0.5rem' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          {data?.heroTitle || 'به فروشگاه مدرن خوش آمدید'}
        </motion.h1>
        
        <motion.p
          style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '1.2rem', maxWidth: 500, margin: '0 auto 1.2rem' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {data?.heroSubtitle || 'تجربه‌ای نوین از خرید آنلاین با طراحی شیشه‌ای و مدرن'}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Link to="/shop">
            <motion.button 
              className="btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ fontSize: '0.9rem', padding: '0.6rem 2rem' }}
            >
              {data?.heroButtonText || 'مشاهده محصولات'}
            </motion.button>
          </Link>
        </motion.div>
      </GlassCard>
    </motion.div>
  );
};

const FeaturesSection = ({ data }) => {
  if (!data?.featuresEnabled) return null;

  const features = data?.features?.length ? data.features : [
    { icon: '🚀', title: 'سرعت بالا', desc: 'تجربه خرید سریع و آسان' },
    { icon: '🔒', title: 'امنیت کامل', desc: 'پرداخت امن با درگاه‌های معتبر' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{ marginBottom: '1.5rem' }}
    >
      <motion.h3 
        className="gradient-text"
        style={{ textAlign: 'center', fontSize: '1.3rem', marginBottom: '1.2rem', fontWeight: 700 }}
      >
        {data?.featuresTitle || 'چرا ما؟'}
      </motion.h3>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
        gap: '0.8rem' 
      }}>
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard style={{ 
              padding: '1.2rem', 
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'default',
            }}>
              <motion.span
                style={{ fontSize: '2rem' }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
              >
                {feature.icon}
              </motion.span>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 600 }}>{feature.title}</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.72rem', lineHeight: 1.5 }}>{feature.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const ProductsSection = ({ data }) => {
  if (!data?.productsEnabled) return null;

  const [products, setProducts] = useState([]);

  useEffect(() => {
    api.get('/products').then(res => setProducts(res.data.slice(0, data?.productCount || 6)));
  }, [data?.productCount]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{ marginBottom: '1.5rem' }}
    >
      <motion.h3 
        className="gradient-text"
        style={{ textAlign: 'center', fontSize: '1.3rem', marginBottom: '1.2rem', fontWeight: 700 }}
      >
        {data?.productsTitle || 'محصولات ویژه'}
      </motion.h3>

      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        gap: '0.8rem' 
      }}>
        {products.map((product, index) => (
          <motion.div
            key={product._id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            style={{ width: 220 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>

      {products.length > 0 && (
        <motion.div 
          style={{ textAlign: 'center', marginTop: '1.2rem' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link to="/shop">
            <button className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.5rem 1.5rem' }}>
              {data?.viewAllText || 'مشاهده همه'}
            </button>
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
};

const StatsSection = ({ data }) => {
  if (!data?.statsEnabled) return null;

  const stats = data?.stats?.length ? data.stats : [
    { number: '۱۰۰۰+', label: 'محصول' },
    { number: '۵۰۰۰+', label: 'مشتری' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{ marginBottom: '1rem' }}
    >
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
        gap: '0.8rem' 
      }}>
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, type: 'spring' }}
          >
            <GlassCard style={{ 
              padding: '1.2rem', 
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(108,92,231,0.06), rgba(0,206,201,0.06))',
            }}>
              <motion.div
                className="gradient-text"
                style={{ fontSize: '1.6rem', fontWeight: 900 }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {stat.number}
              </motion.div>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.2rem', fontSize: '0.75rem' }}>{stat.label}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const Home = () => {
  const [pageData, setPageData] = useState({});
  const { t } = useContext(LangContext);

  useEffect(() => {
    api.get('/settings').then(res => setPageData(res.data || {}));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ maxWidth: 1200, margin: '0 auto', padding: '1rem' }}
    >
      <HeroSection data={pageData} />
      <FeaturesSection data={pageData} />
      <ProductsSection data={pageData} />
      <StatsSection data={pageData} />
    </motion.div>
  );
};

export default Home;