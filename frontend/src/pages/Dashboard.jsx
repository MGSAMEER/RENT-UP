import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom'; // Currently unused
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import { FaUser, FaCar, FaWallet, FaHeart, FaHistory, FaIdCard, FaSignOutAlt } from 'react-icons/fa';

const Dashboard = () => {
  const { user, logout } = useAuth();
  // const navigate = useNavigate(); // Currently unused
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalBookings: 0,
    completedTrips: 0,
    totalSpent: 0,
    favoriteVehicles: 0,
    walletBalance: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Simulate fetching dashboard data
    setTimeout(() => {
      setStats({
        totalBookings: 12,
        completedTrips: 10,
        totalSpent: 3200,
        favoriteVehicles: 3,
        walletBalance: 500
      });
      setRecentBookings([
        { id: 1, vehicle: 'Tesla Model 3', date: '2024-07-10', status: 'Completed' },
        { id: 2, vehicle: 'BMW X5', date: '2024-06-28', status: 'Completed' },
        { id: 3, vehicle: 'Audi A4', date: '2024-06-15', status: 'Cancelled' }
      ]);
      setNotifications([
        { id: 1, message: 'Your booking for Tesla Model 3 is confirmed!', date: '2024-07-09' },
        { id: 2, message: 'Wallet topped up successfully.', date: '2024-07-01' }
      ]);
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="loader" />
      </div>
    );
  }

  return (
    <div className="dashboard-container" style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      {/* Sidebar */}
      <ModernCard style={{ minWidth: 220, flex: '0 0 220px', padding: 0 }}>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <ModernButton variant={activeTab === 'overview' ? 'primary' : 'ghost'} onClick={() => setActiveTab('overview')} icon={<FaUser />}>Overview</ModernButton>
          <ModernButton variant={activeTab === 'bookings' ? 'primary' : 'ghost'} onClick={() => setActiveTab('bookings')} icon={<FaCar />}>My Bookings</ModernButton>
          <ModernButton variant={activeTab === 'profile' ? 'primary' : 'ghost'} onClick={() => setActiveTab('profile')} icon={<FaIdCard />}>Profile</ModernButton>
          <ModernButton variant={activeTab === 'wallet' ? 'primary' : 'ghost'} onClick={() => setActiveTab('wallet')} icon={<FaWallet />}>Wallet</ModernButton>
          <ModernButton variant={activeTab === 'favorites' ? 'primary' : 'ghost'} onClick={() => setActiveTab('favorites')} icon={<FaHeart />}>Favorites</ModernButton>
          <ModernButton variant={activeTab === 'history' ? 'primary' : 'ghost'} onClick={() => setActiveTab('history')} icon={<FaHistory />}>Trip History</ModernButton>
          <ModernButton variant='danger' onClick={logout} icon={<FaSignOutAlt />}>Logout</ModernButton>
        </nav>
      </ModernCard>

      {/* Main Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Welcome, {user?.name || 'User'}!</h2>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <ModernCard style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontSize: 18, fontWeight: 600 }}>Total Bookings</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--primary-color)' }}>{stats.totalBookings}</div>
              </ModernCard>
              <ModernCard style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontSize: 18, fontWeight: 600 }}>Completed Trips</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--success-color)' }}>{stats.completedTrips}</div>
              </ModernCard>
              <ModernCard style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontSize: 18, fontWeight: 600 }}>Total Spent</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--accent-color)' }}>&#8377;{stats.totalSpent}</div>
              </ModernCard>
              <ModernCard style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontSize: 18, fontWeight: 600 }}>Wallet Balance</div>
                <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--primary-color)' }}>&#8377;{stats.walletBalance}</div>
              </ModernCard>
            </div>
            <ModernCard style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>Recent Bookings</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {recentBookings.map(b => (
                  <li key={b.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--glass-border)' }}>
                    <span>{b.vehicle}</span>
                    <span style={{ color: '#888' }}>{b.date}</span>
                    <span style={{ color: b.status === 'Completed' ? 'var(--success-color)' : 'var(--danger-color)' }}>{b.status}</span>
                  </li>
                ))}
              </ul>
            </ModernCard>
            <ModernCard>
              <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>Notifications</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {notifications.map(n => (
                  <li key={n.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--glass-border)' }}>
                    <span>{n.message}</span>
                    <span style={{ color: '#888', fontSize: 13 }}>{n.date}</span>
                  </li>
                ))}
              </ul>
            </ModernCard>
          </motion.div>
        )}
        {/* Add similar modernized content for other tabs if needed */}
      </div>
    </div>
  );
};

export default Dashboard;
