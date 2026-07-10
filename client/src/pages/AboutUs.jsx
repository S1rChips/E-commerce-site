import { useEffect, useState } from 'react';
import api from '../hooks/useApi';
import GlassCard from '../components/Layout/GlassCard';

const AboutUs = () => {
  const [content, setContent] = useState('');

  useEffect(() => {
    api.get('/settings').then(res => setContent(res.data.aboutUs));
  }, []);

  return (
    <GlassCard>
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </GlassCard>
  );
};

export default AboutUs;