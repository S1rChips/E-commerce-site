import { useContext } from 'react';
import { LangContext } from '../context/LangContext';

const PaymentSelector = ({ selected, onChange, methods }) => {
  const { t } = useContext(LangContext);

  return (
    <div>
      <label>{t('payment_method')}:</label>
      <div>
        {methods.map(method => (
          <label key={method} style={{ margin: '0 1rem' }}>
            <input type="radio" value={method} checked={selected === method} onChange={() => onChange(method)} />
            {method === 'zarinpal' ? t('zarinpal') : t('paypal')}
          </label>
        ))}
      </div>
    </div>
  );
};

export default PaymentSelector;