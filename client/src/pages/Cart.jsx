import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { Link } from 'react-router-dom';
import { LangContext } from '../context/LangContext';

const Cart = () => {
  const { cartItems } = useContext(CartContext);
  const { t } = useContext(LangContext);
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h2>{t('cart')}</h2>
      {cartItems.length === 0 ? (
        <p>{t('no_product')}</p>
      ) : (
        <>
          {cartItems.map(item => (
            <CartItem key={item._id} item={item} />
          ))}
          <h3>{t('total')}: {total} تومان</h3>
          <Link to="/checkout">
            <button className="btn">{t('checkout')}</button>
          </Link>
        </>
      )}
    </div>
  );
};

export default Cart;