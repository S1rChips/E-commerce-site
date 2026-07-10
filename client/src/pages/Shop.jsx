import { useState, useEffect, useContext } from 'react';
import api from '../hooks/useApi';
import ProductCard from '../components/ProductCard';
import { LangContext } from '../context/LangContext';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const { t } = useContext(LangContext);

  useEffect(() => {
    api.get('/products').then(res => setProducts(res.data));
  }, []);

  const filtered = products.filter(p => p.title.includes(search));

  return (
    <div>
      <input
        type="text"
        placeholder={t('search')}
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="glass-card"
        style={{ marginBottom: '1rem' }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {filtered.length ? (
          filtered.map(p => <ProductCard key={p._id} product={p} />)
        ) : (
          <p>{t('no_product')}</p>
        )}
      </div>
    </div>
  );
};

export default Shop;