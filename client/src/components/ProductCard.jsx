import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';
import { LangContext } from '../context/LangContext';
import GlassCard from './Layout/GlassCard';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);
  const { t } = useContext(LangContext);

  return (
    <motion.div whileHover={{ y: -5 }} transition={{ duration: 0.3 }}>
      <GlassCard style={{ 
        padding: '0.8rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        height: '100%',
      }}>
        <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <motion.div
            style={{
              width: '100%',
              height: 150,
              borderRadius: '12px',
              background: product.images?.[0] 
                ? `url(${product.images[0]}) center/cover` 
                : 'var(--gradient-1)',
              overflow: 'hidden',
            }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            {!product.images?.[0] && (
              <div style={{ 
                width: '100%', height: '100%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2rem', color: 'white', opacity: 0.5 
              }}>
                📦
              </div>
            )}
          </motion.div>
          <h4 style={{ 
            fontSize: '0.82rem', 
            fontWeight: 600, 
            marginTop: '0.3rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {product.title}
          </h4>
        </Link>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ 
            fontWeight: 700, 
            color: 'var(--primary-light)', 
            fontSize: '0.82rem' 
          }}>
            {product.price?.toLocaleString()} تومان
          </span>
          <motion.button
            onClick={() => addToCart(product)}
            style={{
              padding: '0.35rem 0.7rem',
              borderRadius: '8px',
              fontSize: '0.7rem',
              fontWeight: 600,
              background: 'var(--gradient-1)',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t('add_to_cart')}
          </motion.button>
        </div>
      </GlassCard>
    </motion.div>
  );
};

export default ProductCard;