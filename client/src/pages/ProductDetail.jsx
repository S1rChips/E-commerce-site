import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../hooks/useApi';
import GlassCard from '../components/Layout/GlassCard';
import { CartContext } from '../context/CartContext';
import { LangContext } from '../context/LangContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);
  const { t } = useContext(LangContext);

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <GlassCard><p>Loading...</p></GlassCard>;

  return (
    <GlassCard style={{ maxWidth: 800, margin: '2rem auto' }}>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <img
          src={product.images?.[0] || '/placeholder.jpg'}
          alt={product.title}
          style={{ width: 300, borderRadius: 'var(--border-radius)' }}
        />
        <div style={{ flex: 1 }}>
          <h2>{product.title}</h2>
          <p style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
            {product.price} تومان
          </p>
          <p>{product.description}</p>
          <p>موجودی: {product.stock}</p>
          <button className="btn" onClick={() => addToCart(product)}>
            {t('add_to_cart')}
          </button>
        </div>
      </div>
    </GlassCard>
  );
};

export default ProductDetail;