import { useEffect, useState, useContext } from 'react';
import api from '../hooks/useApi';
import GlassCard from '../components/Layout/GlassCard';
import { LangContext } from '../context/LangContext';

const Contact = () => {
  const [contact, setContact] = useState(null);
  const { t } = useContext(LangContext);

  useEffect(() => {
    api.get('/settings').then(res => setContact(res.data?.contactInfo));
  }, []);

  return (
    <GlassCard style={{ maxWidth: 600, margin: '2rem auto' }}>
      <h2>{t('contact')}</h2>
      {contact ? (
        <div>
          <p>آدرس: {contact.address}</p>
          <p>تلفن: {contact.phone}</p>
          <p>ایمیل: {contact.email}</p>
        </div>
      ) : (
        <p>اطلاعات تماس تنظیم نشده است</p>
      )}
    </GlassCard>
  );
};

export default Contact;