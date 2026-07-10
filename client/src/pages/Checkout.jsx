import { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { LangContext } from '../context/LangContext';
import PaymentSelector from '../components/PaymentSelector';
import api from '../hooks/useApi';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const { t } = useContext(LangContext);
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('zarinpal');
  const [gateways, setGateways] = useState([]);

  useEffect(() => {
    api.get('/settings').then(res => {
      const active = [];
      if (res.data.paymentGateways?.zarinpal?.enabled) active.push('zarinpal');
      if (res.data.paymentGateways?.paypal?.enabled) active.push('paypal');
      setGateways(active);
      if (active.length > 0) setPaymentMethod(active[0]);
    });
  }, []);

  const handleSubmit = async () => {
    const items = cartItems.map(item => ({
      product: item._id,
      quantity: item.quantity,
    }));
    try {
      const res = await api.post('/orders', { items, paymentMethod });
      if (res.data.paymentUrl || res.data.approvalUrl) {
        window.location.href = res.data.paymentUrl || res.data.approvalUrl;
      }
    } catch (error) {
      alert('خطا در ایجاد سفارش');
    }
  };

  if (!user) return <p>لطفا وارد شوید</p>;

  return (
    <div>
      <h2>{t('checkout')}</h2>
      <PaymentSelector
        selected={paymentMethod}
        onChange={setPaymentMethod}
        methods={gateways}
      />
      <button className="btn" onClick={handleSubmit}>
        {t('submit_order')}
      </button>
    </div>
  );
};

export default Checkout;