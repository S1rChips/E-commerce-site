import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useContext(CartContext);

  return (
    <div className="glass-card" style={{ display: 'flex', alignItems: 'center', margin: '0.5rem' }}>
      <img src={item.images?.[0]} alt={item.title} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: '8px' }} />
      <div style={{ flex: 1, marginLeft: '1rem' }}>
        <h4>{item.title}</h4>
        <p>{item.price} × {item.quantity} = {item.price * item.quantity} تومان</p>
      </div>
      <input type="number" min="1" value={item.quantity} onChange={e => updateQuantity(item._id, parseInt(e.target.value))} style={{ width: 60 }} />
      <button className="btn" onClick={() => removeFromCart(item._id)}>حذف</button>
    </div>
  );
};

export default CartItem;