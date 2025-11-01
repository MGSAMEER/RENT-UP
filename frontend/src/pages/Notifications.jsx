import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBell, FaCheck, FaTimes } from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import Loading from '../components/ui/Loading';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch notifications from API (mocked for now)
    setTimeout(() => {
      setNotifications([
        { id: 1, message: 'Your booking for Tesla Model S is confirmed!', read: false, date: '2024-07-12' },
        { id: 2, message: 'Wallet funds added successfully.', read: true, date: '2024-07-10' },
        { id: 3, message: 'BMW i8 is now available in your area.', read: false, date: '2024-07-09' },
      ]);
      setLoading(false);
    }, 800);
  }, []);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  if (loading) return <Loading />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="notifications-page" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--gradient-bg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, color: 'var(--primary)' }}><FaBell style={{ marginRight: 8 }} /> Notifications</h2>
        <ModernButton variant="danger" size="sm" onClick={clearAll} disabled={notifications.length === 0}>
          <FaTimes style={{ marginRight: 6 }} /> Clear All
        </ModernButton>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 600, margin: '0 auto' }}>
        {notifications.length === 0 ? (
          <div style={{ color: 'var(--text-secondary)', fontSize: 18 }}>No notifications.</div>
        ) : notifications.map(n => (
          <ModernCard key={n.id} style={{ padding: 18, background: n.read ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.18)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 16, color: n.read ? 'var(--text-secondary)' : 'var(--primary)' }}>{n.message}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{n.date}</div>
              </div>
              {!n.read && (
                <ModernButton variant="primary" size="sm" onClick={() => markAsRead(n.id)}>
                  <FaCheck style={{ marginRight: 6 }} /> Mark as Read
                </ModernButton>
              )}
            </div>
          </ModernCard>
        ))}
      </div>
    </motion.div>
  );
};

export default Notifications;
