import { useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../hooks/useApi';

const PaymentResult = () => {
  const [searchParams] = useSearchParams();
  const status = searchParams.get('status');
  const refId = searchParams.get('refId');

  return (
    <div className="glass-card" style={{ textAlign: 'center', marginTop: '2rem' }}>
      {status === 'success' ? (
        <>
          <h2>پرداخت موفق</h2>
          <p>شماره پیگیری: {refId}</p>
        </>
      ) : (
        <h2>پرداخت ناموفق</h2>
      )}
    </div>
  );
};

export default PaymentResult;