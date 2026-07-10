import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../hooks/useApi';
import { LangContext } from '../../context/LangContext';

const AdminTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [replyText, setReplyText] = useState({});
  const [expandedId, setExpandedId] = useState(null);
  const { t } = useContext(LangContext);

  useEffect(() => { api.get('/admin/tickets').then(res => setTickets(res.data)); }, []);

  const sendReply = async (id) => {
    const content = replyText[id];
    if (!content) return;
    await api.post(`/tickets/${id}/message`, { sender: 'admin', content });
    setReplyText(prev => ({ ...prev, [id]: '' }));
    api.get('/admin/tickets').then(res => setTickets(res.data));
  };

  const closeTicket = async (id) => {
    await api.put(`/tickets/${id}/close`);
    api.get('/admin/tickets').then(res => setTickets(res.data));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 className="gradient-text" style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '1rem' }}>🎫 {t('tickets')}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {tickets.map((ticket, i) => (
          <motion.div
            key={ticket._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            style={{
              background: 'rgba(255,255,255,0.02)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '0.7rem',
              fontSize: '0.78rem',
              cursor: 'pointer',
            }}
            onClick={() => setExpandedId(expandedId === ticket._id ? null : ticket._id)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontWeight: 600 }}>{ticket.subject}</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginRight: '0.5rem' }}>
                  {ticket.user?.name}
                </span>
              </div>
              <span style={{
                fontSize: '0.6rem',
                padding: '0.15rem 0.5rem',
                borderRadius: '10px',
                background: ticket.status === 'open' ? 'rgba(0,206,201,0.15)' : 'rgba(149,165,166,0.15)',
                color: ticket.status === 'open' ? '#00cec9' : '#95a5a6',
              }}>
                {ticket.status === 'open' ? 'باز' : 'بسته'}
              </span>
            </div>

            <AnimatePresence>
              {expandedId === ticket._id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{ overflow: 'hidden', marginTop: '0.5rem' }}
                  onClick={e => e.stopPropagation()}
                >
                  <div style={{
                    maxHeight: 150,
                    overflow: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.2rem',
                    padding: '0.4rem',
                    background: 'rgba(0,0,0,0.15)',
                    borderRadius: '8px',
                    marginBottom: '0.5rem',
                  }}>
                    {ticket.messages?.map((msg, j) => (
                      <div key={j} style={{
                        padding: '0.3rem 0.5rem',
                        borderRadius: '6px',
                        fontSize: '0.72rem',
                        background: msg.sender === 'admin' ? 'rgba(0,206,201,0.1)' : 'rgba(108,92,231,0.1)',
                      }}>
                        <strong style={{ fontSize: '0.65rem' }}>{msg.sender === 'admin' ? 'پشتیبانی' : 'کاربر'}:</strong> {msg.content}
                      </div>
                    ))}
                  </div>
                  {ticket.status === 'open' && (
                    <div style={{ display: 'flex', gap: '0.3rem' }}>
                      <input
                        value={replyText[ticket._id] || ''}
                        onChange={e => setReplyText(prev => ({ ...prev, [ticket._id]: e.target.value }))}
                        placeholder="پاسخ..."
                        style={{ flex: 1, padding: '0.3rem 0.5rem', fontSize: '0.72rem', margin: 0 }}
                      />
                      <motion.button onClick={() => sendReply(ticket._id)} className="btn"
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.65rem' }} whileHover={{ scale: 1.05 }}>ارسال</motion.button>
                      <motion.button onClick={() => closeTicket(ticket._id)} className="btn btn-danger"
                        style={{ padding: '0.3rem 0.6rem', fontSize: '0.65rem' }} whileHover={{ scale: 1.05 }}>بستن</motion.button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
        {tickets.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem', fontSize: '0.8rem' }}>
            تیکتی موجود نیست
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default AdminTickets;