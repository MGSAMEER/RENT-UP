import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaPhone, FaEdit, FaSave } from 'react-icons/fa';
import ModernCard from '../components/ui/ModernCard';
import ModernButton from '../components/ui/ModernButton';
import ModernInput from '../components/ui/ModernInput';
// import Loading from '../components/ui/Loading'; // Currently unused

const UserProfile = () => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 8901',
    avatar: '/avatar.jpg',
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEditing(false);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 2000);
    }, 1000);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="user-profile-page" style={{ minHeight: '100vh', padding: '2rem', background: 'var(--gradient-bg)' }}>
      <ModernCard style={{ maxWidth: 480, margin: '0 auto', padding: 32, textAlign: 'center' }}>
        <img src={profile.avatar} alt={profile.name} style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', marginBottom: 16, boxShadow: '0 2px 16px rgba(0,0,0,0.10)' }} />
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}><FaUser style={{ marginRight: 8 }} /> {profile.name}</h2>
        <div style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>{profile.email}</div>
        {success && <div style={{ color: 'green', fontSize: 14, marginBottom: 12 }}>{success}</div>}
        {editing ? (
          <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center' }}>
            <ModernInput
              label="Name"
              name="name"
              value={profile.name}
              onChange={handleChange}
              icon={<FaUser />}
              required
            />
            <ModernInput
              label="Email"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleChange}
              icon={<FaEnvelope />}
              required
            />
            <ModernInput
              label="Phone"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              icon={<FaPhone />}
              required
            />
            <ModernButton type="submit" variant="primary" loading={loading}>
              <FaSave style={{ marginRight: 6 }} /> Save
            </ModernButton>
          </form>
        ) : (
          <>
            <div style={{ fontSize: 18, marginBottom: 8 }}><FaEnvelope style={{ marginRight: 6 }} /> {profile.email}</div>
            <div style={{ fontSize: 18, marginBottom: 16 }}><FaPhone style={{ marginRight: 6 }} /> {profile.phone}</div>
            <ModernButton variant="primary" onClick={() => setEditing(true)}>
              <FaEdit style={{ marginRight: 6 }} /> Edit Profile
            </ModernButton>
          </>
        )}
      </ModernCard>
    </motion.div>
  );
};

export default UserProfile;
