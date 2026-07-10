import { useContext, useState, useEffect } from 'react';
import { LangContext } from '../context/LangContext';
import api from '../hooks/useApi';
import GlassCard from '../components/Layout/GlassCard';

const Tickets = () => {
  const [tickets, setTickets] = useState([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const { t } = useContext(LangContext);

  const loadTickets = () => api.get('/tickets/my').then(res => setTickets(res.data));

  useEffect(() => { loadTickets(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!subject || !message) return;
    await api.post('/tickets', { subject, message });
    setSubject('');
    setMessage('');
    loadTickets();
  };

  return (
    <div>
      <GlassCard>
        <h2>{t('new_ticket')}</h2>
        <form onSubmit={handleCreate}>
          <input
            placeholder={t('subject')}
            value={subject}
            onChange={e => setSubject(e.target.value)}
            required
          />
          <textarea
            placeholder={t('message')}
            value={message}
            onChange={e => setMessage(e.target.value)}
            required
            rows={4}
          />
          <button className="btn" type="submit">{t('send')}</button>
        </form>
      </GlassCard>

      <h3 style={{ marginTop: '2rem' }}>تیکت‌های شما</h3>
      {tickets.length === 0 ? (
        <p>تیکتی وجود ندارد</p>
      ) : (
        tickets.map(ticket => (
          <GlassCard key={ticket._id} style={{ marginTop: '1rem' }}>
            <h4>{ticket.subject} <small>({ticket.status})</small></h4>
            {ticket.messages.map((msg, idx) => (
              <div key={idx} style={{
                background: msg.sender === 'admin' ? '#e8f5e9' : '#e3f2fd',
                padding: '0.5rem',
                borderRadius: '8px',
                margin: '0.5rem 0'
              }}>
                <strong>{msg.sender === 'admin' ? 'پشتیبانی' : 'شما'}:</strong> {msg.content}
                <small style={{ display: 'block' }}>
                  {new Date(msg.createdAt).toLocaleString('fa-IR')}
                </small>
              </div>
            ))}
          </GlassCard>
        ))
      )}
    </div>
  );
};

export default Tickets;